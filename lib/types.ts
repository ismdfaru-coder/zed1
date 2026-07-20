export type SourceStatus = {
  name: string;
  domain: string;
  status: "live" | "empty" | "unavailable";
  count: number;
  message?: string;
};

export type PartListing = {
  id: string;
  title: string;
  retailer: string;
  domain: string;
  url: string;
  description: string;
  price: number | null;
  priceLabel: string;
  image?: string;
};

export type SearchResponse = {
  query: { registration: string; part: string };
  mode: "live" | "partial" | "demo";
  listings: PartListing[];
  sources: SourceStatus[];
  searchedAt: string;
  message?: string;
};
