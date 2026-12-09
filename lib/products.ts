// Redbay Essentials: building materials we supply. Prices are Redbay's own, in KSh, no VAT added.
export type Product = {
  slug: string;
  category: string; // shelf the product sits on, for example "Water storage tanks"
  brand: string;
  name: string;
  litres: number; // tanks only; set 0 for products that are not sold by volume
  price: number;
};

// Short name shown on a product card, under the brand
export function productTitle(p: Product) {
  return p.litres ? `${p.litres.toLocaleString("en-KE")} litre water tank` : p.name;
}

export const productsUpdated = "December 2026";

export const products: Product[] = [
  { slug: "kentank-5000-litre", category: "Water storage tanks", brand: "Kentank", name: "Kentank 5,000 litre water tank", litres: 5000, price: 40000 },
  { slug: "top-tank-5000-litre", category: "Water storage tanks", brand: "Top Tank", name: "Top Tank 5,000 litre water tank", litres: 5000, price: 38000 },
  { slug: "kentank-10000-litre", category: "Water storage tanks", brand: "Kentank", name: "Kentank 10,000 litre water tank", litres: 10000, price: 85000 },
  { slug: "top-tank-10000-litre", category: "Water storage tanks", brand: "Top Tank", name: "Top Tank 10,000 litre water tank", litres: 10000, price: 82000 },
];
