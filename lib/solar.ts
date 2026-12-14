// Solar sizing for homes and small institutions in Kenya. Sizes only, no prices: every package is quoted after a site check.

// Rough all-in cost of one Kenya Power unit (kWh) for a home using over 100 units a month: the DC-3 base rate
// (KSh 19.02 from July 2026) plus fuel and forex charges (about KSh 4.70 in August 2026), inflation adjustment,
// levies and 16% VAT. Bills vary month to month.
export const TARIFF = 29;
// Units (kWh) one kW of panels gives on an average Kenyan day, after heat, dust, wiring and inverter losses
export const KWH_PER_KWP = 4.5;
export const PANEL_W = 550;
export const MAX_BILL = 500_000;

export type Package = {
  kw: 1 | 3 | 5;
  name: string;
  forWhom: string;
  panels: number;
  inverter: string;
  battery: number; // kWh of lithium storage
  upTo: number; // units a day it can supply on an average day
  runs: string[];
};

export const packages: Package[] = [
  {
    kw: 1,
    name: "1 kW starter",
    forWhom: "A small home, a bedsitter or backup for lights and TV",
    panels: 2,
    inverter: "1.5 kW inverter",
    battery: 2.5,
    upTo: 4,
    runs: ["LED lights", "TV and decoder", "Wi-Fi router", "Phone and laptop charging", "A small, efficient fridge"],
  },
  {
    kw: 3,
    name: "3 kW family home",
    forWhom: "A 2 to 4 bedroom home that wants to cut its Kenya Power bill",
    panels: 6,
    inverter: "3 kW hybrid inverter",
    battery: 5,
    upTo: 12,
    runs: ["Everything in the 1 kW package", "Fridge and freezer", "Microwave and blender", "A small water pump", "Several laptops and TVs"],
  },
  {
    kw: 5,
    name: "5 kW large home",
    forWhom: "A large home, a small business or a day school",
    panels: 10,
    inverter: "5 kW hybrid inverter",
    battery: 10,
    upTo: 20,
    runs: ["Everything in the 3 kW package", "Borehole or booster pump", "Washing machine and iron", "Office computers and printers", "Several fridges"],
  },
];

// Typical daily use of common appliances, for homes without a Kenya Power bill
export type Appliance = { id: string; name: string; watts: number; hours: number; start: number };
export const appliances: Appliance[] = [
  { id: "bulb", name: "LED bulbs", watts: 10, hours: 5, start: 6 },
  { id: "tv", name: "TV with decoder", watts: 100, hours: 5, start: 1 },
  { id: "phone", name: "Phones charging", watts: 10, hours: 3, start: 3 },
  { id: "router", name: "Wi-Fi router", watts: 10, hours: 24, start: 1 },
  { id: "laptop", name: "Laptops", watts: 60, hours: 5, start: 1 },
  { id: "fridge", name: "Fridges", watts: 42, hours: 24, start: 1 }, // about 1 unit a day
  { id: "freezer", name: "Chest freezers", watts: 63, hours: 24, start: 0 }, // about 1.5 units a day
  { id: "microwave", name: "Microwave", watts: 1200, hours: 0.25, start: 0 },
  { id: "pump", name: "Water pump", watts: 750, hours: 2, start: 0 },
  { id: "iron", name: "Iron", watts: 1000, hours: 0.5, start: 0 },
  { id: "washer", name: "Washing machine", watts: 500, hours: 1, start: 0 },
];

const num = (s: string) => {
  const n = Number(String(s).replace(/,/g, ""));
  return Number.isFinite(n) && n > 0 ? n : 0;
};

// Units a day from a monthly Kenya Power bill in KSh
export const unitsFromBill = (bill: string) => {
  const b = Math.min(num(bill), MAX_BILL);
  return { bill: b, monthly: Math.round(b / TARIFF), daily: b / TARIFF / 30, tooBig: num(bill) > MAX_BILL };
};

// Units a day from appliance counts
export const unitsFromAppliances = (counts: Record<string, string>) =>
  appliances.reduce((sum, a) => sum + Math.min(Math.floor(num(counts[a.id] ?? "")), 50) * a.watts * a.hours, 0) / 1000;

// The system that covers a day's use, and the package that fits it
export function solarSize(daily: number) {
  const kw = daily / KWH_PER_KWP;
  const panels = daily > 0 ? Math.max(2, Math.ceil((kw * 1000) / PANEL_W)) : 0;
  const pkg = daily > 0 ? packages.find((p) => daily <= p.upTo) : undefined;
  return { daily: Math.round(daily * 10) / 10, kw: Math.round(kw * 10) / 10, panels, pkg, custom: daily > packages[packages.length - 1]!.upTo };
}
