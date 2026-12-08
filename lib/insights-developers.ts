// Guides for small and medium developers (December 2026). General advice; the worked example uses
// Redbay's published guide rates and labelled example inputs, not a quote.
import type { Insight } from "./insights";
import { tiers } from "./house-cost";
import { DEFAULT_COMMON_SHARE, rentalEstimate } from "./rental-block";
import { ksh } from "./wall";

const std = tiers.find((t) => t.id === "standard")!;
const ex = rentalEstimate({ units: "12", unitArea: "45", commonShare: String(DEFAULT_COMMON_SHARE), tier: "standard", rent: "25000", occupancy: "90" });
const m = (n: number) => (Math.round(n / 10_000) / 100).toLocaleString("en-KE", { maximumFractionDigits: 2 });
const y = (n: number) => (Math.round(n * 10) / 10).toLocaleString("en-KE", { maximumFractionDigits: 1 });

export const developerInsights: Insight[] = [
  {
    slug: "rental-block-cost-and-payback-kenya",
    title: "Rental block cost and payback in Kenya",
    description:
      "How to estimate what a rental block costs to build in Kenya and how long the rent takes to repay it, with a worked example you can change for your own plot.",
    date: "2026-12-08",
    quick:
      "Build cost is the built floor area times a cost per square metre. Payback is that cost divided by a year of rent. The result is a first look, not a return, because land, loan interest, repairs and tax are left out.",
    sections: [
      {
        heading: "Start with the floor area",
        body: [
          "A rental block earns rent only on its units, but you pay to build the stairs, corridors and entrance as well. So the built area is larger than the area you can let. A simple way to estimate it is the number of units times the average unit size, plus an allowance for stairs and corridors.",
        ],
      },
      {
        heading: "Then apply a cost per square metre",
        body: [
          `Redbay's guide rates for the building are ${ksh(tiers[0].low)} per m² for a basic finish, ${ksh(std.low)} to ${ksh(std.high)} for standard, and ${ksh(tiers[2].low)} to ${ksh(tiers[2].high)} for luxury, high-end work. These are for the building only, not land, approvals or the perimeter wall. They are a guide for planning a budget, not a quote.`,
        ],
      },
      {
        heading: "A worked example (your numbers will differ)",
        body: [
          `Take 12 one-bedroom units of 45 m² each, with 15% added for stairs and corridors. That is about ${ex.builtArea.toLocaleString("en-KE")} m² built. At the standard rate of ${ksh(std.low)} to ${ksh(std.high)} per m², the guide cost is KSh ${m(ex.totalLow)} to ${m(ex.totalHigh)} million, or about ${ksh(Math.round(ex.perUnitLow))} to ${ksh(Math.round(ex.perUnitHigh))} per unit.`,
          `Now suppose you expect KSh 25,000 a month per unit and 90% of units let on average. That is about ${ksh(Math.round(ex.annualRent))} a year. The build cost divided by that rent is about ${y(ex.paybackLow)} to ${y(ex.paybackHigh)} years. The rent and the 90% are example inputs, not forecasts for any area.`,
        ],
      },
      {
        heading: "What this number leaves out",
        body: ["Payback from this method is always better than the real result, because it ignores:"],
        list: [
          "The cost of the land and the legal and approval costs",
          "Loan interest, if you borrow",
          "Management, water, security, repairs and empty months",
          "Tax on the rent",
          "The perimeter wall, gate, drainage and paving",
        ],
      },
      {
        heading: "From a guide figure to a firm price",
        body: [
          "A guide figure is enough to decide whether an idea is worth drawing. Once you have drawings, a bill of quantities lists every item with quantities and prices, with labour and materials separate. That gives a firm cost you can plan funding around. You can try your own numbers in the rental block calculator.",
        ],
      },
    ],
    related: [
      { label: "Rental block calculator", href: "/rental-block-calculator/" },
      { label: "Rental blocks and apartments", href: "/developers/rental-blocks/" },
      { label: "Cost of building a house per square metre", href: "/insights/cost-of-building-a-house-per-square-metre-kenya/" },
      { label: "Using a BoQ to plan funding", href: "/insights/using-a-boq-to-plan-funding-kenya/" },
    ],
  },
  {
    slug: "planning-a-rental-block-units-and-services-kenya",
    title: "Planning a rental block: units and services",
    description:
      "How to plan a rental block in Kenya: unit mix, repeating layouts, stairs, stacked plumbing, water, meters and parking, so it is cheap to build and easy to run.",
    date: "2026-12-08",
    quick:
      "A rental block is cheaper to build and easier to run when the units repeat, the plumbing stacks, and the stairs, water and meters are planned at the start. Decide these before the drawings are finished.",
    sections: [
      {
        heading: "Choose the unit mix first",
        body: [
          "Decide how many bedsitters, one-bedroom and two-bedroom units you want. Look at who rents in your area and what they can pay. A mix that matches local demand matters more than a clever design. Keep the number of different unit types small, because every new type needs its own layout and its own details.",
        ],
      },
      {
        heading: "Repeat the same layout on every floor",
        body: [
          "When floors repeat, the structure is simpler, the formwork can be reused and the builder works faster. Repeating also lets you stack kitchens and bathrooms above each other, so pipes run in a few straight lines instead of across the building.",
        ],
      },
      {
        heading: "Plan the stairs and corridors",
        body: [
          "Stairs and corridors take floor area that earns no rent. Plan them to be safe and wide enough for people carrying furniture, then keep them compact. Ask your architect to check that every unit has a safe way out.",
        ],
      },
      {
        heading: "Water, power and waste",
        body: ["Settle the services at the drawing stage:"],
        list: [
          "Where the water tank sits and how water reaches every floor",
          "One meter per unit for water and power, so each tenant pays for their own",
          "Where waste goes: sewer connection, septic tank or biodigester",
          "Where rainwater from the roof drains",
          "Space for rubbish storage, washing lines and parking",
        ],
      },
      {
        heading: "Security and running costs",
        body: [
          "A gate, a perimeter wall, lighting and a place for a guard are cheaper to plan now than to add later. Choose durable finishes in corridors and shared areas, because they are used by everyone and repaired most often.",
        ],
      },
      {
        heading: "Phasing",
        body: [
          "If you cannot fund the whole block at once, design for the full building and build in phases. The foundation, stairs and main services should be planned for the full block so later floors can be added without breaking what is already built.",
        ],
      },
    ],
    related: [
      { label: "Rental blocks and apartments", href: "/developers/rental-blocks/" },
      { label: "How to read a house floor plan", href: "/insights/how-to-read-a-house-floor-plan/" },
      { label: "Building your house in phases", href: "/insights/building-your-house-in-phases/" },
      { label: "Septic tank or biodigester", href: "/insights/septic-tank-or-biodigester/" },
    ],
  },
  {
    slug: "using-a-boq-to-plan-funding-kenya",
    title: "Using a BoQ to plan funding for a development",
    description:
      "How a bill of quantities helps you plan funding for a development in Kenya: costs by stage, a clear cash plan, and what to ask a lender or investor to see.",
    date: "2026-12-08",
    quick:
      "A bill of quantities shows what each part of the build costs. That lets you split the money into stages, plan when you need it, and show a lender or investor a clear figure. Ask them what documents they require.",
    sections: [
      {
        heading: "What a BoQ gives you",
        body: [
          "A bill of quantities lists every item in the building with its quantity and price. Because labour and materials are shown separately, you can see where the money goes and compare quotations on the same basis.",
        ],
      },
      {
        heading: "Turn it into a cash plan",
        body: [
          "A BoQ can be grouped by stage, such as site setup, foundation, frame, roof and finishes. Put a month next to each stage and you can see when you need money and how much. That is more useful than one total, because you rarely need all the money on day one.",
        ],
      },
      {
        heading: "Ask the lender or investor what they need",
        body: [
          "Different lenders and investors ask for different papers. Ask early what they want to see, for example drawings, approvals, a priced BoQ, a programme and the contractor's registration. Do not assume. Then prepare exactly that.",
        ],
      },
      {
        heading: "Keep a reserve",
        body: [
          "Prices and site conditions change. Keep a reserve for items that were not in the drawings, and agree in writing how changes will be priced before they are built.",
        ],
      },
      {
        heading: "Pay by finished stage",
        body: [
          "Tie each payment to a stage you have checked, and keep a small part back until the end. This protects your cash and gives the contractor a reason to finish.",
        ],
      },
    ],
    related: [
      { label: "Bill of quantities service", href: "/bill-of-quantities-service/" },
      { label: "How to read a bill of quantities", href: "/insights/how-to-read-a-bill-of-quantities/" },
      { label: "Paying your contractor stage by stage", href: "/insights/paying-your-contractor-stage-by-stage-kenya/" },
      { label: "Rental block cost and payback", href: "/insights/rental-block-cost-and-payback-kenya/" },
    ],
  },
];
