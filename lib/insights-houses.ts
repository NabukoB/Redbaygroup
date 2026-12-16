// Guide prices by house type (December 2026). Every figure is the house's floor area times Redbay's
// published guide rates in lib/house-cost.ts, so the guides change when the rates change.
// The example sizes are the calculator's common sizes, and the design sizes come from lib/designs.ts.
import type { Insight } from "./insights";
import { tiers } from "./house-cost";
import { ksh } from "./wall";
import { phases } from "./insights-rates";

// A sample quotation: the house's guide price split by stage, using the stage shares and the labour split
// of a real Redbay bill of quantities (lib/insights-rates.ts). External works are left out, as in the guide price.
const r10k = (n: number) => Math.round(n / 10_000) * 10_000;
const k = (n: number) => ksh(r10k(n));
function sampleQuote(area: number) {
  const rate = (std.low + std.high) / 2;
  const total = area * rate;
  const stages = [
    ["Foundation, walls and roof", phases.structure],
    ["Floor slab and the pipes under it", phases.slab],
    ["External doors and windows", phases.doorsWindows],
    ["Inside the house: ceilings, plaster, wiring and plumbing, tiles, paint, doors, bathroom fittings, kitchen and wardrobes", phases.finishes],
  ] as const;
  const base = stages.reduce((a, [, l]) => a + l[0], 0);
  return {
    rate,
    total,
    lines: stages.map(([name, l]) => {
      const amount = (total * l[0]) / base;
      const lab = amount * (l[1] / l[0]);
      // Materials are the rounded amount less the rounded labour, so each line adds up exactly
      return `${name}: ${k(amount)} (labour ${k(lab)}, materials ${ksh(r10k(amount) - r10k(lab))})`;
    }),
    labour: stages.reduce((a, [, l]) => a + (total * l[1]) / base, 0),
  };
}

const [basic, std, lux] = tiers;
const m = (n: number) => (Math.round(n / 10_000) / 100).toLocaleString("en-KE", { maximumFractionDigits: 2 });
const span = (area: number, t: (typeof tiers)[number]) =>
  t.low === t.high ? `about KSh ${m(area * t.low)} million` : `about KSh ${m(area * t.low)} to ${m(area * t.high)} million`;
const stdSpan = (area: number) => span(area, std);
const per10 = `${ksh(10 * std.low)} to ${ksh(10 * std.high)}`;

type Spec = {
  slug: string;
  title: string;
  description: string;
  what: string; // "a 2 bedroom house"
  area: number;
  sizeNote: string;
  typeHeading: string;
  typeBody: string[];
  typeList?: string[];
  design?: { name: string; href: string; area: number; note: string };
  sample?: boolean; // add a sample quotation split by stage, labour and materials
  related: { label: string; href: string }[];
};

const make = (s: Spec): Insight => ({
  slug: s.slug,
  title: s.title,
  description: s.description,
  date: "2026-12-10",
  quick: `At Redbay's guide rates, ${s.what} of about ${s.area} m² costs ${stdSpan(s.area)} to build with a standard finish. That is for the building only. Land, approvals, the wall and the septic tank are extra, and your drawings decide the real figure.`,
  sections: [
    {
      heading: "Guide price at Redbay rates",
      body: [`For ${s.what} of about ${s.area} m², the building costs:`],
      list: [
        `Basic finish at ${ksh(basic.low)} per m²: ${span(s.area, basic)}`,
        `Standard finish at ${ksh(std.low)} to ${ksh(std.high)} per m²: ${stdSpan(s.area)}`,
        `Luxury, high-end finish at ${ksh(lux.low)} to ${ksh(lux.high)} per m²: ${span(s.area, lux)}`,
      ],
    },
    ...(s.sample
      ? (() => {
          const q = sampleQuote(s.area);
          return [
            {
              heading: `Sample quotation for ${s.what}`,
              body: [
                `This is how a quotation for ${s.what} of ${s.area} m² at a standard finish (${ksh(q.rate)} per m²) breaks down by stage, with labour and materials listed separately. The split follows a recent Redbay bill of quantities. It is a guide: your drawings and site decide the real figures.`,
              ],
              list: [
                ...q.lines,
                `Total for the building: ${k(q.total)} (labour ${k(q.labour)}, materials ${ksh(r10k(q.total) - r10k(q.labour))})`,
              ],
            },
          ];
        })()
      : []),
    {
      heading: "The floor area decides most of the cost",
      body: [
        s.sizeNote,
        `Every extra 10 m² adds about ${per10} at a standard finish. So measure the floor area on your plan first, then use the house cost calculator with your own figure.`,
      ],
    },
    { heading: s.typeHeading, body: s.typeBody, ...(s.typeList ? { list: s.typeList } : {}) },
    ...(s.design
      ? [
          {
            heading: "A design to start from",
            body: [
              `Our ${s.design.name} design is about ${s.design.area} m². ${s.design.note} At a standard finish that is ${stdSpan(s.design.area)} for the building.`,
            ],
          },
        ]
      : []),
    {
      heading: "What the guide price leaves out",
      body: ["These are priced separately, and together they can add a lot:"],
      list: [
        "The land, the title and legal costs",
        "Architectural and structural drawings, and county approvals",
        "The perimeter wall and gate",
        "A septic tank or biodigester, if there is no sewer",
        "Water tanks, the driveway, paving and drainage",
        "Furniture, curtains and appliances",
      ],
    },
    {
      heading: "From a guide price to a firm price",
      body: [
        "Use the guide price to check that the house fits your budget. Then get drawings, and ask for a bill of quantities: every item with its quantity and price, with labour and materials listed separately. That gives one firm figure, and you pay in stages as each one is finished and checked.",
      ],
    },
  ],
  related: s.related,
});

export const houseInsights: Insight[] = [
  make({
    slug: "cost-of-building-a-2-bedroom-house-kenya",
    title: "2 Bedroom House Cost in Kenya 2026: Sample Quotation",
    description:
      "What a 2 bedroom house costs to build in Kenya, with a sample quotation by stage, labour and materials listed separately, and what the price leaves out.",
    sample: true,
    what: "a 2 bedroom house",
    area: 80,
    sizeNote:
      "We use 80 m² as a common size for a 2 bedroom house: two bedrooms, a living room, a kitchen and one or two bathrooms. A compact plan can be smaller, and a second ensuite or a larger living room makes it bigger.",
    typeHeading: "Planning to add rooms later",
    typeBody: [
      "Many people build 2 bedrooms first and add more when money allows. If that is your plan, say so before the drawings are done. The foundation, the roof line and where the new rooms join should be planned now, so the extension does not mean breaking finished work.",
      "If you may add a floor on top one day, the foundation and columns must be designed for it from the start. That costs more now, but much less than strengthening later.",
    ],
    design: {
      name: "Two-Bedroom Pitched-Roof Bungalow",
      href: "/designs/two-bedroom-pitched-roof-bungalow/",
      area: 85,
      note: "It has a master en-suite, open living and dining, a kitchen with a store and laundry, and a covered front veranda that is not counted in that area.",
    },
    related: [
      { label: "Two-Bedroom Pitched-Roof Bungalow design", href: "/designs/two-bedroom-pitched-roof-bungalow/" },
      { label: "House cost calculator", href: "/house-cost-calculator/?area=80" },
      { label: "Building your house in phases", href: "/insights/building-your-house-in-phases/" },
      { label: "Adding a floor to an existing house", href: "/insights/adding-a-floor-to-an-existing-house-kenya/" },
      { label: "Cost of building per square metre", href: "/insights/cost-of-building-a-house-per-square-metre-kenya/" },
    ],
  }),
  make({
    slug: "cost-of-building-a-3-bedroom-bungalow-kenya",
    title: "Cost of building a 3 bedroom bungalow in Kenya",
    description:
      "What a 3 bedroom bungalow costs to build in Kenya at Redbay's guide rates, for basic, standard and luxury finishes, with a design to start from.",
    what: "a 3 bedroom bungalow",
    area: 120,
    sizeNote: `We use 120 m² as a common size for a 3 bedroom bungalow: three bedrooms, one of them ensuite, a living and dining room, a kitchen and a second bathroom. A tight plan can be closer to 100 m². If you would rather build on two floors, our Sloping-Roof Three-Bedroom Maisonette design is about 187 m², which comes to ${stdSpan(187)} for the building at a standard finish.`,
    typeHeading: "What makes a bungalow cost more or less",
    typeBody: ["A bungalow has everything on one floor, so it needs no stairs and no upper floor slab. But the foundation and the roof cover the whole house, so they are a bigger share of the cost. Watch these:"],
    typeList: [
      "The roof: a simple hipped or gable roof costs less than one with many corners and valleys",
      "The shape: a compact rectangle uses less wall and foundation than an L or U shape",
      "The ground: black cotton soil or a slope needs a deeper or stronger foundation",
      "The finish: tiles, windows, doors and the kitchen move the price more than the structure",
    ],
    design: {
      name: "Three-Bedroom Hipped-Roof Bungalow",
      href: "/designs/three-bedroom-hipped-roof-bungalow/",
      area: 116,
      note: "It has a master en-suite, two more bedrooms sharing a bathroom, and a sitting room open to the dining area and kitchen. Its front and back porches are not counted in that area.",
    },
    related: [
      { label: "House cost calculator", href: "/house-cost-calculator/?area=120" },
      { label: "Three-Bedroom Hipped-Roof Bungalow design", href: "/designs/three-bedroom-hipped-roof-bungalow/" },
      { label: "Three-Bedroom Flat-Roof Bungalow design", href: "/designs/three-bedroom-flat-roof-bungalow/" },
      { label: "Sloping-Roof Three-Bedroom Maisonette design", href: "/designs/sloping-roof-three-bedroom-maisonette/" },
      { label: "Maisonette or bungalow?", href: "/insights/maisonette-or-bungalow/" },
      { label: "Building on black cotton soil", href: "/insights/building-on-black-cotton-soil/" },
    ],
  }),
  make({
    slug: "cost-of-building-a-4-bedroom-maisonette-kenya",
    title: "Cost of building a 4 bedroom maisonette in Kenya",
    description:
      "What a 4 bedroom maisonette costs to build in Kenya at Redbay's guide rates, for basic, standard and luxury finishes, with a design to start from.",
    what: "a 4 bedroom maisonette",
    area: 180,
    sizeNote:
      "We use 180 m² as a common size for a 4 bedroom maisonette over two floors. Ensuite bathrooms for every bedroom, a guest room downstairs or a garage inside the house can take it past 200 m².",
    typeHeading: "What a second floor adds",
    typeBody: ["A maisonette sits on a smaller footprint than a bungalow of the same size, so it suits narrower plots and leaves more garden. In exchange it needs:"],
    typeList: [
      "A reinforced concrete floor slab between the two floors, designed by a structural engineer",
      "Stairs, which take floor space on both levels",
      "Stronger columns and a foundation sized for two floors",
      "Scaffolding and more lifting while it is built",
    ],
    design: {
      name: "Modern Four-Bedroom Maisonette",
      href: "/designs/four-bedroom-maisonette/",
      area: 210,
      note: "It has four bedrooms upstairs, and a guest room and a double garage downstairs, which is why it is larger than the common size above.",
    },
    related: [
      { label: "House cost calculator", href: "/house-cost-calculator/?area=180" },
      { label: "Modern Four-Bedroom Maisonette design", href: "/designs/four-bedroom-maisonette/" },
      { label: "Maisonette or bungalow?", href: "/insights/maisonette-or-bungalow/" },
      { label: "Cost of building per square metre", href: "/insights/cost-of-building-a-house-per-square-metre-kenya/" },
    ],
  }),
  make({
    slug: "cost-of-building-a-5-bedroom-house-kenya",
    title: "Cost of building a 5 bedroom house in Kenya",
    description:
      "What a 5 bedroom house costs to build in Kenya at Redbay's guide rates, for basic, standard and luxury finishes, and what makes a large house cost more.",
    what: "a 5 bedroom house",
    area: 250,
    sizeNote:
      "We use 250 m² as a common size for a 5 bedroom house, usually a maisonette, with most bedrooms ensuite. A family room, a study or a staff quarter inside the house adds to it.",
    typeHeading: "Where a large house spends its money",
    typeBody: ["In a big house the finishes and the services usually move the price more than the walls do:"],
    typeList: [
      "Bathrooms: each ensuite adds tiles, fittings, plumbing and drainage",
      "The kitchen and built-in wardrobes",
      "Windows and doors, especially large glass openings",
      "Staff quarters or a separate guest wing, which are often priced as a second building",
      "Solar, water storage and backup power for a larger household",
    ],
    design: {
      name: "Hillside Villa",
      href: "/designs/hillside-villa/",
      area: 350,
      note: "It has five bedrooms over three floors on a sloping plot, with a garage built into the slope and balconies on every floor.",
    },
    related: [
      { label: "House cost calculator", href: "/house-cost-calculator/?area=250" },
      { label: "Hillside Villa design (5 bedrooms)", href: "/designs/hillside-villa/" },
      { label: "Home designs", href: "/designs/" },
      { label: "Ensuite Maisonette with Roof Terrace design", href: "/designs/ensuite-maisonette-roof-terrace/" },
      { label: "Cost of building per square metre", href: "/insights/cost-of-building-a-house-per-square-metre-kenya/" },
      { label: "Cost of building a 6 bedroom house or mansion", href: "/insights/cost-of-building-a-6-bedroom-house-kenya/" },
    ],
  }),
  make({
    slug: "cost-of-building-a-6-bedroom-house-kenya",
    title: "Cost of Building a 6 Bedroom House or Mansion in Kenya",
    description:
      "What a 6 bedroom house or mansion costs to build in Kenya at Redbay's guide rates, from standard to luxury finish, and what makes a big house cost more.",
    what: "a 6 bedroom house",
    area: 320,
    sizeNote:
      "We use 320 m² as a common size for a 6 bedroom house, usually a maisonette with every bedroom ensuite. What people call a mansion is often 400 m² or more, with a cinema or gym room, a guest wing and wide terraces. Measure the floor area on your plan and use your own figure.",
    typeHeading: "What makes a mansion cost more",
    typeBody: [
      "Above about 300 m², most owners choose a luxury finish, and the finish moves the price far more than the number of rooms. The cost climbs with:",
    ],
    typeList: [
      "Double-height living rooms and wide glass, which need steel or deeper beams",
      "A concrete flat roof or roof terrace instead of a sheet roof",
      "Imported fittings, natural stone, timber floors and feature lighting",
      "A lift, a swimming pool, gate automation and a full security system",
      "A staff quarter or guest wing, which is priced as a separate building",
      "Bigger solar, water storage and backup power for a large household",
    ],
    related: [
      { label: "House cost calculator", href: "/house-cost-calculator/?area=320" },
      { label: "Hillside Villa design", href: "/designs/hillside-villa/" },
      { label: "Mediterranean Villa design", href: "/designs/mediterranean-villa/" },
      { label: "Cost of building a 5 bedroom house", href: "/insights/cost-of-building-a-5-bedroom-house-kenya/" },
      { label: "Cost of building per square metre", href: "/insights/cost-of-building-a-house-per-square-metre-kenya/" },
    ],
  }),
];
