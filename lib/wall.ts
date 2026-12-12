// Perimeter wall estimate. Kept separate from the page so it can be tested.
// KSh per running metre for a 2.4 m high wall on a 0.8 m deep foundation; the exact figure depends on the specification
export const WALL_RATE_LOW = 12500;
export const WALL_RATE_HIGH = 14500;
export const MAX_METRES = 10000;

// Common Kenyan plot sizes, perimeter in metres (1 ft = 0.3048 m)
export const plots = [
  { label: "50 × 100 ft (⅛ acre)", m: 91 },
  { label: "100 × 100 ft (¼ acre)", m: 122 },
  { label: "100 × 200 ft (½ acre)", m: 183 },
  { label: "1 acre (square)", m: 255 },
] as const;

export const ksh = (n: number) => `KSh ${Math.round(n).toLocaleString("en-KE")}`;
// Reads "KSh 12,500 to KSh 14,500"
export const WALL_RATE_RANGE = `${ksh(WALL_RATE_LOW)} to ${ksh(WALL_RATE_HIGH)}`;

// What someone typed in the box -> metres used and the estimate. Blanks and nonsense count as 0.
export function wallEstimate(typed: string) {
  const metres = Math.min(Math.max(Number(typed) || 0, 0), MAX_METRES);
  return { metres, low: metres * WALL_RATE_LOW, high: metres * WALL_RATE_HIGH, tooLong: Number(typed) > MAX_METRES };
}

// Precast perimeter wall, 2.4 m high: posts in concrete footings with panels between them.
// KSh a running metre put up, transport extra (Redbay cost ÷ 0.8, December 2026)
export const PRECAST_RATE = 8600;
// One lorry carries panels and posts for about 45 m of wall; KSh a lorry within Nairobi
export const PRECAST_METRES_PER_LORRY = 45;
export const PRECAST_LORRY = 16500;

export function precastEstimate(typed: string) {
  const { metres, tooLong } = wallEstimate(typed);
  const lorries = metres > 0 ? Math.ceil(metres / PRECAST_METRES_PER_LORRY) : 0;
  return { metres, price: metres * PRECAST_RATE, lorries, transport: lorries * PRECAST_LORRY, tooLong };
}
