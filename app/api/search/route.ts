import { NextResponse } from "next/server";
import type { PartListing, SearchResponse, SourceStatus } from "@/lib/types";

export const maxDuration = 45;

const RETAILERS = [
  { name: "Euro Car Parts", domain: "eurocarparts.com" },
  { name: "GSF Car Parts", domain: "gsfcarparts.com" },
  { name: "Halfords", domain: "halfords.com" },
  { name: "CarParts4Less", domain: "carparts4less.co.uk" },
  { name: "Autodoc UK", domain: "autodoc.co.uk" },
] as const;

const REGISTRATION_PATTERN = /^[A-Z0-9 ]{2,8}$/;
const PRICE_PATTERN = /(?:£|GBP\s?)(\d{1,4}(?:[.,]\d{2})?)/i;

function clean(value: unknown, max = 160) {
  return String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max);
}

function extractPrice(...values: unknown[]) {
  for (const value of values) {
    const match = String(value ?? "").match(PRICE_PATTERN);
    if (match) {
      const price = Number(match[1].replace(",", "."));
      if (Number.isFinite(price) && price > 0 && price < 10000) return price;
    }
  }
  return null;
}

function normalizeUrl(raw: unknown, domain: string) {
  try {
    const url = new URL(String(raw));
    const host = url.hostname.replace(/^www\./, "");
    if (host !== domain && !host.endsWith(`.${domain}`)) return null;
    url.hash = "";
    return url.toString();
  } catch {
    return null;
  }
}

async function searchRetailer(
  retailer: (typeof RETAILERS)[number],
  query: string,
  apiKey: string,
): Promise<{ listings: PartListing[]; source: SourceStatus }> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);

  try {
    const response = await fetch("https://api.firecrawl.dev/v1/search", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: `site:${retailer.domain} ${query} car part UK`,
        limit: 5,
        lang: "en",
        country: "gb",
        scrapeOptions: { formats: ["markdown"], onlyMainContent: true },
      }),
      signal: controller.signal,
      cache: "no-store",
    });

    if (!response.ok) {
      return {
        listings: [],
        source: { ...retailer, status: "unavailable", count: 0, message: `Provider returned ${response.status}` },
      };
    }

    const payload = await response.json();
    const rows = Array.isArray(payload?.data) ? payload.data : Array.isArray(payload?.data?.web) ? payload.data.web : [];
    const listings = rows.flatMap((row: Record<string, unknown>, index: number) => {
      const url = normalizeUrl(row.url, retailer.domain);
      const title = clean(row.title, 120);
      if (!url || !title) return [];
      const description = clean(row.description || row.markdown, 220);
      const price = extractPrice(title, description, row.markdown);
      return [{
        id: `${retailer.domain}-${index}-${Buffer.from(url).toString("base64url").slice(0, 10)}`,
        title,
        retailer: retailer.name,
        domain: retailer.domain,
        url,
        description: description || "Open the retailer listing for current product details and fitment checks.",
        price,
        priceLabel: price === null ? "Check price" : `£${price.toFixed(2)}`,
        image: typeof row.image === "string" ? row.image : undefined,
      } satisfies PartListing];
    });

    return {
      listings,
      source: { ...retailer, status: listings.length ? "live" : "empty", count: listings.length },
    };
  } catch (error) {
    const message = error instanceof Error && error.name === "AbortError" ? "Timed out" : "Temporarily unavailable";
    return { listings: [], source: { ...retailer, status: "unavailable", count: 0, message } };
  } finally {
    clearTimeout(timeout);
  }
}

function deduplicate(listings: PartListing[]) {
  const seen = new Set<string>();
  return listings
    .filter((listing) => {
      const key = listing.url.toLowerCase().replace(/\/$/, "");
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .sort((a, b) => {
      if (a.price === null && b.price === null) return a.retailer.localeCompare(b.retailer);
      if (a.price === null) return 1;
      if (b.price === null) return -1;
      return a.price - b.price;
    });
}

export async function POST(request: Request) {
  let body: { registration?: unknown; part?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const registration = clean(body.registration, 8).toUpperCase();
  const part = clean(body.part, 60);
  if (!REGISTRATION_PATTERN.test(registration)) {
    return NextResponse.json({ error: "Enter a valid UK registration using letters and numbers." }, { status: 400 });
  }
  if (part.length < 2) {
    return NextResponse.json({ error: "Tell us which part you need (at least 2 characters)." }, { status: 400 });
  }

  const apiKey = process.env.FIRECRAWL_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ error: "Live retailer search is not configured yet." }, { status: 503 });
  }

  const safeQuery = `${registration} ${part}`.replace(/[^A-Za-z0-9 .+'-]/g, "");
  const results = await Promise.all(RETAILERS.map((retailer) => searchRetailer(retailer, safeQuery, apiKey)));
  const listings = deduplicate(results.flatMap((result) => result.listings));
  const liveSources = results.filter((result) => result.source.status === "live").length;
  const response: SearchResponse = {
    query: { registration, part },
    mode: liveSources === RETAILERS.length ? "live" : liveSources > 0 ? "partial" : "demo",
    listings,
    sources: results.map((result) => result.source),
    searchedAt: new Date().toISOString(),
    message: listings.length
      ? undefined
      : "No verifiable live listings were returned. Try a more specific part name; no prices have been invented.",
  };

  return NextResponse.json(response, { headers: { "Cache-Control": "private, no-store" } });
}
