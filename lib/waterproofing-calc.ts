// Waterproofing estimate from the area to cover. Kept apart from the page so it can be tested.
// Coverage figures from the manufacturers' product data sheets, with an allowance for overlaps and waste.
import { products } from "@/lib/products";

const price = (slug: string) => products.find((p) => p.slug === slug)!.price;

// APP roll is 1 m × 10 m. Side laps 80 mm and end laps 150 mm leave about 9 m² of cover; we count 8.5 m² to allow for cuts and edges
export const ROLL_COVER_M2 = 8.5;
// Bitumen primer at about 0.3 litres per m² on a concrete slab
export const PRIMER_L_PER_M2 = 0.3;
export const PRIMER_DRUM_L = 20;
// Cementitious coating in two coats, 1.5 to 2 mm in total, about 3.5 kg per m², plus 10% waste: a 25 kg kit covers about 6.5 m²
export const KIT_COVER_M2 = 6.5;
// Gas to torch the membrane: one 13 kg cylinder lays about 10 rolls
export const ROLLS_PER_GAS = 10;
export const GAS_13KG = 3150;
// Labour to install, KSh per m²
export const INSTALL_APP = 300;
export const INSTALL_CEMENTITIOUS = 200;
export const MAX_AREA = 5000;

export const systems = [
  { id: "app35", label: "APP membrane, 3.5 mm", use: "Under screed, tiles or soil: roof slabs, foundations, balconies to be tiled" },
  { id: "app5", label: "APP membrane, 5 mm", use: "Exposed flat roofs and terraces in sun and foot traffic" },
  { id: "cementitious", label: "Cementitious coating", use: "Bathrooms, showers, water tanks, basement walls and planters" },
] as const;
export type SystemId = (typeof systems)[number]["id"];

export type Line = { item: string; qty: number; unit: string; each: number; total: number };

export function waterproofingEstimate(typed: string, system: SystemId) {
  const area = Math.min(Math.max(Number(typed) || 0, 0), MAX_AREA);
  const lines: Line[] = [];
  if (area > 0) {
    if (system === "cementitious") {
      const kits = Math.ceil(area / KIT_COVER_M2);
      lines.push({ item: "Cementitious waterproofing, 25 kg kit", qty: kits, unit: kits === 1 ? "kit" : "kits", each: price("sika-cementitious-kit"), total: kits * price("sika-cementitious-kit") });
    } else {
      const slug = system === "app35" ? "app-membrane-3-5mm" : "app-membrane-5mm";
      const rolls = Math.ceil(area / ROLL_COVER_M2);
      const drums = Math.ceil((area * PRIMER_L_PER_M2) / PRIMER_DRUM_L);
      lines.push({ item: `APP membrane, ${system === "app35" ? "3.5" : "5"} mm, 1 × 10 m roll`, qty: rolls, unit: rolls === 1 ? "roll" : "rolls", each: price(slug), total: rolls * price(slug) });
      const gas = Math.ceil(rolls / ROLLS_PER_GAS);
      lines.push({ item: "Bitumen primer, 20 litres", qty: drums, unit: drums === 1 ? "drum" : "drums", each: price("bitumen-primer-20l"), total: drums * price("bitumen-primer-20l") });
      lines.push({ item: "Torch gas, 13 kg cylinder", qty: gas, unit: gas === 1 ? "cylinder" : "cylinders", each: GAS_13KG, total: gas * GAS_13KG });
    }
  }
  const materials = lines.reduce((s, l) => s + l.total, 0);
  const rate = system === "cementitious" ? INSTALL_CEMENTITIOUS : INSTALL_APP;
  const labour = Math.round(area * rate);
  return { area, lines, materials, rate, labour, total: materials + labour, tooBig: Number(typed) > MAX_AREA };
}
