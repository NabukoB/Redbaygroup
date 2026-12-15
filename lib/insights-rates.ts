// Guides built on a real Redbay bill of quantities: a 4-bedroom stone bungalow in western Kenya, December 2026
// (client not named). Each entry is [amount, labour] in KSh, copied from the BoQ lines, and every figure in the
// guides is worked out from these, so shares and per-m² rates cannot drift from the source.
// Rates are for that site (stone walls, a 300-400 m carry from the road) and exclude the 5% contingency.
import type { Insight } from "./insights";
import { tiers } from "./house-cost";
import { ksh } from "./wall";

type Line = readonly [amount: number, labour: number];
const sum = (ls: readonly Line[]): Line => [ls.reduce((a, l) => a + l[0], 0), ls.reduce((a, l) => a + l[1], 0)];
const pct = (l: Line) => Math.round((l[1] / l[0]) * 100);
const r = (n: number, to = 10) => Math.round(n / to) * to;
const m = (n: number) => (Math.round(n / 100_000) / 10).toLocaleString("en-KE");

// The BoQ
const floor = 274; // m², ground floor slab
const roofArea = 366.1; // m², roof sheets
const wallRun = 198; // m, walls on the foundation (DPC length)
export const phases = {
  structure: [5_406_231, 1_914_359],
  doorsWindows: [1_016_780, 240_347],
  slab: [1_443_996, 502_645],
  external: [2_318_660, 836_423],
  finishes: [6_054_738, 1_733_822],
} as const satisfies Record<string, Line>;
const all = sum(Object.values(phases));
const item = {
  clearing: [75_000, 75_000],
  excavation: [74_830, 74_830],
  stoneWalling: [1_602_992, 561_047],
  ringBeamConcrete: [135_000, 33_750],
  slabConcrete: [575_400, 143_850],
  hardcore: [295_920, 103_572],
  roofSheets: [457_625, 68_644],
  rafters: [226_800, 45_360],
  windows: [180_000, 45_000],
  plaster: [640_780, 288_351],
  screed: [153_440, 61_376],
  floorTiles: [617_450, 154_363],
  wallTiles: [262_500, 78_750],
  paint: [292_928, 117_171],
} as const satisfies Record<string, Line>;
// Foundation: excavation, backfill, cart away, anti-termite, blinding, strip footing, stone foundation wall, hoop iron, DPC
const foundation = 74_830 + 21_630 + 33_240 + 22_572 + 27_324 + 285_600 + 500_940 + 22_572 + 31_680;
// Ground slab per m²: anti-termite, 300 mm hardcore, blinding, DPM, 150 mm concrete, BRC mesh (with laps)
const slabPerM2 = 190 + 3_600 * 0.3 + 230 + 95 + 14_000 * 0.15 + (132_616 / floor);
// Roof: timber, truss plates, sheets, capping, flashings, fascia, soffit, gutters, downpipes, accessories
const roofTimber = 226_800 + 210_000 + 47_040 + 72_500 + 88_450 + 43_500 + 100_000;
const roofEdges = 48_750 + 22_750 + 52_000 + 48_450 + 31_200 + 24_000 + 15_000;
const roofSheets = 457_625;
const roofPerM2 = (roofTimber + roofSheets + roofEdges) / roofArea;
// For the roofing calculator page: complete roof per m², rounded to KSh 50
export const roofRatePerM2 = Math.round(roofPerM2 / 50) * 50;
// Ceiling: brandering, celotex board, beading, per m² of ceiling
const ceilingPerM2 = (132_750 + 207_090 + 39_000) / 265.5;

const source =
  "These figures come from a recent Redbay bill of quantities for a 4 bedroom stone bungalow in western Kenya (December 2026). Rates change with the area, the access to the site and the materials, so treat them as a guide, not a quote.";
const share = (l: Line) => Math.round((l[0] / all[0]) * 100);
const [basic, std] = tiers;
const ex = 120; // the 3 bedroom example used across the site

const labour: Insight = {
  slug: "labour-cost-to-build-a-house-kenya",
  title: "Labour cost of building a house in Kenya",
  description:
    "How much of a house's cost is labour in Kenya, stage by stage and item by item, from a real Redbay bill of quantities, with a worked example.",
  date: "2026-12-10",
  quick: `In a recent Redbay bill of quantities, labour was about ${pct(all)}% of the building works and materials about ${100 - pct(all)}%. Digging is almost all labour, plaster and paint are close to half, and roof sheets and tiles are mostly materials.`,
  sections: [
    { heading: "Where the figures come from", body: [source, "Labour here includes the fundis, the foreman and site supervision, and carrying materials to the site. Materials include delivery and an allowance for waste."] },
    {
      heading: "Labour share by stage",
      body: ["The share of labour changes from stage to stage:"],
      list: [
        `Structure up to the roof: about ${pct(phases.structure)}% labour`,
        `Floor slab and the pipes under it: about ${pct(phases.slab)}%`,
        `External works (drains, septic or biodigester, paving): about ${pct(phases.external)}%`,
        `Inside the house (ceilings, plaster, wiring and plumbing, tiles, paint, doors, fittings, kitchen and wardrobes): about ${pct(phases.finishes)}%`,
        `External doors and windows: about ${pct(phases.doorsWindows)}%`,
      ],
    },
    {
      heading: "Labour share by item",
      body: ["Some items are nearly all labour, others nearly all materials:"],
      list: [
        `Clearing and digging: ${pct(item.excavation)}% labour`,
        `Plaster: about ${pct(item.plaster)}%`,
        `Painting and floor screed: about ${pct(item.paint)}%`,
        `Stone walling: about ${pct(item.stoneWalling)}%`,
        `Concrete in the floor slab, floor tiles and windows: about ${pct(item.slabConcrete)}%`,
        `Rafters: about ${pct(item.rafters)}%, and roof sheets about ${pct(item.roofSheets)}%`,
      ],
    },
    {
      heading: "A worked example",
      body: [
        `A ${ex} m² house at Redbay's standard guide rate of ${ksh(std.low)} to ${ksh(std.high)} per m² costs about KSh ${m(ex * std.low)} to ${m(ex * std.high)} million to build. At about ${pct(all)}% labour, that is roughly KSh ${m(ex * std.low * pct(all) / 100)} to ${m(ex * std.high * pct(all) / 100)} million for labour and the rest for materials. Your own share depends on the design and finishes: a house with many tiles and fittings has a lower labour share, and one on a hard-to-reach plot has a higher one.`,
      ],
    },
    {
      heading: "Labour-only or supply and fix?",
      body: [
        "Some owners buy materials themselves and pay a contractor for labour only. It can save the contractor's margin on materials, but you then carry the risk of wrong quantities, late deliveries, theft and waste, and a delay in materials stops the fundis. With supply and fix, the contractor buys and is responsible for both.",
        "Either way, ask for a quote that shows labour and materials separately for every item. You can then compare quotes fairly and see where the money goes.",
      ],
    },
  ],
  related: [
    { label: "How to read a bill of quantities", href: "/insights/how-to-read-a-bill-of-quantities/" },
    { label: "Cost of building per square metre", href: "/insights/cost-of-building-a-house-per-square-metre-kenya/" },
    { label: "Paying your contractor stage by stage", href: "/insights/paying-your-contractor-stage-by-stage-kenya/" },
    { label: "Fixed price or cost-plus", href: "/insights/fixed-price-or-cost-plus-building-contract-kenya/" },
  ],
};

const finishShare = share(sum([phases.doorsWindows, phases.slab, phases.finishes]));
const finishing: Insight = {
  slug: "cost-of-finishing-a-house-kenya",
  title: "Cost of finishing a house in Kenya",
  description:
    "What it costs to finish a house in Kenya once the roof is on: floors, ceilings, plaster, tiles, paint, doors and windows, with real Redbay rates per m².",
  date: "2026-12-10",
  quick: `Finishing costs more than most people expect. In a recent Redbay bill of quantities, the floor slab, doors and windows and the internal finishes together were about ${finishShare}% of the building works, more than the walls and roof.`,
  sections: [
    { heading: "Where the figures come from", body: [source] },
    {
      heading: "How much of the cost comes after the roof",
      body: [`Of the building works in that bill of quantities, before external works:`],
      list: [
        `Structure up to the roof: about ${share(phases.structure)}%`,
        `External doors and windows: about ${share(phases.doorsWindows)}%`,
        `Floor slab and the pipes under it: about ${share(phases.slab)}%`,
        `Inside the house (finishes, wiring, plumbing, fittings, kitchen and wardrobes): about ${share(phases.finishes)}%`,
        `External works such as drains, biodigester and paving: about ${share(phases.external)}%`,
      ],
    },
    {
      heading: "Rates for the main finishes",
      body: ["Supply and fix, per m² of the finished surface:"],
      list: [
        `Cement and sand plaster to walls: ${ksh(r(item.plaster[0] / 915.4))}`,
        `Floor screed 25 mm: ${ksh(r(item.screed[0] / floor))}`,
        `Ceramic floor tiles on adhesive: ${ksh(r(item.floorTiles[0] / 233))}`,
        `Ceramic wall tiles in bathrooms and kitchen: ${ksh(r(item.wallTiles[0] / 105))}`,
        `Celotex ceiling on timber brandering: about ${ksh(r(ceilingPerM2))}`,
        `Emulsion paint, three coats on plastered walls: ${ksh(r(item.paint[0] / 915.4))}`,
        `Powder-coated steel windows with burglar bars: ${ksh(r(item.windows[0] / 14.4))}`,
      ],
    },
    {
      heading: "A worked example",
      body: [
        `For a ${ex} m² house at the standard guide rate (KSh ${m(ex * std.low)} to ${m(ex * std.high)} million), finishing at about ${finishShare}% would be roughly KSh ${m(ex * std.low * finishShare / 100)} to ${m(ex * std.high * finishShare / 100)} million. Gypsum ceilings, porcelain tiles, fitted kitchens and wardrobes push it higher.`,
      ],
    },
    {
      heading: "Finishing a house someone else started",
      body: [
        "If the walls and roof were built by another contractor, check the structure before you spend on finishes: cracks, the ring beam, the roof timbers and any leaks. Fixing a defect after tiling and painting costs far more. A site audit gives you a written list of what to fix first.",
        "Then finish in order: services first fix (pipes and wiring in the walls), plaster, ceilings, screed, tiles, doors and joinery, and painting last.",
      ],
    },
  ],
  related: [
    { label: "Choosing floor finishes for a house", href: "/insights/choosing-floor-finishes-for-a-house-kenya/" },
    { label: "Gypsum ceiling cost", href: "/insights/gypsum-ceiling-cost-kenya/" },
    { label: "Building your house in phases", href: "/insights/building-your-house-in-phases/" },
    { label: "Building inspection", href: "/building-inspection/" },
  ],
};

const foundationSlab: Insight = {
  slug: "foundation-and-floor-slab-cost-kenya",
  title: "Foundation and floor slab cost in Kenya",
  description:
    "What a strip foundation and a ground floor slab cost in Kenya per metre and per m², from a real Redbay bill of quantities, and what makes them cost more.",
  date: "2026-12-10",
  quick: `In a recent Redbay bill of quantities, the strip foundation came to about ${ksh(r(foundation / wallRun, 50))} per metre of wall, and the ground floor slab to about ${ksh(r(slabPerM2, 50))} per m². Poor ground, rock or a slope can raise both.`,
  sections: [
    { heading: "Where the figures come from", body: [source] },
    {
      heading: "Strip foundation, per metre of wall",
      body: [`About ${ksh(r(foundation / wallRun, 50))} per metre of wall, for a trench 600 mm wide and 900 mm deep. That covers:`],
      list: [
        "Digging, backfilling and carting away the extra soil",
        "Anti-termite treatment and murram blinding at the trench bottom",
        "A 600 x 200 mm concrete strip footing",
        "A stone foundation wall about 1.1 m high, with hoop iron",
        "The damp proof course under the walls",
      ],
    },
    {
      heading: "Ground floor slab, per m²",
      body: [`About ${ksh(r(slabPerM2, 50))} per m² of floor, made up of:`],
      list: [
        "Anti-termite treatment: KSh 190",
        `300 mm hand-packed hardcore: about ${ksh(r(3_600 * 0.3))}`,
        "Murram blinding: KSh 230",
        "Polythene damp proof membrane: KSh 95",
        `150 mm concrete slab, power-floated: about ${ksh(r(14_000 * 0.15))}`,
        `BRC mesh with laps: about ${ksh(r(132_616 / floor))}`,
      ],
    },
    {
      heading: "What makes it cost more",
      body: ["The ground decides most of it:"],
      list: [
        "Black cotton soil, which often needs deeper digging, a raft or more fill",
        "Rock, priced as extra digging (KSh 2,800 per m³ in this bill of quantities)",
        "A slope, which needs stepped foundations or retaining walls",
        "Raising the floor level with imported murram",
        "A two-storey house, which needs a wider, stronger foundation designed by an engineer",
      ],
    },
    {
      heading: "A worked example",
      body: [
        `A ${ex} m² bungalow might have about 80 m of walls on foundations. That gives roughly ${ksh(r(80 * foundation / wallRun, 1000))} for the foundation and ${ksh(r(ex * slabPerM2, 1000))} for the slab, before the pipes under the floor. Your drawings give the real wall length and foundation size.`,
      ],
    },
  ],
  related: [
    { label: "Building on black cotton soil", href: "/insights/building-on-black-cotton-soil/" },
    { label: "Sloping plots, retaining walls and drainage", href: "/insights/sloping-plot-retaining-walls-and-drainage-kenya/" },
    { label: "How many blocks and bags of cement for a house", href: "/insights/how-many-blocks-and-bags-of-cement-for-a-house/" },
    { label: "Cement, sand and ballast: what to check", href: "/insights/cement-sand-and-ballast-what-to-check/" },
  ],
};

const roofing: Insight = {
  slug: "roofing-cost-per-square-metre-kenya",
  title: "Roofing cost per square metre in Kenya",
  description:
    "What a timber-truss roof with pre-painted iron sheets costs per m² in Kenya, from a real Redbay bill of quantities, split into structure, sheets and edges.",
  date: "2026-12-10",
  quick: `In a recent Redbay bill of quantities, a complete roof of treated timber with gauge 28 pre-painted sheets, gutters and fascia came to about ${ksh(r(roofPerM2, 50))} per m² of roof. The roof is larger than the floor, so measure the roof, not the house.`,
  sections: [
    { heading: "Where the figures come from", body: [source] },
    {
      heading: "What the price per m² includes",
      body: [`About ${ksh(r(roofPerM2, 50))} per m² of roof area, supply and fix:`],
      list: [
        `Roof structure (treated rafters, tie beams, struts, purlins, wall plate and truss plates): about ${ksh(r(roofTimber / roofArea, 50))}`,
        `Gauge 28 pre-painted versatile sheets with screws: ${ksh(r(roofSheets / roofArea, 50))}`,
        `Ridge and hip capping, flashings, fascia, soffit, gutters and downpipes: about ${ksh(r(roofEdges / roofArea, 50))}`,
      ],
    },
    {
      heading: "Roof area is not floor area",
      body: [
        `Eaves overhangs and the slope make the roof bigger than the floor. In this house the roof was about ${roofArea.toFixed(0)} m² over a ${floor} m² floor, about ${(roofArea / floor).toFixed(2)} times as much. A steeper roof or wider eaves add more. The roofing sheets calculator works out the sheets from your roof's real size.`,
      ],
    },
    {
      heading: "What changes the price",
      list: [
        "Sheet gauge and finish: thicker or stone-coated sheets and roof tiles cost more than gauge 28",
        "Roof shape: hips and valleys need more cutting, capping and flashing than a simple gable",
        "Steel trusses instead of timber",
        "Ceilings and insulation, which are priced separately",
        "Access: carrying long sheets and timber to a hard-to-reach site",
      ],
      body: ["Prices move with these:"],
    },
  ],
  related: [
    { label: "Roofing sheets calculator", href: "/roofing-sheets-calculator/" },
    { label: "Iron sheet types: gauges and profiles", href: "/insights/types-of-iron-sheets-kenya/" },
    { label: "Timber or steel roof trusses", href: "/insights/timber-or-steel-roof-trusses-kenya/" },
    { label: "Roofing mistakes to avoid", href: "/insights/roofing-mistakes-kenya/" },
  ],
};

const dsqSmall = 20;
const dsqLarge = 35;
const dsq: Insight = {
  slug: "dsq-cost-kenya",
  title: "Cost of building a DSQ in Kenya",
  description:
    "What a DSQ (servant quarter) costs to build in Kenya at Redbay's guide rates, for one and two rooms, and how to plan it with the main house.",
  date: "2026-12-10",
  quick: `A DSQ of one room and a bathroom, about ${dsqSmall} m², costs about ${ksh(r(dsqSmall * basic.low, 10_000))} to build at Redbay's basic guide rate, and a two-room DSQ of about ${dsqLarge} m² about ${ksh(r(dsqLarge * basic.low, 10_000))}. A standard finish costs more.`,
  sections: [
    {
      heading: "Guide price by size",
      body: [`Using Redbay's guide rates of ${ksh(basic.low)} per m² (basic) and ${ksh(std.low)} to ${ksh(std.high)} per m² (standard):`],
      list: [
        `One room with a bathroom, about ${dsqSmall} m²: basic about ${ksh(r(dsqSmall * basic.low, 10_000))}, standard about ${ksh(r(dsqSmall * std.low, 10_000))} to ${ksh(r(dsqSmall * std.high, 10_000))}`,
        `Two rooms, a small kitchen and a bathroom, about ${dsqLarge} m²: basic about ${ksh(r(dsqLarge * basic.low, 10_000))}, standard about ${ksh(r(dsqLarge * std.low, 10_000))} to ${ksh(r(dsqLarge * std.high, 10_000))}`,
      ],
    },
    {
      heading: "Attached or separate",
      body: [
        "A DSQ joined to the main house or the garage shares a wall and services, so it usually costs less per m². A separate block needs its own foundation, roof and connections, but gives more privacy and can be built later.",
      ],
    },
    {
      heading: "Plan it with the main house",
      body: ["Even if you build it later, show it on the drawings from the start:"],
      list: [
        "It can be approved together with the house, instead of applying again later",
        "Drainage and the septic tank or biodigester can be sized for it",
        "Water and power can have their own meter or sub-meter",
        "Its position can respect the boundary distances in the approved plan",
      ],
    },
    {
      heading: "A DSQ you can rent out",
      body: [
        "Some owners build the DSQ as a small rental unit. If that is the plan, give it its own entrance, a kitchenette and a separate meter, and price it with a standard finish.",
      ],
    },
  ],
  related: [
    { label: "House cost calculator", href: "/house-cost-calculator/?area=35" },
    { label: "Septic tank cost", href: "/insights/septic-tank-cost-kenya/" },
    { label: "Building approvals in Kenya", href: "/insights/building-approvals-kenya/" },
    { label: "Building your house in phases", href: "/insights/building-your-house-in-phases/" },
  ],
};

const renovation: Insight = {
  slug: "home-renovation-cost-kenya",
  title: "Renovating a house in Kenya: what to check and cost",
  description:
    "How to plan a house renovation in Kenya: what to check first, the order of works, and Redbay rates for plaster, tiles, ceilings and paint.",
  date: "2026-12-10",
  quick: "Check the structure, roof, water and wiring before you spend on new finishes. Then price the work item by item, because a renovation is many small jobs, and removing the old finish is part of the cost.",
  sections: [
    {
      heading: "Check before you change anything",
      body: ["New tiles and paint will not last on a building with hidden problems. Check:"],
      list: [
        "Cracks in walls, beams and the floor",
        "Roof leaks, rotten timbers and rusted sheets",
        "Damp at the bottom of walls and around bathrooms",
        "Old wiring and the distribution board",
        "Water pressure, leaking pipes and blocked drains",
      ],
    },
    {
      heading: "Do the work in the right order",
      body: [
        "Fix the roof and any leaks first. Then pipes and wiring inside the walls, then plaster repairs, ceilings, floors and tiles, then doors and fittings, and paint last. Working out of order means breaking new work to reach old problems.",
      ],
    },
    {
      heading: "Rates for common renovation items",
      body: [
        "Supply and fix, per m², from a recent Redbay bill of quantities (December 2026). Removing old tiles, plaster or ceilings and carting the rubble away is extra.",
      ],
      list: [
        `Emulsion paint, three coats on plastered walls: ${ksh(r(item.paint[0] / 915.4))}`,
        `New plaster to walls: ${ksh(r(item.plaster[0] / 915.4))}`,
        `Floor screed 25 mm: ${ksh(r(item.screed[0] / floor))}`,
        `Ceramic floor tiles on adhesive: ${ksh(r(item.floorTiles[0] / 233))}`,
        `Ceramic wall tiles: ${ksh(r(item.wallTiles[0] / 105))}`,
        `Celotex ceiling on timber brandering: about ${ksh(r(ceilingPerM2))}`,
      ],
    },
    {
      heading: "Living in the house during the work",
      body: [
        "If you stay in the house, work room by room, keep one bathroom working at all times, and agree daily start and finish times. It takes longer, so allow for it in the programme.",
      ],
    },
  ],
  related: [
    { label: "Cracks in walls: when to worry", href: "/insights/cracks-in-walls-when-to-worry/" },
    { label: "Damp and waterproofing", href: "/insights/damp-and-waterproofing/" },
    { label: "Choosing floor finishes", href: "/insights/choosing-floor-finishes-for-a-house-kenya/" },
    { label: "Office renovation guide", href: "/insights/office-renovation-guide/" },
  ],
};

export const rateInsights: Insight[] = [labour, finishing, foundationSlab, roofing, dsq, renovation];
