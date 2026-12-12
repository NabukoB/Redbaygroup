// Guides for small and medium developers (December 2026). General advice; the worked example uses
// Redbay's published guide rates and labelled example inputs, not a quote.
import type { Insight } from "./insights";
import { tiers } from "./house-cost";
import { DEFAULT_COMMON_SHARE, rentalEstimate } from "./rental-block";
import { ksh } from "./wall";

const std = tiers.find((t) => t.id === "standard")!;
const ex = rentalEstimate({ units: "12", unitArea: "45", commonShare: String(DEFAULT_COMMON_SHARE), tier: "standard", rent: "25000", occupancy: "90" });
const hx = rentalEstimate({ units: "40", unitArea: "12", commonShare: "30", tier: "standard", rent: "0", occupancy: "100" });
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
  {
    slug: "hostel-construction-cost-and-planning-kenya",
    title: "Hostel construction cost and planning in Kenya",
    description:
      "How to plan and estimate a hostel or student housing block in Kenya: room size, shared washrooms, water and security, with a worked cost example you can change.",
    date: "2026-12-10",
    quick:
      "A hostel is many small rooms that repeat, plus shared washrooms, corridors and services. Estimate it from the built area, and plan the shared parts first, because they decide both the cost and how well it runs.",
    sections: [
      {
        heading: "Plan the room first, then repeat it",
        body: [
          "A hostel earns from rooms, so choose a room size and shape and repeat it on every floor. Single rooms, doubles and shared rooms of three or four each need different layouts, furniture space and windows. Keep the number of room types small. Repeating one layout makes the structure simpler and the building quicker.",
        ],
      },
      {
        heading: "Decide how washrooms are shared",
        body: [
          "Washrooms and showers are the costly part of a hostel. A private bathroom in every room costs more to build but lets you charge more. Shared washrooms on each floor cost less, but need more cleaning and a clear ratio of students to toilets and showers. Check what the college or the county requires, and stack the washrooms above each other so the pipes run straight.",
        ],
      },
      {
        heading: "Estimate the cost from the built area",
        body: [
          `Work out the rooms plus an allowance for corridors, stairs, washrooms and common areas. Hostels need more of the second part than rental flats, so the example below uses 30%, which is an assumption you should replace with your own plan.`,
          `Take 40 rooms of 12 m² each. With 30% added, the built area is about ${hx.builtArea.toLocaleString("en-KE")} m². At Redbay's standard guide rate of ${ksh(std.low)} to ${ksh(std.high)} per m², the building guide cost is KSh ${m(hx.totalLow)} to ${m(hx.totalHigh)} million, or about ${ksh(Math.round(hx.perUnitLow))} to ${ksh(Math.round(hx.perUnitHigh))} per room. This is a guide for planning a budget, not a quote. It leaves out land, approvals, furniture, the perimeter wall and external works.`,
        ],
      },
      {
        heading: "Water, power and waste",
        body: ["A hostel uses far more water than the same number of people living at home. Plan these early:"],
        list: [
          "Water storage sized for the number of residents, with a reliable pump and a backup",
          "Hot water, if you will offer it, and how it is heated",
          "Power: sockets, lighting, and a meter arrangement that lets you recover the cost",
          "Waste: sewer connection or a treatment system sized for the full occupancy",
          "Drainage of rainwater, so the compound does not flood",
        ],
      },
      {
        heading: "Safety and security",
        body: [
          "Plan the escape routes, stairs and fire equipment with your architect, and check the rules that apply to buildings where many people sleep. A gate, a perimeter wall, lighting and a place for a guard are cheaper to plan now than to add later.",
        ],
      },
      {
        heading: "Choose finishes that last",
        body: [
          "Hostel rooms are used hard. Tiled floors, washable paint, strong doors and simple fittings cost less to maintain than delicate finishes. Spend where students touch things most.",
        ],
      },
    ],
    related: [
      { label: "Precast houses in Kenya", href: "/insights/precast-house-construction-kenya/" },
      { label: "Hostels and student housing", href: "/developers/hostels-and-student-housing/" },
      { label: "Rental block calculator", href: "/rental-block-calculator/" },
      { label: "Planning a rental block: units and services", href: "/insights/planning-a-rental-block-units-and-services-kenya/" },
      { label: "Using a BoQ to plan funding", href: "/insights/using-a-boq-to-plan-funding-kenya/" },
    ],
  },
  {
    slug: "fixed-price-or-cost-plus-building-contract-kenya",
    title: "Fixed price or cost-plus: choosing a building contract",
    description:
      "The three common ways to pay a builder in Kenya: fixed price, measure and pay, and cost-plus. What each means, who carries the risk and when each one fits.",
    date: "2026-12-10",
    quick:
      "A fixed price puts most of the cost risk on the builder, cost-plus puts it on you, and measure-and-pay shares it. A fixed price only works if the drawings and the bill of quantities are complete.",
    sections: [
      {
        heading: "Fixed price (lump sum)",
        body: [
          "The builder agrees one price for the work shown in the drawings and the bill of quantities. You know the cost before you start. The risk of the work costing more falls mostly on the builder, which is why the price is only as good as the drawings behind it. Changes that you ask for are priced separately, so agree how in writing.",
        ],
      },
      {
        heading: "Measure and pay",
        body: [
          "The bill of quantities gives a price for each item, and you pay for what is actually built, measured on site. If the foundation turns out deeper than drawn, you pay for the extra depth at the agreed rate. The total can move, but each movement is based on a rate you agreed earlier. This suits work where the ground or the quantities are uncertain.",
        ],
      },
      {
        heading: "Cost-plus",
        body: [
          "You pay the real cost of labour and materials, plus an agreed fee or percentage. It is flexible and suits work that is hard to define, such as repairs. The risk is yours, because a builder paid a percentage has little reason to save money. If you use it, ask for receipts, agree a limit and have someone independent check the costs.",
        ],
      },
      {
        heading: "Which one to choose",
        body: ["Think about how well the work is defined and how much risk you can carry:"],
        list: [
          "Complete drawings and a priced BoQ: a fixed price is usually the clearest choice",
          "Complete drawings but uncertain ground: measure and pay for the groundwork, fixed price for the rest",
          "Repairs or work that cannot be defined yet: cost-plus, with a limit and independent checking",
        ],
      },
      {
        heading: "What every contract should say",
        body: ["Whatever you choose, write down:"],
        list: [
          "What is included, and what is not",
          "The payment stages and the amount for each, tied to finished and checked work",
          "How changes are priced and agreed before they are built",
          "The start date, the finish date and what happens if work is late",
          "A part of the payment held back until a defects period ends",
        ],
      },
    ],
    related: [
      { label: "Paying your contractor stage by stage", href: "/insights/paying-your-contractor-stage-by-stage-kenya/" },
      { label: "How to read a bill of quantities", href: "/insights/how-to-read-a-bill-of-quantities/" },
      { label: "How to check a building contractor", href: "/insights/how-to-check-a-building-contractor/" },
      { label: "Contractor checklist", href: "/contractor-checklist/" },
    ],
  },
  {
    slug: "what-to-send-a-contractor-to-price-a-development-kenya",
    title: "What to send a contractor to price your development",
    description:
      "What a contractor needs to price a rental block, hostel or other development in Kenya: drawings, site details, finishes and budget, so the price is firm.",
    date: "2026-12-10",
    quick:
      "A contractor can only give a firm price for what is defined. Send approved drawings, the plot location and access, a list of finishes, the services you want and your start date. The more you send, the less the price moves later.",
    sections: [
      {
        heading: "Drawings",
        body: [
          "Architectural and structural drawings are the base of any firm price. If you have approved drawings, send them. If you have only sketches, say so, because the contractor can then give a guide price and tell you what is missing for a firm one.",
        ],
      },
      {
        heading: "The plot",
        body: [
          "Send the location as a map pin or the town and road, the size of the plot, and how a lorry reaches it. Photos help. Tell the contractor about anything you know about the ground, such as black cotton soil, rock, a slope or a high water table, because these change the foundation cost.",
        ],
      },
      {
        heading: "What you want priced",
        body: ["Say clearly which parts you want in the price:"],
        list: [
          "Shell only, or complete with finishes",
          "External works: perimeter wall, gate, paving, drainage",
          "Services: water tank, power meters, waste treatment",
          "Fittings: cabinets, wardrobes, ceilings, tiles and sanitary ware",
        ],
      },
      {
        heading: "Finishes",
        body: [
          "A list of finishes, even a short one, stops the price from being a guess. Say what floors, walls, ceilings, doors, windows and roof you expect. If you have not chosen yet, say a basic, standard or high-end finish and ask for a price on that basis.",
        ],
      },
      {
        heading: "Budget, timing and funding",
        body: [
          "Tell the contractor your rough budget, when you want to start and finish, and whether the money is ready or depends on a loan. A contractor can plan the stages and the programme around this, and can tell you early if the budget and the design do not match.",
        ],
      },
      {
        heading: "How to send it",
        body: [
          "Send the drawings and photos on WhatsApp or email, with a short message covering the points above. Or use the project form on the developers page, which asks for exactly these details.",
        ],
      },
    ],
    related: [
      { label: "For developers", href: "/developers/" },
      { label: "Bill of quantities service", href: "/bill-of-quantities-service/" },
      { label: "Architectural and structural drawings", href: "/services/drawings/" },
      { label: "Fixed price or cost-plus", href: "/insights/fixed-price-or-cost-plus-building-contract-kenya/" },
    ],
  },
];
