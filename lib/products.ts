// Redbay Essentials: building materials we supply. Prices are Redbay's own, in KSh, no VAT added.
export type Product = {
  slug: string;
  category: string; // shelf the product sits on, for example "Water storage tanks"
  brand: string;
  name: string;
  litres: number; // tanks only; set 0 for products that are not sold by volume
  price: number;
  unit?: "each" | "metre"; // how the price is counted; default each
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

// Short name shown on a product card, under the brand
export function productTitle(p: Product) {
  if (p.litres) return `${p.litres.toLocaleString("en-KE")} litre water tank`;
  return p.group ? p.name.replace(/, gauge \d+$/, "") : p.name;
}

export const productsUpdated = "December 2026";

export const products: Product[] = [
  { slug: "kentank-5000-litre", category: "Water storage tanks", brand: "Kentank", name: "Kentank 5,000 litre water tank", litres: 5000, price: 40000 },
  { slug: "top-tank-5000-litre", category: "Water storage tanks", brand: "Top Tank", name: "Top Tank 5,000 litre water tank", litres: 5000, price: 38000 },
  { slug: "kentank-10000-litre", category: "Water storage tanks", brand: "Kentank", name: "Kentank 10,000 litre water tank", litres: 10000, price: 85000 },
  { slug: "top-tank-10000-litre", category: "Water storage tanks", brand: "Top Tank", name: "Top Tank 10,000 litre water tank", litres: 10000, price: 82000 },
  // Supplier cost per metre in KSh, December 2026
  ...sheet("europe-tile", "Europe tile profile sheet", "Matte finish. Red, grey and brown", "europe-tile", [["30", 750], ["28", 850]]),
  ...sheet("jenga-tile", "Jenga tile profile sheet", "Matte finish", "jenga-tile", [["30", 750], ["28", 850]]),
  ...sheet("classic-brit-tile", "Classic Brit tile profile sheet", "Matte finish", "classic-brit-tile", [["30", 750], ["28", 850]]),
  ...sheet("box-profile-matte", "Box profile sheet, matte", "Matte (rough) finish", "box-profile-matte", [["30", 650], ["28", 800]]),
  ...sheet("box-profile-glossy", "Box profile sheet, glossy", "Glossy finish. All colours", "box-profile-glossy", [["30", 550]]),
  ...sheet("corrugated-glossy", "Corrugated sheet, glossy", "Glossy finish", "corrugated-glossy", [["30", 550]]),
];
