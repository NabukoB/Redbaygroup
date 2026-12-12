// Redbay Essentials: building materials we supply. Prices are Redbay's own, in KSh, no VAT added.
export type Product = {
  slug: string;
  category: string; // shelf the product sits on, for example "Water storage tanks"
  brand: string;
  name: string;
  litres: number; // tanks only; set 0 for products that are not sold by volume
  price: number;
  unit?: "each" | "metre" | "roll"; // how the price is counted; default each
  unitLabel?: string; // shown after the price, for example "per 16 m roll"
  group?: string; // products sharing a group show as one card with a choice (for example the gauge)
  option?: string; // the choice within the group, for example "Gauge 30"
  detail?: string; // short line under the name, for example "Matte finish"
  image?: string; // photo in public/shop; tanks use the drawn tank picture
};

// Sheets are priced per metre: the supplier's price plus Redbay's margin (cost ÷ 0.8, the 20% gross margin), to the nearest KSh 10
const withMargin = (cost: number) => Math.round(cost / 0.8 / 10) * 10;
const sheet = (slug: string, name: string, detail: string, image: string, gauges: [string, number][]): Product[] =>
  gauges.map(([g, cost]) => ({
    slug: `${slug}-g${g}`,
    category: "Roofing sheets",
    brand: "Roofing sheet",
    name: `${name}, gauge ${g}`,
    litres: 0,
    price: withMargin(cost),
    unit: "metre",
    group: slug,
    option: `Gauge ${g}`,
    detail,
    image: `/shop/${image}.webp`,
  }));

// Fencing mesh: one card per wire and mesh, with a choice of height (4 to 8 ft), priced per 16 m roll
const fence = (slug: string, name: string, detail: string, costs: number[], brand = "Chain link"): Product[] =>
  costs.map((cost, i) => ({
    slug: `${slug}-${4 + i}ft`,
    category: "Fencing",
    brand,
    name: `${name}, ${4 + i} ft high`,
    litres: 0,
    price: withMargin(cost),
    unit: "roll",
    unitLabel: "per 16\u00a0m roll",
    group: slug,
    option: `${4 + i} ft`,
    detail: `${detail}. 16 m roll`,
    image: brand === "Chain link" ? "/shop/chain-link.webp" : "/shop/chicken-mesh.svg",
  }));

// Short name shown on a product card, under the brand
export function productTitle(p: Product) {
  if (p.litres) return `${p.litres.toLocaleString("en-KE")} litre water tank`;
  return p.group ? p.name.replace(/, gauge \d+$/, "").replace(/, \d+ ft high$/, "").replace(/, [\d.]+ mm thick$/, "") : p.name;
}

export const productsUpdated = "December 2026";

export const products: Product[] = [
  // Waterproofing, Redbay prices (December 2026)
  { slug: "app-membrane-3-5mm", category: "Waterproofing", brand: "APP membrane", name: "APP torch-on membrane, 1 × 10 m roll, 3.5 mm thick", litres: 0, price: 6000, unit: "roll", unitLabel: "per 10 m² roll", group: "app-membrane", option: "3.5 mm", detail: "Bitumen membrane, torched on. 3.5 mm for roofs, slabs and foundations that get covered by screed, tiles or soil. Torch gas: a 13 kg cylinder lays about 10 rolls", image: "/shop/app-membrane.svg" },
  { slug: "app-membrane-5mm", category: "Waterproofing", brand: "APP membrane", name: "APP torch-on membrane, 1 × 10 m roll, 5 mm thick", litres: 0, price: 6900, unit: "roll", unitLabel: "per 10 m² roll", group: "app-membrane", option: "5 mm", detail: "Bitumen membrane, torched on. 5 mm for flat roofs and terraces left exposed to sun and foot traffic. Torch gas: a 13 kg cylinder lays about 10 rolls", image: "/shop/app-membrane.svg" },
  { slug: "bitumen-primer-20l", category: "Waterproofing", brand: "Primer", name: "Bitumen primer, 20 litres", litres: 0, price: 4400, unitLabel: "per 20 L drum", detail: "Brushed on the clean, dry slab before the membrane goes down. One drum primes about 65 m²", image: "/shop/primer-drum.svg" },
  { slug: "sika-cementitious-kit", category: "Waterproofing", brand: "Sika", name: "Sika cementitious waterproofing, 25 kg kit", litres: 0, price: 6250, unitLabel: "per 25 kg kit", detail: "Powder and liquid mixed and brushed on in two coats. For bathrooms, balconies, water tanks and basement walls. One kit covers about 6.5 m²", image: "/shop/cementitious-kit.svg" },
  { slug: "kentank-5000-litre", category: "Water storage tanks", brand: "Kentank", name: "Kentank 5,000 litre water tank", litres: 5000, price: 40000 },
  { slug: "top-tank-5000-litre", category: "Water storage tanks", brand: "Top Tank", name: "Top Tank 5,000 litre water tank", litres: 5000, price: 38000 },
  { slug: "kentank-10000-litre", category: "Water storage tanks", brand: "Kentank", name: "Kentank 10,000 litre water tank", litres: 10000, price: 85000 },
  { slug: "top-tank-10000-litre", category: "Water storage tanks", brand: "Top Tank", name: "Top Tank 10,000 litre water tank", litres: 10000, price: 82000 },
  // Chain link and chicken mesh, per 16 m roll. Supplier cost in KSh (price list effective January 2024, confirmed current December 2026)
  ...fence("chain-link-12g-80", "Chain link 12.5 gauge, 80 mm mesh", "2.5 mm wire, 80 × 80 mm mesh. Galvanised, barbed ends. Our usual farm and plot fence", [7500, 9375, 11250, 13125, 15000]),
  ...fence("chain-link-12g-50", "Chain link 12.5 gauge, 50 mm mesh", "2.5 mm wire, 50 × 50 mm mesh. Galvanised, barbed ends", [13200, 16400, 19700, 23000, 26300]),
  ...fence("chain-link-12g-65", "Chain link 12.5 gauge, 65 mm mesh", "2.5 mm wire, 65 × 65 mm mesh. Galvanised, barbed ends", [11100, 13900, 16700, 19500, 22200]),
  ...fence("chain-link-11g-50", "Chain link 11 gauge, 50 mm mesh", "Heavier 3 mm wire, 50 × 50 mm mesh. Galvanised, barbed ends", [20700, 25900, 31000, 36100, 41300]),
  ...fence("chain-link-11g-65", "Chain link 11 gauge, 65 mm mesh", "Heavier 3 mm wire, 65 × 65 mm mesh. Galvanised, barbed ends", [15400, 19200, 23100, 26900, 30700]),
  ...fence("chicken-mesh", "Chicken mesh 17 gauge, 25 mm", "25 × 25 mm mesh. Galvanised", [5500, 6875, 8250, 9625, 11000], "Chicken mesh"),
  // Supplier cost per metre in KSh, December 2026
  ...sheet("europe-tile", "Europe tile profile sheet", "Matte finish. Red, grey and brown", "europe-tile", [["30", 750], ["28", 850]]),
  ...sheet("jenga-tile", "Jenga tile profile sheet", "Matte finish", "jenga-tile", [["30", 750], ["28", 850]]),
  ...sheet("classic-brit-tile", "Classic Brit tile profile sheet", "Matte finish", "classic-brit-tile", [["30", 750], ["28", 850]]),
  ...sheet("box-profile-matte", "Box profile sheet, matte", "Matte (rough) finish", "box-profile-matte", [["30", 650], ["28", 800]]),
  ...sheet("box-profile-glossy", "Box profile sheet, glossy", "Glossy finish. All colours", "box-profile-glossy", [["30", 550]]),
  ...sheet("corrugated-glossy", "Corrugated sheet, glossy", "Glossy finish", "corrugated-glossy", [["30", 550]]),
];
