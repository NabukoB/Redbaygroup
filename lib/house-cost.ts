// Redbay's own guide rates per square metre for the building (given by the director, Dec 2026).
// A guide only, not a quote. The published IQSK figures are kept for comparison.
export const MAX_AREA = 2000;

export const tiers = [
  { id: "basic", label: "Basic", low: 42_000, high: 42_000 },
  { id: "standard", label: "Standard", low: 45_000, high: 50_000 },
  { id: "luxury", label: "Luxury, high end", low: 60_000, high: 95_000 },
] as const;
export type TierId = (typeof tiers)[number]["id"];

// Institute of Quantity Surveyors of Kenya (IQSK), Nairobi and Central, as reported by Construction Kenya on 19 Oct 2025
export const iqsk = { standardBungalow: 48_750, luxuryMaisonette: 84_000 } as const;

export const sizes = [
  { label: "2 bedrooms · 80 m²", m2: 80 },
  { label: "3 bedrooms · 120 m²", m2: 120 },
  { label: "4 bedrooms · 180 m²", m2: 180 },
  { label: "5 bedrooms · 250 m²", m2: 250 },
] as const;

export function houseEstimate(typed: string, tier: TierId) {
  const area = Math.min(Math.max(Number(typed) || 0, 0), MAX_AREA);
  const t = tiers.find((x) => x.id === tier)!;
  return { area, low: t.low, high: t.high, totalLow: area * t.low, totalHigh: area * t.high, tooBig: Number(typed) > MAX_AREA };
}
