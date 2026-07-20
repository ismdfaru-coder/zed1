const sellerDirectory = {
  specialists: [
    { name: "Euro Car Parts", mark: "E", color: "#263d83", url: "https://www.eurocarparts.com/", factor: 1.00, shipping: 0, days: 1, rating: 4.4 },
    { name: "GSF Car Parts", mark: "G", color: "#d9433d", url: "https://www.gsfcarparts.com/", factor: 1.08, shipping: 3.95, days: 2, rating: 4.3 },
    { name: "Halfords", mark: "H", color: "#278879", url: "https://www.halfords.com/", factor: 1.13, shipping: 0, days: 1, rating: 4.2 },
    { name: "Autodoc", mark: "A", color: "#315791", url: "https://www.autodoc.co.uk/", factor: 0.88, shipping: 4.50, days: 4, rating: 4.1 },
    { name: "CarParts4Less", mark: "C", color: "#e3762d", url: "https://www.carparts4less.co.uk/", factor: 0.94, shipping: 0, days: 2, rating: 4.3 },
    { name: "Parts in Motion", mark: "P", color: "#4d4f63", url: "https://www.partsinmotion.co.uk/", factor: 1.03, shipping: 0, days: 1, rating: 4.6 },
    { name: "Online Automotive", mark: "O", color: "#396e62", url: "https://www.onlineautomotive.co.uk/", factor: 0.97, shipping: 2.99, days: 2, rating: 4.5 },
    { name: "Mister Auto", mark: "M", color: "#265596", url: "https://www.mister-auto.co.uk/", factor: 0.91, shipping: 4.99, days: 4, rating: 4.0 },
    { name: "BuyCarParts", mark: "B", color: "#2f7895", url: "https://www.buycarparts.co.uk/", factor: 0.90, shipping: 5.95, days: 5, rating: 4.1 },
    { name: "PFS Parts", mark: "P", color: "#354a65", url: "https://www.pfsv.com/", factor: 1.16, shipping: 0, days: 2, rating: 4.7 }
  ],
  retailers: [
    { name: "Amazon UK", mark: "a", color: "#252525", url: "https://www.amazon.co.uk/", factor: 1.07, shipping: 0, days: 1, rating: 4.5 },
    { name: "eBay", mark: "e", color: "#4462ad", url: "https://www.ebay.co.uk/", factor: 0.93, shipping: 0, days: 3, rating: 4.4 },
    { name: "Argos", mark: "A", color: "#db2638", url: "https://www.argos.co.uk/", factor: 1.10, shipping: 3.95, days: 2, rating: 4.2 },
    { name: "Costco", mark: "C", color: "#2267a5", url: "https://www.costco.co.uk/", factor: 1.05, shipping: 0, days: 3, rating: 4.5 },
    { name: "RAC Shop", mark: "R", color: "#ee8b23", url: "https://www.racshop.co.uk/", factor: 1.18, shipping: 0, days: 2, rating: 4.4 },
    { name: "OnBuy", mark: "O", color: "#28a082", url: "https://www.onbuy.com/gb/", factor: 0.96, shipping: 0, days: 4, rating: 4.1 },
    { name: "Gumtree", mark: "G", color: "#5d347b", url: "https://www.gumtree.com/", factor: 0.84, shipping: 0, days: 5, rating: 3.9 },
    { name: "B&Q Marketplace", mark: "B", color: "#ee592e", url: "https://www.diy.com/", factor: 1.12, shipping: 3.95, days: 3, rating: 4.0 },
    { name: "Tesco", mark: "T", color: "#285ea8", url: "https://www.tesco.com/", factor: 1.09, shipping: 0, days: 3, rating: 4.2 },
    { name: "The Range", mark: "R", color: "#24487e", url: "https://www.therange.co.uk/", factor: 1.02, shipping: 3.95, days: 4, rating: 4.1 }
  ]
};

const partProfiles = [
  { pattern: /brake|pad|disc/i, name: "Front brake pad set", brand: "Bosch", sku: "BP-1234", base: 28.99 },
  { pattern: /alternator/i, name: "Replacement alternator", brand: "Bosch", sku: "AL-9402", base: 119.99 },
  { pattern: /oil\s*filter|filter/i, name: "Engine oil filter", brand: "MANN-FILTER", sku: "W712/95", base: 9.49 },
  { pattern: /timing|cam\s*belt/i, name: "Timing belt kit", brand: "Gates", sku: "K015670XS", base: 79.99 },
  { pattern: /battery/i, name: "12V starter battery", brand: "Yuasa", sku: "YBX5012", base: 84.99 },
  { pattern: /clutch/i, name: "Clutch kit", brand: "LuK", sku: "624315833", base: 149.99 },
  { pattern: /shock|absorber|strut/i, name: "Shock absorber", brand: "Sachs", sku: "314717", base: 58.99 },
  { pattern: /spark\s*plug|plug/i, name: "Spark plug set", brand: "NGK", sku: "BKR6EIX", base: 24.99 }
];

const infoPages = {
  api: {
    kicker: "For developers",
    title: "Partly data API",
    content: `<p>The interface is ready to consume a normalized comparison API, but no live retailer feed is connected in this demo.</p><ul><li>Retailer authorization and product feeds</li><li>Vehicle and fitment data provider</li><li>Server-side ranking and caching</li><li>Rate limits, monitoring and audit logs</li></ul><p>Connect these services before presenting prices or compatibility as live.</p>`
  },
  pricing: {
    kicker: "Simple plans",
    title: "Pricing is coming soon",
    content: `<p>Consumer search is planned to be free. Retailer and API plans will be announced after the private beta.</p><div class="info-highlight"><strong>Private beta</strong><span>Join early access to receive product and pricing updates.</span></div>`
  },
  privacy: {
    kicker: "Legal",
    title: "Privacy preview",
    content: `<p>This static demo does not send search or vehicle details to a server. Vehicle details remain in memory and early-access email is stored only in your browser's local storage.</p><p>A production release will require a complete privacy notice covering analytics, account data, retailer redirects and third-party vehicle services.</p>`
  },
  terms: {
    kicker: "Legal",
    title: "Demo terms",
    content: `<p>This experience is a product demonstration. All prices, stock, delivery estimates and compatibility indicators are illustrative and must not be used to make a purchase decision.</p><p>Retailer names remain the property of their respective owners. No affiliation or endorsement is implied.</p>`
  },
  contact: {
    kicker: "Talk to us",
    title: "Contact Partly",
    content: `<p>The contact service is not connected in this frontend preview.</p><div class="info-highlight"><strong>Want an update?</strong><span>Use “Get early access” to save your interest locally in this demo.</span></div>`
  }
};

const elements = {
  form: document.querySelector("#part-form"),
  input: document.querySelector("#part-query"),
  searchError: document.querySelector("#search-error"),
  hero: document.querySelector(".hero"),
  agentShell: document.querySelector("#agent-shell"),
  scanSection: document.querySelector("#scan-section"),
  resultsSection: document.querySelector("#results-section"),
  scanTitle: document.querySelector("#scan-title"),
  scanDetail: document.querySelector("#scan-detail"),
  scanProgress: document.querySelector("#scan-progress"),
  scanProgressBar: document.querySelector("#scan-progress-bar"),
  scanSteps: [...document.querySelectorAll(".agent-steps span")],
  resultQuery: document.querySelector("#result-query"),
  resultCount: document.querySelector("#result-count"),
  resultsSummary: document.querySelector("#results-summary"),
  resultsTitle: document.querySelector("#results-title"),
  specialistResults: document.querySelector("#specialist-results"),
  retailerResults: document.querySelector("#retailer-results"),
  specialistCount: document.querySelector("#specialist-count"),
  retailerCount: document.querySelector("#retailer-count"),
  verdictCopy: document.querySelector("#verdict-copy"),
  sort: document.querySelector("#sort-results"),
  stockFilter: document.querySelector("#stock-filter"),
  vehicleContext: document.querySelector("#vehicle-context"),
  vehicleButton: document.querySelector("#vehicle-button"),
  vehicleButtonLabel: document.querySelector("#vehicle-button-label"),
  menuButton: document.querySelector(".menu-button"),
  mainNav: document.querySelector(".main-nav"),
  toast: document.querySelector("#toast")
};

const state = {
  query: "",
  vehicle: null,
  results: [],
  scanTimers: [],
  scanning: false,
  toastTimer: null
};

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function escapeHTML(value) {
  return String(value).replace(/[&<>'"]/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "'": "&#39;",
    '"': "&quot;"
  })[character]);
}

function formatMoney(value) {
  return new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(value);
}

function hashText(value) {
  return [...value.toLowerCase()].reduce((total, character) => ((total * 31) + character.charCodeAt(0)) >>> 0, 17);
}

function getPartProfile(query) {
  const match = partProfiles.find(profile => profile.pattern.test(query));
  if (match) return match;
  const cleaned = query.replace(/\s+/g, " ").trim();
  return {
    name: cleaned.length > 48 ? `${cleaned.slice(0, 45)}…` : cleaned,
    brand: "Example aftermarket",
    sku: `AI-${String(hashText(cleaned)).slice(-6)}`,
    base: 42.50
  };
}

function getVehicleLabel(vehicle = state.vehicle) {
  if (!vehicle) return "";
  return `${vehicle.year} ${vehicle.make} ${vehicle.model}${vehicle.engine ? ` ${vehicle.engine}` : ""}`;
}

function generateDemoResults(query) {
  const profile = getPartProfile(query);
  const queryHash = hashText(query);
  const vehicleLabel = getVehicleLabel();
  const results = [];

  Object.entries(sellerDirectory).forEach(([type, sellers]) => {
    sellers.forEach((seller, index) => {
      const variation = 0.95 + (((queryHash + index * 13 + (type === "retailers" ? 7 : 0)) % 11) / 100);
      const price = Number((profile.base * seller.factor * variation).toFixed(2));
      const shipping = seller.shipping;
      const inStock = (queryHash + index * 3 + (type === "retailers" ? 2 : 0)) % 8 !== 0;
      const confidence = state.vehicle ? 92 - ((index * 5 + queryHash) % 18) : 72 - ((index * 3 + queryHash) % 16);
      const compatibility = state.vehicle ? (confidence >= 84 ? "Likely match" : "Check fit") : "Vehicle needed";
      const score = (inStock ? 45 : 0) + seller.rating * 8 - (price + shipping) / Math.max(profile.base, 1) * 5 - seller.days;

      results.push({
        id: `${type}-${index}`,
        type,
        seller: seller.name,
        mark: seller.mark,
        color: seller.color,
        sellerUrl: seller.url,
        sellerRating: seller.rating,
        productName: profile.name,
        brand: profile.brand,
        sku: profile.sku,
        price,
        shipping,
        total: Number((price + shipping).toFixed(2)),
        deliveryDays: seller.days,
        inStock,
        confidence,
        compatibility,
        vehicleLabel,
        score
      });
    });
  });

  return results;
}

function createResultRow(result, bestId) {
  const stockText = result.inStock ? `In stock · ${result.deliveryDays === 1 ? "Next day" : `${result.deliveryDays}–${result.deliveryDays + 1} days`}` : "Example unavailable";
  const fitClass = result.compatibility === "Likely match" ? "likely" : "verify";
  return `
    <article class="result-row${result.id === bestId ? " best-result" : ""}" role="listitem">
      <div class="seller-info">
        <span class="seller-logo" style="background:${result.color}" aria-hidden="true">${escapeHTML(result.mark)}</span>
        <div class="seller-copy">
          <span class="seller-name">${escapeHTML(result.seller)}${result.id === bestId ? `<em class="row-badge">Best value</em>` : ""}</span>
          <span class="seller-detail">${escapeHTML(result.brand)} ${escapeHTML(result.sku)} · ${stockText}</span>
          <span class="fit-status ${fitClass}">${escapeHTML(result.compatibility)}</span>
        </div>
      </div>
      <div class="price-block">
        <strong>${formatMoney(result.total)}</strong>
        <small>${result.shipping ? `${formatMoney(result.price)} + ${formatMoney(result.shipping)} delivery` : "Delivery included"}</small>
      </div>
      <button class="view-button" type="button" data-offer-id="${result.id}" aria-label="View example details from ${escapeHTML(result.seller)}">Details</button>
    </article>`;
}

function getVisibleResults() {
  const stockOnly = elements.stockFilter.checked;
  const sortBy = elements.sort.value;
  const filtered = state.results.filter(result => !stockOnly || result.inStock);
  return [...filtered].sort((a, b) => {
    if (sortBy === "total") return a.total - b.total;
    if (sortBy === "delivery") return a.deliveryDays - b.deliveryDays || a.total - b.total;
    if (sortBy === "rating") return b.sellerRating - a.sellerRating || a.total - b.total;
    return b.score - a.score;
  });
}

function renderResultList(container, results, bestId) {
  container.setAttribute("role", "list");
  if (!results.length) {
    container.innerHTML = `<div class="empty-results"><strong>No example offers match this filter</strong><span>Turn off “In stock only” to see all demonstration sellers.</span></div>`;
    return;
  }
  container.innerHTML = results.map(result => createResultRow(result, bestId)).join("");
}

function renderResults() {
  const visible = getVisibleResults();
  const specialists = visible.filter(result => result.type === "specialists");
  const retailers = visible.filter(result => result.type === "retailers");
  const best = visible.filter(result => result.inStock).sort((a, b) => a.total - b.total)[0] || visible[0];

  renderResultList(elements.specialistResults, specialists, best?.id);
  renderResultList(elements.retailerResults, retailers, best?.id);
  elements.resultCount.textContent = `${visible.length} ${visible.length === 1 ? "result" : "results"}`;
  elements.specialistCount.textContent = `${specialists.length} example ${specialists.length === 1 ? "store" : "stores"}`;
  elements.retailerCount.textContent = `${retailers.length} example ${retailers.length === 1 ? "store" : "stores"}`;
  elements.vehicleContext.textContent = state.vehicle ? getVehicleLabel() : "No vehicle added · fitment unverified";

  if (best) {
    elements.verdictCopy.textContent = `${best.seller} has the lowest illustrative delivered total at ${formatMoney(best.total)}. This ranking uses demo price, stock and delivery values; confirm the exact part and fitment before purchase.`;
  } else {
    elements.verdictCopy.textContent = "No demonstration offers match the current filters.";
  }
}

function clearScanTimers() {
  state.scanTimers.forEach(clearTimeout);
  state.scanTimers = [];
}

function setBusy(isBusy) {
  state.scanning = isBusy;
  elements.agentShell.setAttribute("aria-busy", String(isBusy));
  elements.input.disabled = isBusy;
  elements.form.querySelector(".submit-search").disabled = isBusy;
}

function setScanStage(stage, title, detail, progress) {
  elements.scanTitle.textContent = title;
  elements.scanDetail.textContent = detail;
  elements.scanProgressBar.style.width = `${progress}%`;
  elements.scanProgress.setAttribute("aria-valuenow", String(progress));
  elements.scanSteps.forEach((step, index) => step.classList.toggle("active", index <= stage));
}

function scrollToElement(element, block = "start") {
  element.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth", block });
}

function updateURL() {
  if (!history.replaceState || location.protocol === "file:") return;
  const url = new URL(location.href);
  url.search = "";
  url.searchParams.set("q", state.query);
  if (state.vehicle) {
    url.searchParams.set("year", state.vehicle.year);
    url.searchParams.set("make", state.vehicle.make);
    url.searchParams.set("model", state.vehicle.model);
    if (state.vehicle.engine) url.searchParams.set("engine", state.vehicle.engine);
  }
  history.replaceState({ query: state.query, vehicle: state.vehicle }, "", url);
}

function startSearch(query) {
  clearScanTimers();
  state.query = query;
  setBusy(true);
  document.body.classList.add("searching");
  elements.scanSection.classList.add("visible");
  elements.scanSection.setAttribute("aria-hidden", "false");
  elements.resultsSection.classList.remove("visible");
  elements.resultsSection.setAttribute("aria-hidden", "true");
  setScanStage(0, "Understanding your request", "Identifying the part category and any vehicle details you supplied…", 12);
  scrollToElement(elements.scanSection, "center");

  const firstDelay = reducedMotion.matches ? 80 : 700;
  const secondDelay = reducedMotion.matches ? 160 : 1450;
  const finishDelay = reducedMotion.matches ? 260 : 2200;

  state.scanTimers.push(setTimeout(() => {
    setScanStage(1, "Scanning the demonstration catalogue", "Generating comparable example listings across 10 specialists and 10 major retail platforms…", 58);
  }, firstDelay));

  state.scanTimers.push(setTimeout(() => {
    setScanStage(2, "Ranking example matches", "Comparing delivered price, availability, seller rating and estimated delivery…", 88);
  }, secondDelay));

  state.scanTimers.push(setTimeout(() => showResults(query), finishDelay));
}

function showResults(query) {
  state.results = generateDemoResults(query);
  elements.resultQuery.textContent = `“${query}”`;
  elements.resultsSummary.textContent = `Generated from ${state.results.length} illustrative seller records${state.vehicle ? ` for ${getVehicleLabel()}` : " without verified vehicle fitment"}.`;
  elements.scanProgressBar.style.width = "100%";
  elements.scanProgress.setAttribute("aria-valuenow", "100");
  elements.scanSection.classList.remove("visible");
  elements.scanSection.setAttribute("aria-hidden", "true");
  elements.resultsSection.classList.add("visible");
  elements.resultsSection.setAttribute("aria-hidden", "false");
  setBusy(false);
  renderResults();
  updateURL();
  scrollToElement(elements.resultsSection);
  window.setTimeout(() => elements.resultsTitle.focus({ preventScroll: true }), reducedMotion.matches ? 0 : 450);
}

function resetToHero({ clearQuery = false } = {}) {
  clearScanTimers();
  setBusy(false);
  document.body.classList.remove("searching");
  elements.scanSection.classList.remove("visible");
  elements.scanSection.setAttribute("aria-hidden", "true");
  elements.resultsSection.classList.remove("visible");
  elements.resultsSection.setAttribute("aria-hidden", "true");
  if (clearQuery) {
    state.query = "";
    elements.input.value = "";
    if (history.replaceState && location.protocol !== "file:") history.replaceState({}, "", location.pathname);
  }
  scrollToElement(elements.hero);
  window.setTimeout(() => elements.input.focus(), reducedMotion.matches ? 0 : 400);
}

function showToast(message) {
  clearTimeout(state.toastTimer);
  elements.toast.textContent = message;
  elements.toast.classList.add("visible");
  state.toastTimer = setTimeout(() => elements.toast.classList.remove("visible"), 3200);
}

function openDialog(dialog) {
  if (!dialog) return;
  dialog.showModal();
}

function closeDialog(dialog) {
  if (dialog?.open) dialog.close();
}

function updateVehicleUI() {
  if (state.vehicle) {
    const shortLabel = `${state.vehicle.year} ${state.vehicle.make} ${state.vehicle.model}`;
    elements.vehicleButtonLabel.textContent = shortLabel;
    elements.vehicleButton.setAttribute("aria-label", `Change vehicle: ${shortLabel}`);
    elements.vehicleContext.textContent = getVehicleLabel();
  } else {
    elements.vehicleButtonLabel.textContent = "Add vehicle";
    elements.vehicleButton.setAttribute("aria-label", "Add vehicle");
    elements.vehicleContext.textContent = "No vehicle added · fitment unverified";
  }
}

function openOffer(offerId) {
  const result = state.results.find(item => item.id === offerId);
  if (!result) return;
  const content = document.querySelector("#offer-dialog-content");
  content.innerHTML = `
    <div class="offer-seller">
      <span class="seller-logo" style="background:${result.color}" aria-hidden="true">${escapeHTML(result.mark)}</span>
      <div><strong>${escapeHTML(result.seller)}</strong><span>${result.sellerRating.toFixed(1)} / 5 example seller rating</span></div>
    </div>
    <div class="offer-product">
      <span class="fit-status ${result.compatibility === "Likely match" ? "likely" : "verify"}">${escapeHTML(result.compatibility)}</span>
      <h3>${escapeHTML(result.productName)}</h3>
      <p>${escapeHTML(result.brand)} · Part number ${escapeHTML(result.sku)}</p>
    </div>
    <dl class="offer-facts">
      <div><dt>Item price</dt><dd>${formatMoney(result.price)}</dd></div>
      <div><dt>Delivery</dt><dd>${result.shipping ? formatMoney(result.shipping) : "Included"}</dd></div>
      <div><dt>Example total</dt><dd>${formatMoney(result.total)}</dd></div>
      <div><dt>Availability</dt><dd>${result.inStock ? "Example in stock" : "Example unavailable"}</dd></div>
      <div><dt>Delivery estimate</dt><dd>${result.deliveryDays}–${result.deliveryDays + 1} days</dd></div>
      <div><dt>Vehicle</dt><dd>${escapeHTML(result.vehicleLabel || "Not supplied")}</dd></div>
    </dl>
    <div class="offer-warning"><strong>Verify before buying</strong><span>This is an illustrative record, not a live offer. The button below opens the seller homepage, not this specific product.</span></div>
    <a class="primary-button external-button" href="${result.sellerUrl}" target="_blank" rel="noopener noreferrer">Visit ${escapeHTML(result.seller)} homepage ↗</a>`;
  document.querySelector("#offer-dialog-title").textContent = `${result.seller} details`;
  openDialog(document.querySelector("#offer-dialog"));
}

async function shareComparison() {
  updateURL();
  const shareData = {
    title: "Partly AI example comparison",
    text: `Example comparison for ${state.query}${state.vehicle ? ` · ${getVehicleLabel()}` : ""}`,
    url: location.href
  };
  try {
    if (navigator.share) {
      await navigator.share(shareData);
      return;
    }
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(location.href);
    } else {
      const textArea = document.createElement("textarea");
      textArea.value = location.href;
      textArea.style.position = "fixed";
      textArea.style.opacity = "0";
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      textArea.remove();
    }
    showToast("Comparison link copied");
  } catch (error) {
    if (error.name !== "AbortError") showToast("Unable to share this comparison");
  }
}

function closeMobileMenu() {
  elements.mainNav.classList.remove("open");
  elements.menuButton.setAttribute("aria-expanded", "false");
  elements.menuButton.setAttribute("aria-label", "Open menu");
}

elements.form.addEventListener("submit", event => {
  event.preventDefault();
  const query = elements.input.value.replace(/\s+/g, " ").trim();
  elements.searchError.textContent = "";
  elements.input.removeAttribute("aria-invalid");
  if (query.length < 3) {
    elements.searchError.textContent = "Describe a part using at least 3 characters.";
    elements.input.setAttribute("aria-invalid", "true");
    elements.input.focus();
    if (!reducedMotion.matches) {
      elements.form.animate([
        { transform: "translateX(0)" },
        { transform: "translateX(-5px)" },
        { transform: "translateX(5px)" },
        { transform: "translateX(0)" }
      ], { duration: 280 });
    }
    return;
  }
  startSearch(query);
});

elements.input.addEventListener("input", () => {
  if (elements.input.value.trim().length >= 3) {
    elements.searchError.textContent = "";
    elements.input.removeAttribute("aria-invalid");
  }
});

document.querySelectorAll("[data-query]").forEach(button => {
  button.addEventListener("click", () => {
    elements.input.value = button.dataset.query;
    elements.searchError.textContent = "";
    elements.input.removeAttribute("aria-invalid");
    elements.input.focus();
  });
});

document.querySelector("#new-search-button").addEventListener("click", () => resetToHero({ clearQuery: true }));
document.querySelector("#cancel-search").addEventListener("click", () => resetToHero());
elements.sort.addEventListener("change", renderResults);
elements.stockFilter.addEventListener("change", renderResults);
document.querySelector("#share-button").addEventListener("click", shareComparison);

elements.resultsSection.addEventListener("click", event => {
  const button = event.target.closest("[data-offer-id]");
  if (button) openOffer(button.dataset.offerId);
});

elements.vehicleButton.addEventListener("click", () => {
  const dialog = document.querySelector("#vehicle-dialog");
  if (state.vehicle) {
    document.querySelector("#vehicle-year").value = state.vehicle.year;
    document.querySelector("#vehicle-make").value = state.vehicle.make;
    document.querySelector("#vehicle-model").value = state.vehicle.model;
    document.querySelector("#vehicle-engine").value = state.vehicle.engine;
  }
  openDialog(dialog);
});

document.querySelector("#vehicle-form").addEventListener("submit", event => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const vehicle = {
    year: String(formData.get("year")).trim(),
    make: String(formData.get("make")).trim(),
    model: String(formData.get("model")).trim(),
    engine: String(formData.get("engine")).trim()
  };
  const error = document.querySelector("#vehicle-error");
  if (!vehicle.year || !vehicle.make || !vehicle.model || Number(vehicle.year) < 1980 || Number(vehicle.year) > 2026) {
    error.textContent = "Enter a valid year, make and model.";
    return;
  }
  error.textContent = "";
  state.vehicle = vehicle;
  updateVehicleUI();
  closeDialog(document.querySelector("#vehicle-dialog"));
  showToast(`${vehicle.year} ${vehicle.make} ${vehicle.model} added`);
  if (state.results.length) {
    state.results = generateDemoResults(state.query);
    renderResults();
    updateURL();
  }
});

document.querySelector("#clear-vehicle").addEventListener("click", () => {
  state.vehicle = null;
  document.querySelector("#vehicle-form").reset();
  updateVehicleUI();
  closeDialog(document.querySelector("#vehicle-dialog"));
  showToast("Vehicle removed");
  if (state.results.length) {
    state.results = generateDemoResults(state.query);
    renderResults();
    updateURL();
  }
});

document.querySelector("#early-access-button").addEventListener("click", () => openDialog(document.querySelector("#access-dialog")));
document.querySelector("#sign-in-button").addEventListener("click", () => openDialog(document.querySelector("#signin-dialog")));
document.querySelectorAll("[data-mobile-dialog]").forEach(button => {
  button.addEventListener("click", () => {
    closeMobileMenu();
    openDialog(document.querySelector(`#${button.dataset.mobileDialog}`));
  });
});

document.querySelector("#access-form").addEventListener("submit", event => {
  event.preventDefault();
  const email = document.querySelector("#access-email");
  const error = document.querySelector("#access-error");
  if (!email.validity.valid) {
    error.textContent = "Enter a valid email address.";
    email.focus();
    return;
  }
  try {
    localStorage.setItem("partlyEarlyAccessEmail", email.value.trim());
  } catch (_) {
    // Storage may be disabled; the successful interaction does not depend on it.
  }
  error.textContent = "";
  closeDialog(document.querySelector("#access-dialog"));
  showToast("You’re on the demo early-access list");
});

document.querySelector("#signin-form").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const error = document.querySelector("#signin-error");
  if (!form.checkValidity()) {
    error.textContent = "Enter a valid email and a password of at least 8 characters.";
    form.reportValidity();
    return;
  }
  error.textContent = "Secure sign-in requires the production authentication service.";
});

document.querySelectorAll("[data-info]").forEach(button => {
  button.addEventListener("click", () => {
    const page = infoPages[button.dataset.info];
    if (!page) return;
    document.querySelector("#info-dialog-kicker").textContent = page.kicker;
    document.querySelector("#info-dialog-title").textContent = page.title;
    document.querySelector("#info-dialog-content").innerHTML = page.content;
    closeMobileMenu();
    openDialog(document.querySelector("#info-dialog"));
  });
});

document.querySelectorAll("[data-close-dialog]").forEach(button => {
  button.addEventListener("click", () => closeDialog(button.closest("dialog")));
});

document.querySelectorAll("dialog").forEach(dialog => {
  dialog.addEventListener("click", event => {
    if (event.target === dialog) closeDialog(dialog);
  });
});

elements.menuButton.addEventListener("click", () => {
  const isOpen = elements.mainNav.classList.toggle("open");
  elements.menuButton.setAttribute("aria-expanded", String(isOpen));
  elements.menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

elements.mainNav.addEventListener("click", event => {
  if (event.target.matches("a")) closeMobileMenu();
});

document.addEventListener("click", event => {
  if (!elements.mainNav.contains(event.target) && !elements.menuButton.contains(event.target)) closeMobileMenu();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMobileMenu();
});

function restoreURLState() {
  const params = new URLSearchParams(location.search);
  const query = params.get("q")?.trim();
  const year = params.get("year")?.trim();
  const make = params.get("make")?.trim();
  const model = params.get("model")?.trim();
  if (year && make && model) {
    state.vehicle = { year, make, model, engine: params.get("engine")?.trim() || "" };
    updateVehicleUI();
  }
  if (query && query.length >= 3) {
    elements.input.value = query;
    window.setTimeout(() => startSearch(query), 150);
  }
}

restoreURLState();
