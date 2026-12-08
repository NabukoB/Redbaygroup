// Rental block planner. Build cost uses the same Redbay guide rates per m² as the house cost calculator.
// The common-areas share, rent and occupancy are the visitor's own assumptions, not Redbay figures.
import { tiers, type TierId } from "@/lib/house-cost";

export const MAX_UNITS = 200;
export const MAX_FLOORS = 12;
export const DEFAULT_COMMON_SHARE = 15; // % of unit area added for stairs, corridors and entrance, editable

export const unitTypes = [
  { label: "Bedsitter · 25 m²", m2: 25 },
  { label: "1 bedroom · 45 m²", m2: 45 },
  { label: "2 bedroom · 70 m²", m2: 70 },
  { label: "3 bedroom · 100 m²", m2: 100 },
] as const;

const num = (s: string) => Math.max(Number(s) || 0, 0);

export function rentalEstimate(i: { units: string; unitArea: string; commonShare: string; tier: TierId; rent: string; occupancy: string }) {
  const units = Math.min(Math.round(num(i.units)), MAX_UNITS);
  const unitArea = Math.min(num(i.unitArea), 500);
  const share = Math.min(num(i.commonShare), 50);
  const t = tiers.find((x) => x.id === i.tier)!;
  const builtArea = Math.round(units * unitArea * (1 + share / 100));
  const totalLow = builtArea * t.low;
  const totalHigh = builtArea * t.high;
  const perUnitLow = units ? totalLow / units : 0;
  const perUnitHigh = units ? totalHigh / units : 0;
  const occ = Math.min(num(i.occupancy), 100) / 100;
  const annualRent = units * num(i.rent) * 12 * occ;
  const paybackLow = annualRent > 0 && totalLow > 0 ? totalLow / annualRent : 0;
  const paybackHigh = annualRent > 0 && totalHigh > 0 ? totalHigh / annualRent : 0;
  return { units, unitArea, builtArea, low: t.low, high: t.high, totalLow, totalHigh, perUnitLow, perUnitHigh, annualRent, paybackLow, paybackHigh };
}
