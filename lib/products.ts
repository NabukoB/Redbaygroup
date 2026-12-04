// Redbay Essentials: building materials we supply. Prices are Redbay's own, in KSh, no VAT added.
export type Product = {
  slug: string;
  category: "Water storage tanks";
  brand: string;
  name: string;
  litres: number;
  price: number;
};

export const productsUpdated = "December 2026";

export const products: Product[] = [
  { slug: "kentank-10000-litre", category: "Water storage tanks", brand: "Kentank", name: "Kentank 10,000 litre water tank", litres: 10000, price: 85000 },
  { slug: "top-tank-10000-litre", category: "Water storage tanks", brand: "Top Tank", name: "Top Tank 10,000 litre water tank", litres: 10000, price: 82000 },
];
