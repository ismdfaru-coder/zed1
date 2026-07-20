# Partly AI

A responsive, frontend-only car-parts comparison experience for UK shoppers. The landing page begins with a focused AI search hero, transitions through an accessible agent-scanning state, and displays UK specialists and major online retailers side by side.

## Run locally

No build step or dependencies are required.

```sh
python -m http.server 4173
```

Then open `http://localhost:4173`.

You can also open `index.html` directly, although shareable query parameters require an HTTP server.

## Included interactions

- Natural-language car-part search
- Query-specific demonstration listings across 20 seller examples
- Optional year, make, model, and engine context
- Search progress and cancellation
- Sorting by recommendation, delivered price, delivery, or rating
- In-stock filtering
- Seller and offer detail dialogs
- Shareable URL state with clipboard fallback
- Early-access form stored locally in the browser
- Sign-in, API, pricing, privacy, terms, and contact preview states
- Responsive mobile navigation and reduced-motion support

## Data and production integration

The current interface intentionally uses labelled demonstration data. It does **not** claim live prices, stock, delivery, or verified fitment.

A production version needs authorized server-side integrations for:

1. Retailer product feeds or APIs
2. Vehicle registration and fitment data
3. Normalized product matching and ranking
4. Authentication and account storage
5. Price freshness, availability, and monitoring

The UI keeps result generation separate from rendering so a real comparison provider can replace `generateDemoResults()` in `script.js` without redesigning the page.
