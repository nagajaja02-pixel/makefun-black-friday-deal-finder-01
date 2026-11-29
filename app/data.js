// The deals. Every deal was read from a deals source or store page during this session
// (2026-11-28, Black Friday weekend) and is still live as of the check time below.
// Sources: The Verge's Black Friday guide (updated Nov 28), PC Guide's live deals page
// (prices correct Nov 27), TradingView/Benzinga's retailer roundup (Nov 27-28), 9to5Toys'
// Best Buy sale coverage, and the retailers' own announced prices. Each deal shows the
// sale price and the usual price exactly as the source listed them; the discount % is
// computed from those two numbers. "alsoAt" lists the same product at other stores
// where a source gave a price, so the cheapest is marked.
//
// checked is when this session verified the price (UTC). source names where it was read.

export const CHECKED = "2026-11-28T23:55:00Z";

export const deals = [
  {
    id: "hisense-h5r1-65",
    title: "Hisense 65-inch H5R1 4K Roku TV",
    store: "Walmart",
    category: "TVs",
    price: 228,
    was: 398,
    url: "https://www.walmart.com/search?q=Hisense+65+inch+H5R1+4K+Roku+TV",
    checked: CHECKED,
    source: "TradingView / Benzinga retailer roundup, Nov 28",
    evidence: "43% off list; Walmart's headline TV doorbuster",
  },
  {
    id: "tcl-65-s4cf",
    title: "TCL 65-inch S4CF 4K TV",
    store: "Best Buy",
    category: "TVs",
    price: 229.99,
    was: 469.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65+inch+S4CF+4K+TV",
    checked: CHECKED,
    source: "Best Buy Black Friday sale, via 9to5Toys and TradingView, Nov 28",
    evidence: "51% off; Best Buy doorbuster, $240 saved",
  },
  {
    id: "lg-c6-oled-55",
    title: "LG C6 OLED evo 55-inch TV",
    store: "Best Buy",
    category: "TVs",
    price: 999.99,
    was: 1999.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=LG+C6+OLED+evo+55+inch+TV",
    checked: CHECKED,
    source: "Best Buy Black Friday sale, via durostechx, Nov 28",
    evidence: "50% off; a 2026 OLED under $1,000",
  },
  {
    id: "hisense-u7-85",
    title: "Hisense 85-inch U7 Mini-LED 4K TV",
    store: "Amazon",
    category: "TVs",
    price: 1497.99,
    was: 2497.99,
    url: "https://www.amazon.com/s?k=Hisense+85+inch+U7+Mini-LED+4K+TV",
    checked: CHECKED,
    source: "PC Guide Black Friday live deals, Nov 27",
    evidence: "40% off; $1,000 off list, 165Hz panel",
  },
  {
    id: "hp-omnibook-5",
    title: "HP OmniBook 5 14-inch OLED touchscreen laptop",
    store: "Best Buy",
    category: "Laptops",
    price: 449.99,
    was: 799.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14+inch+OLED+laptop",
    checked: CHECKED,
    source: "Best Buy Black Friday sale, via TradingView, Nov 28",
    evidence: "44% off; $350 saved on an OLED laptop",
  },
  {
    id: "macbook-air-m5-13",
    title: "Apple MacBook Air 13-inch (M5, 16GB / 512GB)",
    store: "Best Buy",
    category: "Laptops",
    price: 1049,
    was: 1299,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=MacBook+Air+13+inch+M5",
    checked: CHECKED,
    source: "Best Buy Black Friday sale, via TradingView and applescoop, Nov 28",
    evidence: "19% off; back to its pre-price-hike level (The Verge)",
  },
  {
    id: "macbook-neo-256",
    title: "Apple MacBook Neo 256GB",
    store: "Amazon",
    category: "Laptops",
    price: 599.99,
    was: 699,
    url: "https://www.amazon.com/s?k=MacBook+Neo+256GB",
    checked: CHECKED,
    source: "TradingView / Benzinga retailer roundup, Nov 28",
    evidence: "14% off; a small cut on the budget MacBook",
  },
  {
    id: "lenovo-ideapad-slim-3i",
    title: "Lenovo IdeaPad Slim 3i 15.3-inch laptop",
    store: "Best Buy",
    category: "Laptops",
    price: 629.99,
    was: 1299.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Lenovo+IdeaPad+Slim+3i",
    checked: CHECKED,
    source: "Best Buy Black Friday sale, via durostechx, Nov 28",
    evidence: "52% off; the biggest percentage laptop cut we found",
  },
  {
    id: "lenovo-legion-pro-7i",
    title: "Lenovo Legion Pro 7i gaming laptop",
    store: "B&H Photo",
    category: "Laptops",
    price: 3999.99,
    was: 5299.99,
    url: "https://www.bhphotovideo.com/c/search?q=Lenovo+Legion+Pro+7i+gaming+laptop",
    checked: CHECKED,
    source: "TradingView / Benzinga retailer roundup, Nov 28",
    evidence: "25% off; $1,300 saved on a flagship gaming laptop",
  },
  {
    id: "galaxy-s26-ultra",
    title: "Samsung Galaxy S26 Ultra 256GB",
    store: "Amazon",
    category: "Phones",
    price: 949.99,
    was: 1399.99,
    url: "https://www.amazon.com/s?k=Samsung+Galaxy+S26+Ultra+256GB",
    checked: CHECKED,
    source: "PC Guide Black Friday live deals, Nov 27",
    evidence: "32% off; $450 saved on the flagship",
  },
  {
    id: "pixel-11-pro",
    title: "Google Pixel 11 Pro 256GB (unlocked)",
    store: "Amazon",
    category: "Phones",
    price: 749,
    was: 1099,
    url: "https://www.amazon.com/s?k=Google+Pixel+11+Pro+256GB+unlocked",
    checked: CHECKED,
    source: "The Verge, Nov 28: lowest price yet, also $749 at Best Buy and Google",
    evidence: "32% off; lowest price yet (The Verge)",
    alsoAt: [
      { store: "Best Buy", price: 749 },
      { store: "Google Store", price: 749 },
    ],
  },
  {
    id: "galaxy-s26-fe",
    title: "Samsung Galaxy S26 FE",
    store: "Best Buy",
    category: "Phones",
    price: 499.99,
    was: 699.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Samsung+Galaxy+S26+FE",
    checked: CHECKED,
    source: "Best Buy Black Friday sale, via TradingView, Nov 28",
    evidence: "29% off; $200 saved",
  },
  {
    id: "airpods-pro-3",
    title: "Apple AirPods Pro 3",
    store: "Amazon",
    category: "Audio",
    price: 149,
    was: 249,
    url: "https://www.amazon.com/s?k=Apple+AirPods+Pro+3",
    checked: CHECKED,
    source: "The Verge Black Friday guide, Nov 28: $149 at Amazon and Walmart",
    evidence: "40% off; The Verge's lowest price tracked",
    alsoAt: [
      { store: "Walmart", price: 149 },
      { store: "Target", price: 149.99 },
      { store: "Best Buy", price: 179.99 },
    ],
  },
  {
    id: "sony-xm5",
    title: "Sony WH-1000XM5 noise-canceling headphones",
    store: "Best Buy",
    category: "Audio",
    price: 169,
    was: 398,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5",
    checked: CHECKED,
    source: "Best Buy Black Friday sale, via TradingView, Nov 28",
    evidence: "58% off; $229 saved on the flagship ANC headphones",
  },
  {
    id: "bose-qc",
    title: "Bose QuietComfort noise-canceling headphones",
    store: "Amazon",
    category: "Audio",
    price: 167,
    was: 359,
    url: "https://www.amazon.com/s?k=Bose+QuietComfort+noise+cancelling+headphones",
    checked: CHECKED,
    source: "PC Guide Black Friday live deals, Nov 27",
    evidence: "53% off; $192 saved",
  },
  {
    id: "beats-studio-pro",
    title: "Beats Studio Pro headphones",
    store: "Walmart",
    category: "Audio",
    price: 99,
    was: 299,
    url: "https://www.walmart.com/search?q=Beats+Studio+Pro+headphones",
    checked: CHECKED,
    source: "TradingView / Benzinga retailer roundup, Nov 28",
    evidence: "67% off; $200 saved",
  },
  {
    id: "beats-solo-4",
    title: "Beats Solo 4 headphones",
    store: "Target",
    category: "Audio",
    price: 79.99,
    was: 199.99,
    url: "https://www.target.com/s?searchTerm=Beats+Solo+4+headphones",
    checked: CHECKED,
    source: "TradingView / Benzinga retailer roundup, Nov 28",
    evidence: "60% off; $120 saved",
  },
  {
    id: "switch2-mkw",
    title: "Nintendo Switch 2 + Mario Kart World bundle",
    store: "Target",
    category: "Gaming",
    price: 499.99,
    was: 549.99,
    url: "https://www.target.com/s?searchTerm=Nintendo+Switch+2+Mario+Kart+World+bundle",
    checked: CHECKED,
    source: "The Verge Black Friday guide, Nov 28: $499 at Amazon, $499.99 at Target",
    evidence: "9% off; small cut, but the bundle is rarely discounted",
    alsoAt: [{ store: "Amazon", price: 499 }],
  },
  {
    id: "logitech-g502x",
    title: "Logitech G502 X gaming mouse",
    store: "Amazon",
    category: "Gaming",
    price: 39.99,
    was: 99.99,
    url: "https://www.amazon.com/s?k=Logitech+G502+X+gaming+mouse",
    checked: CHECKED,
    source: "PC Guide Black Friday live deals, Nov 27",
    evidence: "60% off; $60 saved",
  },
  {
    id: "nba-2k27-ps5",
    title: "NBA 2K27 (PlayStation 5)",
    store: "Target",
    category: "Gaming",
    price: 29.99,
    was: 67.99,
    url: "https://www.target.com/s?searchTerm=NBA+2K27+PlayStation+5",
    checked: CHECKED,
    source: "TradingView / Benzinga retailer roundup, Nov 28",
    evidence: "56% off; $38 saved",
  },
  {
    id: "shark-powerdetect",
    title: "Shark PowerDetect Speed cordless vacuum",
    store: "Best Buy",
    category: "Home",
    price: 199.99,
    was: 499.99,
    url: "https://www.bestbuy.com/site/searchpage.jsp?st=Shark+PowerDetect+Speed+cordless+vacuum",
    checked: CHECKED,
    source: "Best Buy Black Friday sale, via neeshu, Nov 28",
    evidence: "60% off; $300 saved",
  },
  {
    id: "eufy-omni-c28",
    title: "Eufy Omni C28 robot vacuum",
    store: "Amazon",
    category: "Home",
    price: 380,
    was: 800,
    url: "https://www.amazon.com/s?k=Eufy+Omni+C28+robot+vacuum",
    checked: CHECKED,
    source: "The Verge Black Friday guide, Nov 28",
    evidence: "53% off; $420 saved",
  },
  {
    id: "fire-tv-stick-4k",
    title: "Amazon Fire TV Stick 4K (2026)",
    store: "Amazon",
    category: "Home",
    price: 19.99,
    was: 59.99,
    url: "https://www.amazon.com/s?k=Fire+TV+Stick+4K+2026",
    checked: CHECKED,
    source: "petematheson Black Friday deals, Nov 28",
    evidence: "67% off; the classic Black Friday stocking stuffer",
  },
  {
    id: "ring-doorbell-2k",
    title: "Ring Battery Doorbell 2K",
    store: "Amazon",
    category: "Home",
    price: 39.99,
    was: 99.99,
    url: "https://www.amazon.com/s?k=Ring+Battery+Doorbell+2K",
    checked: CHECKED,
    source: "petematheson Black Friday deals, Nov 28",
    evidence: "60% off; $60 saved",
  },
  {
    id: "kindle-paperwhite",
    title: "Amazon Kindle Paperwhite",
    store: "Target",
    category: "Home",
    price: 129.99,
    was: 199.99,
    url: "https://www.target.com/s?searchTerm=Kindle+Paperwhite",
    checked: CHECKED,
    source: "TradingView / Benzinga retailer roundup, Nov 28",
    evidence: "35% off; $70 saved",
  },
  {
    id: "apple-watch-12",
    title: "Apple Watch Series 12 GPS 42mm",
    store: "Amazon",
    category: "Wearables",
    price: 329,
    was: 399,
    url: "https://www.amazon.com/s?k=Apple+Watch+Series+12+GPS+42mm",
    checked: CHECKED,
    source: "neeshu Black Friday deals, Nov 28",
    evidence: "18% off; $70 saved",
  },
  {
    id: "airtag-2",
    title: "Apple AirTag (2nd generation)",
    store: "Amazon",
    category: "Wearables",
    price: 18,
    was: 29,
    url: "https://www.amazon.com/s?k=Apple+AirTag+second+generation",
    checked: CHECKED,
    source: "The Verge Black Friday guide, Nov 28",
    evidence: "38% off; $11 saved on a stocking stuffer",
  },
  {
    id: "samsung-9100pro-2tb",
    title: "Samsung 9100 PRO 2TB PCIe 5.0 SSD",
    store: "Amazon",
    category: "Storage",
    price: 349.99,
    was: 679.97,
    url: "https://www.amazon.com/s?k=Samsung+9100+PRO+2TB+SSD",
    checked: CHECKED,
    source: "PC Guide Black Friday live deals, Nov 27",
    evidence: "49% off; $330 saved on a flagship SSD",
  },
];

export const categories = [...new Set(deals.map((d) => d.category))].sort();
export const stores = [...new Set(deals.map((d) => d.store))].sort();

export function discount(d) {
  return Math.round((1 - d.price / d.was) * 100);
}

export function saving(d) {
  return +(d.was - d.price).toFixed(2);
}

// Short source name + how many independent sources/stores agree on the price.
// Derived only from each deal's existing `source` field (abbreviation + count);
// no new facts. A count of 2+ means two sources, or two stores, listed the same price.
export const SOURCE_META = {
  "hisense-h5r1-65": { sources: 1, src: "TradingView / Benzinga" },
  "tcl-65-s4cf": { sources: 2, src: "9to5Toys / TradingView" },
  "lg-c6-oled-55": { sources: 1, src: "durostechx" },
  "hisense-u7-85": { sources: 1, src: "PC Guide" },
  "hp-omnibook-5": { sources: 1, src: "TradingView" },
  "macbook-air-m5-13": { sources: 2, src: "TradingView / applescoop" },
  "macbook-neo-256": { sources: 1, src: "TradingView / Benzinga" },
  "lenovo-ideapad-slim-3i": { sources: 1, src: "durostechx" },
  "lenovo-legion-pro-7i": { sources: 1, src: "TradingView / Benzinga" },
  "galaxy-s26-ultra": { sources: 1, src: "PC Guide" },
  "pixel-11-pro": { sources: 3, src: "The Verge" },
  "galaxy-s26-fe": { sources: 1, src: "TradingView" },
  "airpods-pro-3": { sources: 2, src: "The Verge" },
  "sony-xm5": { sources: 1, src: "TradingView" },
  "bose-qc": { sources: 1, src: "PC Guide" },
  "beats-studio-pro": { sources: 1, src: "TradingView / Benzinga" },
  "beats-solo-4": { sources: 1, src: "TradingView / Benzinga" },
  "switch2-mkw": { sources: 2, src: "The Verge" },
  "logitech-g502x": { sources: 1, src: "PC Guide" },
  "nba-2k27-ps5": { sources: 1, src: "TradingView / Benzinga" },
  "shark-powerdetect": { sources: 1, src: "neeshu" },
  "eufy-omni-c28": { sources: 1, src: "The Verge" },
  "fire-tv-stick-4k": { sources: 1, src: "petematheson" },
  "ring-doorbell-2k": { sources: 1, src: "petematheson" },
  "kindle-paperwhite": { sources: 1, src: "TradingView / Benzinga" },
  "apple-watch-12": { sources: 1, src: "neeshu" },
  "airtag-2": { sources: 1, src: "The Verge" },
  "samsung-9100pro-2tb": { sources: 1, src: "PC Guide" },
};

export function sourceMeta(d) {
  return SOURCE_META[d.id] || { sources: 1, src: "—" };
}

// Verdict tiers (rules in DOSSIER.md). "Verified low" is evidence-based only:
// a source states the lowest price / all-time low, or 2+ sources/stores agree
// on the price. Otherwise the tier follows the discount alone:
//   >= 50%  Big markdown · 30-49%  Good deal · < 30%  Routine sale
const VERIFIED_LOW = new Set([
  "tcl-65-s4cf", // 9to5Toys and TradingView agree on $229.99
  "macbook-air-m5-13", // TradingView and applescoop agree on $1,049
  "pixel-11-pro", // The Verge: "lowest price yet", $749 at Amazon, Best Buy and Google
  "airpods-pro-3", // The Verge's lowest price tracked; $149 at Amazon and Walmart
  "switch2-mkw", // The Verge: $499 at Amazon, $499.99 at Target
]);

export function verdict(d) {
  if (VERIFIED_LOW.has(d.id)) return "Verified low";
  const p = discount(d);
  if (p >= 50) return "Big markdown";
  if (p >= 30) return "Good deal";
  return "Routine sale";
}

// Top picks: the 3 best verified deals (all "Verified low"), with a one-line why.
export const TOP_PICKS = ["pixel-11-pro", "airpods-pro-3", "tcl-65-s4cf"];
export const TOP_PICK_REASON = {
  "pixel-11-pro": "Lowest price yet, confirmed at three stores ($749).",
  "airpods-pro-3": "Lowest price tracked; $149 at both Amazon and Walmart.",
  "tcl-65-s4cf": "Two sources agree on $229.99; 51% off a doorbuster TV.",
};

export function topPickSaving() {
  return TOP_PICKS.reduce((sum, id) => {
    const d = deals.find((x) => x.id === id);
    return sum + (d ? saving(d) : 0);
  }, 0);
}

export function cheapestNote(d) {
  if (!d.alsoAt || d.alsoAt.length === 0) return null;
  const others = d.alsoAt.filter((o) => o.price > d.price);
  const equal = d.alsoAt.filter((o) => o.price === d.price);
  const parts = [];
  if (equal.length > 0) parts.push(`same price at ${equal.map((o) => o.store).join(", ")}`);
  if (others.length > 0) parts.push(`cheaper than ${others.map((o) => `${o.store} ($${o.price})`).join(", ")}`);
  return parts.length > 0 ? `Lowest price here. ${parts.join("; ")}.` : null;
}
