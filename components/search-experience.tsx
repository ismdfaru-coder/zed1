"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Check, ChevronDown, ExternalLink, Menu, Search, ShieldCheck, SlidersHorizontal, Sparkles, X } from "lucide-react";
import type { PartListing, SearchResponse } from "@/lib/types";

const POPULAR_PARTS = ["Brake pads", "Oil filter", "Wiper blades", "Battery"];

export function SearchExperience() {
  const [registration, setRegistration] = useState("");
  const [part, setPart] = useState("");
  const [data, setData] = useState<SearchResponse | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const [retailer, setRetailer] = useState("all");
  const [sort, setSort] = useState("price");

  const filtered = useMemo(() => {
    const rows = data?.listings.filter((item) => retailer === "all" || item.domain === retailer) ?? [];
    return [...rows].sort((a, b) => {
      if (sort === "retailer") return a.retailer.localeCompare(b.retailer);
      if (a.price === null) return 1;
      if (b.price === null) return -1;
      return a.price - b.price;
    });
  }, [data, retailer, sort]);

  async function runSearch(event?: React.FormEvent) {
    event?.preventDefault();
    setError("");
    setSelected([]);
    const cleanReg = registration.replace(/\s/g, "").toUpperCase();
    if (!/^[A-Z0-9]{2,8}$/.test(cleanReg)) {
      setError("Enter a valid registration, for example SA58 VZF.");
      return;
    }
    if (part.trim().length < 2) {
      setError("Enter the part you need, such as brake pads.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ registration: cleanReg, part: part.trim() }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Search is temporarily unavailable.");
      setData(payload);
      window.setTimeout(() => document.getElementById("results")?.scrollIntoView({ behavior: "smooth" }), 80);
    } catch (searchError) {
      setError(searchError instanceof Error ? searchError.message : "Search is temporarily unavailable.");
    } finally {
      setLoading(false);
    }
  }

  function toggleCompare(id: string) {
    setSelected((current) => current.includes(id) ? current.filter((item) => item !== id) : current.length < 3 ? [...current, id] : current);
  }

  const compared = data?.listings.filter((item) => selected.includes(item.id)) ?? [];

  return (
    <main className="min-h-screen overflow-x-hidden">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Partly home"><span className="brand-mark">P</span><span>Partly</span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#how">How it works</a><a href="#sources">Retailers</a><a href="#trust">Why Partly</a>
        </nav>
        <button className="menu-button" onClick={() => setMobileMenu(!mobileMenu)} aria-expanded={mobileMenu} aria-label="Toggle navigation">{mobileMenu ? <X /> : <Menu />}</button>
        {mobileMenu && <nav className="mobile-nav"><a href="#how" onClick={() => setMobileMenu(false)}>How it works</a><a href="#sources" onClick={() => setMobileMenu(false)}>Retailers</a><a href="#trust" onClick={() => setMobileMenu(false)}>Why Partly</a></nav>}
      </header>

      <section id="top" className="hero">
        <div className="eyebrow"><Sparkles size={14} /> UK parts comparison, simplified</div>
        <h1>Find the right part.<br /><span>Pay the right price.</span></h1>
        <p className="hero-copy">Search five trusted UK retailers at once. We surface real listings and clearly tell you when a source cannot be verified.</p>

        <form className="search-panel" onSubmit={runSearch} noValidate>
          <div className="field-group">
            <label htmlFor="registration">Your registration</label>
            <input id="registration" value={registration} onChange={(event) => setRegistration(event.target.value.toUpperCase())} placeholder="SA58 VZF" autoComplete="off" maxLength={8} />
          </div>
          <div className="field-divider" />
          <div className="field-group part-field">
            <label htmlFor="part">What part do you need?</label>
            <input id="part" value={part} onChange={(event) => setPart(event.target.value)} placeholder="e.g. brake pads" autoComplete="off" />
          </div>
          <button className="search-button" disabled={loading} type="submit">{loading ? <span className="spinner" /> : <Search size={18} />}<span>{loading ? "Searching 5 shops" : "Find parts"}</span></button>
        </form>
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="popular"><span>Popular:</span>{POPULAR_PARTS.map((item) => <button key={item} onClick={() => setPart(item)}>{item}</button>)}</div>
        <p className="search-note"><ShieldCheck size={15} /> No invented prices. Always confirm compatibility on the retailer&apos;s site.</p>
      </section>

      {loading && <LoadingState />}
      {data && !loading && <Results data={data} listings={filtered} retailer={retailer} sort={sort} selected={selected} setRetailer={setRetailer} setSort={setSort} toggleCompare={toggleCompare} />}

      <section id="how" className="how-section">
        <div className="section-heading"><p className="kicker">Simple by design</p><h2>From registration to retailer in three steps</h2></div>
        <div className="steps">
          <article><span>01</span><h3>Tell us your car</h3><p>Enter your registration and the part you are looking for.</p></article>
          <article><span>02</span><h3>We search the specialists</h3><p>Partly queries five established UK parts retailers in parallel.</p></article>
          <article><span>03</span><h3>Compare with confidence</h3><p>Review verifiable listings, then buy directly from the retailer.</p></article>
        </div>
      </section>

      <section id="sources" className="retailer-strip">
        <p>Searching across</p><div>{["Euro Car Parts", "GSF", "Halfords", "CarParts4Less", "AUTODOC"].map((name) => <span key={name}>{name}</span>)}</div>
      </section>

      <section id="trust" className="trust-section">
        <div><p className="kicker">Built for clarity</p><h2>We show what is live—and what is not.</h2></div>
        <p>Retailer websites change. Partly never fills those gaps with made-up stock, fitment or prices. Every result links to its source so you can make the final check before buying.</p>
      </section>

      {compared.length > 0 && <CompareTray listings={compared} onRemove={toggleCompare} />}
      <footer><a className="brand" href="#top"><span className="brand-mark">P</span><span>Partly</span></a><p>Live UK car-parts discovery. Always verify fitment before purchase.</p></footer>
    </main>
  );
}

function LoadingState() {
  return <section className="loading-state" aria-live="polite"><span className="spinner dark" /><div><strong>Searching five specialist retailers</strong><p>This can take a few seconds. We only return listings we can verify.</p></div></section>;
}

function Results({ data, listings, retailer, sort, selected, setRetailer, setSort, toggleCompare }: { data: SearchResponse; listings: PartListing[]; retailer: string; sort: string; selected: string[]; setRetailer: (value: string) => void; setSort: (value: string) => void; toggleCompare: (id: string) => void }) {
  return <section id="results" className="results-section">
    <div className="results-head"><div><div className={`status-pill ${data.mode}`}><span />{data.mode === "live" ? "All sources live" : data.mode === "partial" ? "Partial live results" : "No live matches"}</div><h2>{listings.length} verified listing{listings.length === 1 ? "" : "s"}</h2><p>For <strong>{data.query.part}</strong> · registration <strong>{data.query.registration}</strong></p></div><div className="filters"><label><SlidersHorizontal size={15} /><span className="sr-only">Retailer</span><select value={retailer} onChange={(e) => setRetailer(e.target.value)}><option value="all">All retailers</option>{data.sources.map((source) => <option key={source.domain} value={source.domain}>{source.name}</option>)}</select><ChevronDown size={14} /></label><label><span className="sr-only">Sort</span><select value={sort} onChange={(e) => setSort(e.target.value)}><option value="price">Lowest price</option><option value="retailer">Retailer A–Z</option></select><ChevronDown size={14} /></label></div></div>
    <div className="source-status" aria-label="Retailer search status">{data.sources.map((source) => <span key={source.domain} className={source.status}><i />{source.name}<small>{source.status === "live" ? source.count : source.status}</small></span>)}</div>
    {data.message && <div className="empty-message"><Search size={22} /><div><strong>No verifiable listings found</strong><p>{data.message}</p></div></div>}
    <div className="result-grid">{listings.map((listing) => <ListingCard key={listing.id} listing={listing} selected={selected.includes(listing.id)} disabled={!selected.includes(listing.id) && selected.length >= 3} onCompare={() => toggleCompare(listing.id)} />)}</div>
  </section>;
}

function ListingCard({ listing, selected, disabled, onCompare }: { listing: PartListing; selected: boolean; disabled: boolean; onCompare: () => void }) {
  return <article className="listing-card"><div className="listing-top"><span className="retailer-name">{listing.retailer}</span><label className={`compare-check ${disabled ? "disabled" : ""}`}><input type="checkbox" checked={selected} disabled={disabled} onChange={onCompare} /><span>{selected && <Check size={12} />}</span> Compare</label></div><h3>{listing.title}</h3><p>{listing.description}</p><div className="listing-bottom"><div><small>Listed price</small><strong className={listing.price === null ? "check-price" : ""}>{listing.priceLabel}</strong></div><a href={listing.url} target="_blank" rel="noopener noreferrer">View listing <ExternalLink size={14} /></a></div></article>;
}

function CompareTray({ listings, onRemove }: { listings: PartListing[]; onRemove: (id: string) => void }) {
  return <aside className="compare-tray" aria-label="Selected listings"><div><strong>Compare ({listings.length}/3)</strong><span>{listings.map((item) => <button key={item.id} onClick={() => onRemove(item.id)}>{item.retailer}<X size={12} /></button>)}</span></div><a href={listings[0]?.url} target="_blank" rel="noopener noreferrer">Open best-priced <ArrowRight size={15} /></a></aside>;
}
