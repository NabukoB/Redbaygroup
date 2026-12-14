// Rough material counts by house size, for the "how many iron sheets" and "how many bags of cement" questions.
// Every figure comes from the same simple model, so the tables stay consistent. A guide for planning, not a bill of quantities.
import { profiles } from "./roofing-calc";

// Typical sizes (the house cost calculator's sizes, plus a 1 bedroom)
export const houseSizes = [
  { beds: 1, area: 50, storeys: 1 },
  { beds: 2, area: 80, storeys: 1 },
  { beds: 3, area: 120, storeys: 1 },
  { beds: 4, area: 180, storeys: 2 },
  { beds: 5, area: 250, storeys: 2 },
] as const;

// --- Roof ---
// Roof area is about 1.3 times the floor it covers: the slope of a 20 to 25 degree roof plus a 600 mm overhang.
export const ROOF_FACTOR = 1.3;
export const SHEET_M = 3; // corrugated sheets bought in 3 m lengths
const END_LAP = 0.15; // where one sheet overlaps the one below it
const WASTE = 1.05;
const corrugated = profiles.find((p) => p.id === "corrugated")!.cover; // 0.762 m
const box = profiles.find((p) => p.id === "box")!.cover; // 1.015 m

export function roofFor(area: number, storeys = 1) {
  const roof = (area / storeys) * ROOF_FACTOR;
  return {
    roof: Math.round(roof),
    sheets3m: Math.ceil((roof / (corrugated * (SHEET_M - END_LAP))) * WASTE),
    boxMetres: Math.ceil((roof / box) * WASTE),
  };
}

// --- Cement and blocks ---
// Bags of cement per cubic metre, from the blocks guide's method (dry volume 1.54 times wet, 5% waste, 1,440 kg/m³ cement, 50 kg bags)
const bagsPerM3 = (parts: number, total: number) => ((1.54 * 1.05) / total) * parts * 28.8;
const C124 = bagsPerM3(1, 7); // 1:2:4 concrete, about 6.8
const C1153 = bagsPerM3(1, 5.5); // 1:1.5:3 concrete, about 8.5
const M14 = (1.3 / 5) * 28.8; // 1:4 mortar, about 7.5
const M13 = (1.3 / 4) * 28.8; // 1:3 screed, about 9.4
const WALL_PER_M2 = 0.72; // metres of wall for every m² of floor (outside and inside walls)
const WALL_H = 2.8;
const SOLID = 0.85; // share of the wall that is not doors and windows

export function cementFor(area: number, storeys = 1) {
  const foot = area / storeys; // ground floor
  const wall = area * WALL_PER_M2; // all floors
  const groundWall = foot * WALL_PER_M2;
  const wallArea = wall * WALL_H * SOLID;
  const parts = {
    footings: groundWall * 0.6 * 0.2 * C124,
    foundationWalls: groundWall * 0.8 * 0.03 * M14,
    groundSlab: foot * 0.15 * C124,
    upperSlabs: storeys > 1 ? foot * (storeys - 1) * 0.15 * 1.2 * C1153 : 0, // slab plus about 20% for beams and columns
    walls: wallArea * 0.03 * M14,
    beams: wall * 0.2 * 0.2 * C1153,
    plaster: wallArea * 2 * 0.015 * M14,
    screed: area * 0.04 * M13,
  };
  const bags = Object.values(parts).reduce((a, b) => a + b, 0);
  return { bags: Math.round(bags / 10) * 10, blocks: Math.round((wallArea * 12.5 * 1.05) / 100) * 100, perM2: bags / area };
}

export const sizeLabel = (s: (typeof houseSizes)[number]) => `${s.beds} bedroom${s.beds > 1 ? "s" : ""}, about ${s.area} m²${s.storeys > 1 ? " on two floors" : ""}`;
