import { PRECAST_RATE, WALL_RATE_HIGH, WALL_RATE_LOW, WALL_RATE_RANGE, ksh } from "./wall";
import { products } from "./products";
import { houseSizes, roofFor } from "./house-quantities";

// Roofing sheet prices from the shop, so the guide always matches it
const sheetPrice = (slug: string) => products.find((p) => p.slug === slug)!.price;
const SHEET_FROM = Math.min(...products.filter((p) => p.category === "Roofing sheets").map((p) => p.price));
// A 50 × 100 ft plot has about 91 m of boundary
const PLOT_M = 91;
const millions = (n: number) => `KSh ${(n / 1e6).toFixed(2).replace(/0$/, "")}m`;

// More homeowner guides (November 2026). Facts on rules are kept general and were checked against
// NCA, EBK and Ministry of Education sources; no prices or local statistics without a source.
import type { Insight } from "./insights";

export const moreInsights: Insight[] = [
  {
    slug: "perimeter-wall-cost-kenya",
    title: "Perimeter Wall Cost Kenya 2026: 50 by 100 Plot Prices",
    description:
      `${WALL_RATE_RANGE} a running metre for a 2.4 m wall on a 0.8 m foundation. A 50 × 100 ft plot comes to about KSh 1.1m to 1.3m. What changes the price.`,
    date: "2026-11-04",
    quick:
      `A stone perimeter wall costs ${WALL_RATE_RANGE} a running metre in Kenya. A 50 by 100 ft plot has about ${PLOT_M} m of boundary, so the wall comes to about ${millions(PLOT_M * WALL_RATE_LOW)} to ${millions(PLOT_M * WALL_RATE_HIGH)} before the gate. A precast wall starts at ${ksh(PRECAST_RATE)} a metre, plus transport.`,
    sections: [
      {
        heading: "Cost of a perimeter wall for a 50 by 100 plot",
        body: [
          `A 50 by 100 ft plot measures about 15 m by 30 m, so the boundary is about ${PLOT_M} m long. These are Redbay's prices for a wall 2.4 m high on a 0.8 m foundation, before the gate:`,
        ],
        list: [
          `Stone wall at ${ksh(WALL_RATE_LOW)} a metre: about ${ksh(PLOT_M * WALL_RATE_LOW)}`,
          `Stone wall at ${ksh(WALL_RATE_HIGH)} a metre: about ${ksh(PLOT_M * WALL_RATE_HIGH)}`,
          `Precast wall at ${ksh(PRECAST_RATE)} a metre: about ${ksh(PLOT_M * PRECAST_RATE)}, plus transport`,
          "Leave out the gate opening, usually 4 to 5 m, and the wall gets a little cheaper",
        ],
      },
      {
        heading: "Walls are priced per running metre",
        body: [
          "A perimeter wall is usually priced by its length along the boundary, called the running metre. Measure your boundary, multiply by the rate, and add the gate and any extras.",
          `Redbay builds perimeter walls at ${WALL_RATE_RANGE} per running metre, depending on the specification. That rate is for a wall 2.4 metres high on a foundation 0.8 metres deep. For example, a 100-metre boundary would come to about KSh 1.25 to 1.45 million before the gate. We confirm the exact rate after seeing the site.`,
        ],
      },
      {
        heading: "What a solid wall includes",
        body: ["A wall that lasts is more than blocks on the ground. A proper quote should cover:"],
        list: [
          "Setting out the boundary line with profile boards and string lines",
          "Trench excavation and a concrete strip footing",
          "Stone foundation courses up to ground level",
          "Reinforced concrete columns at regular spacing",
          "Block or stone walling between the columns",
          "A ring beam or coping on top to tie the wall and shed rain",
        ],
      },
      {
        heading: "What changes the price",
        body: ["Two walls of the same length can cost different amounts. The main reasons are:"],
        list: [
          "Height: taller walls need deeper foundations and stronger columns",
          "Soil: black cotton soil or a sloping plot needs more foundation work",
          "Walling material: machine-cut stone or concrete blocks",
          "Finish: left fair-faced, plastered and painted, or clad in stone",
          "Extras: electric fence, razor wire, lighting and the gate",
          "Access: how far materials must travel to reach the site",
        ],
      },
      {
        heading: "What the extras cost",
        body: ["Redbay's guide prices for December 2026. No VAT is added."],
        list: [
          "Electric fence on top of the wall: KSh 1,050 to 1,150 per metre, or KSh 1,250 to 1,450 with razor wire",
          "Galvanised razor wire: KSh 525 to 720 per metre",
          "Mild steel grill or railing, 0.9 to 1.2 m high: KSh 4,800 to 8,000 per metre",
          "Single pedestrian steel gate, manual: KSh 20,000 to 35,000",
          "Double vehicle gate: KSh 45,000 to 80,000 swing, or KSh 70,000 to 120,000 manual sliding",
        ],
      },
      {
        heading: "Where people cut corners",
        body: [
          "Cheap walls usually save money underground: shallow trenches, no footing, too few columns or thin steel. These walls lean, crack or fall within a few years, often after heavy rain. Ask every builder exactly what sits below ground before you compare prices.",
        ],
      },
      {
        heading: "How to get an accurate price",
        body: [
          "Send us the length of your boundary, the height you want, the site location and a few photos of the plot. If you have a survey map, include it. We measure on site and give you one fixed price per running metre, with what is included written down. For a quick figure first, use our perimeter wall calculator.",
        ],
      },
      {
        heading: "Confirm your boundary before you build",
        body: [
          "A wall is hard to move once it stands, so be sure of the line first. Check that the boundary beacons are in place and match your title documents. If they are missing, have a licensed surveyor re-establish them. It also helps to tell your neighbours before work starts, so there are no arguments halfway through. Ask your county office whether a wall of your height needs approval or has any rules about how close it can be to the road.",
        ],
      },
      {
        heading: "Slopes, drainage and gates",
        body: [
          "On a sloping plot, rain runs along the wall and can undermine the footing. A good builder plans where water will go and leaves proper openings so the wall is not holding back a stream. Think about the gate early: its position decides where the columns go and where the footing steps, and it is cheaper to plan than to change.",
        ],
      },
      {
        heading: "Build the wall first, or build it last?",
        body: [
          "Many owners build the wall first. It secures the plot, gives a safe place to store materials and keeps the work area private. If you are not ready to build the permanent wall, a temporary barricade with a site house and CCTV does the same job for the building period. We set these up together under our site setup service.",
        ],
      },
      {
        heading: "Questions to ask any wall quotation",
        body: ["Put these to every builder and compare the answers:"],
        list: [
          "How deep is the foundation, and is there a concrete footing?",
          "What is the spacing and size of the columns, and what steel goes in them?",
          "Which block or stone is used, and is there a ring beam on top?",
          "Does the price include plaster, paint and the gate?",
          "Who buys and delivers the materials?",
        ],
      },
    ],
    related: [
      { label: "Precast houses and perimeter walls", href: "/insights/precast-house-construction-kenya/" },
      { label: "Perimeter wall calculator: get an instant estimate", href: "/perimeter-wall-calculator/" },
      { label: "Finished perimeter wall and gate, Nanyuki", href: "/projects/nanyuki-perimeter-wall/" },
      { label: "Perimeter wall in Karen", href: "/projects/karen-perimeter-wall/" },
      { label: "Perimeter wall in Kikuyu", href: "/projects/kikuyu-perimeter-wall/" },
      { label: "Perimeter walls: what to know before you build", href: "/insights/perimeter-walls-what-to-know/" },
      { label: "How many blocks for a 50 × 100 plot wall?", href: "/insights/blocks-for-perimeter-wall-50-by-100-plot/" },
      { label: "Cabro paving cost in Kenya", href: "/insights/cabro-paving-cost-kenya/" },
      { label: "Perimeter wall mistakes in Kenya", href: "/insights/perimeter-wall-mistakes-kenya/" },
    ],
  },
  {
    slug: "blocks-for-perimeter-wall-50-by-100-plot",
    title: "How many blocks for a 50 × 100 plot perimeter wall?",
    description:
      "How many blocks a 50 × 100 ft (1/8 acre) plot perimeter wall needs at different heights, how to work it out for your own plot, and what the count leaves out.",
    date: "2026-12-03",
    quick:
      "A 50 × 100 ft plot has a boundary of about 91 metres. A 2.4 m high wall in standard 400 × 200 mm blocks needs roughly 2,900 blocks, including 5% for breakage, before you deduct the gates.",
    sections: [
      {
        heading: "The boundary of a 50 × 100 ft plot",
        body: [
          "A 50 × 100 ft plot, usually called an eighth of an acre, measures about 15.24 by 30.48 metres. Walk all four sides and the boundary comes to about 91 metres: 2 × (15.24 + 30.48) = 91.44.",
          "Your own plot may not be a perfect rectangle, so measure the real boundary on site. If a neighbour already has a wall on one side, you may only need to build the other sides.",
        ],
      },
      {
        heading: "How the block count is worked out",
        body: [
          "Multiply the length of the wall by its height above ground to get the face area in square metres. A standard 400 × 200 mm block covers 0.08 square metres of wall, so you need about 12.5 blocks for every square metre. Add about 5% for breakage and cutting. The thickness of the block does not change the count, because it is the face that matters.",
          "For a 2.4 m wall around 91.44 metres: 91.44 × 2.4 = 219.5 square metres. Multiply by 12.5 to get about 2,743 blocks, and add 5% for about 2,880.",
        ],
      },
      {
        heading: "Blocks for the whole boundary at common heights",
        body: ["These figures cover all 91.44 metres, including 5% for waste, and round to the nearest ten:"],
        list: [
          "1.8 m high: about 2,160 blocks",
          "2.1 m high: about 2,520 blocks",
          "2.4 m high: about 2,880 blocks",
          "3.0 m high: about 3,600 blocks",
        ],
      },
      {
        heading: "Take off the gates",
        body: [
          "Gates and pedestrian doors are openings, not wall. For example, 4 metres of gate openings in a 2.4 m wall is 9.6 square metres, which is about 125 blocks you do not need. Take it off once you know your gate sizes.",
        ],
      },
      {
        heading: "What the block count leaves out",
        body: ["The number above is blocks for the wall face only. A full wall also needs:"],
        list: [
          "Foundation: the trench, footing and the stone or concrete below ground, as the design requires",
          "Reinforced concrete columns and a ring beam, with the sizes and spacing set by the drawings or your engineer",
          "Cement and sand for mortar, plus plaster and paint if the wall is finished",
          "The gate itself, and any steel or railings on top",
        ],
      },
      {
        heading: "What the wall costs",
        body: [
          `Blocks are only part of the price. Redbay builds perimeter walls at ${WALL_RATE_RANGE} per running metre, depending on the specification, for a wall 2.4 metres high on a foundation 0.8 metres deep. For a 91 metre boundary that comes to about ${ksh(91 * WALL_RATE_LOW)} to ${ksh(91 * WALL_RATE_HIGH)} before the gate. We confirm the rate after seeing the site.`,
        ],
      },
      {
        heading: "Work it out for your own plot",
        body: [
          "Our perimeter wall calculator gives a price from your boundary length, and the building materials calculator gives block and cement quantities. If you want a quotation with labour and materials listed separately, send us your plot size on WhatsApp.",
        ],
      },
    ],
    related: [
      { label: "Perimeter wall calculator: get an instant estimate", href: "/perimeter-wall-calculator/" },
      { label: "Perimeter wall cost in Kenya: what you pay per metre", href: "/insights/perimeter-wall-cost-kenya/" },
      { label: "Perimeter walls: what to know before you build", href: "/insights/perimeter-walls-what-to-know/" },
      { label: "How many blocks and bags of cement for a house?", href: "/insights/how-many-blocks-and-bags-of-cement-for-a-house/" },
      { label: "Building materials calculator", href: "/building-materials-calculator/" },
    ],
  },
  {
    slug: "perimeter-wall-mistakes-kenya",
    title: "Perimeter wall mistakes in Kenya to avoid",
    description:
      "The perimeter wall mistakes that lead to cracks, leaning and collapse in Kenya: boundary, foundation, columns, drainage and gates, and how to avoid each.",
    date: "2026-12-03",
    quick:
      "Most perimeter walls fail from a few causes: a weak foundation, too few columns, no drainage and a wall built on the wrong line. Each is cheap to prevent before building and costly to fix afterwards.",
    sections: [
      {
        heading: "Building before the boundary is confirmed",
        body: [
          "A wall built a little over the line can mean a dispute with a neighbour and a wall to demolish. Before digging, have the beacons found or re-established by a licensed surveyor, and agree the line with the neighbours.",
        ],
      },
      {
        heading: "A weak or missing foundation",
        body: [
          "Most failed boundary walls fail at the bottom. A wall that stands on the topsoil, or on a thin footing, cracks and leans as the ground moves. A proper wall sits in a trench on a concrete footing, with the foundation courses and a damp-proof layer before the walling starts. Ask the builder how deep the trench is and what goes in it.",
        ],
      },
      {
        heading: "Ignoring the soil",
        body: [
          "Black cotton soil swells in the rains and shrinks when dry, and it will crack a wall built as if the ground were firm. If your plot has dark, sticky soil that cracks open in the dry season, the foundation needs to be designed for it. Our guide on building on black cotton soil explains the options.",
        ],
      },
      {
        heading: "Too few columns, or columns that are too light",
        body: [
          "Long walls need reinforced concrete columns at regular intervals, and the wall needs a beam along the top, to stay straight. A wall built with only a few columns can lean or crack between them. The taller the wall, the stronger the foundation and columns must be, so a very tall wall should be checked by an engineer. Ask for the column size, the spacing and the steel in writing.",
        ],
      },
      {
        heading: "No plan for water",
        body: [
          "A wall can act like a dam on a sloping plot, and standing water pushes on it and undermines the base. Leave weep holes or gaps so water can pass, finish the top with a coping to shed rain, and plan where the water along the wall will go.",
        ],
      },
      {
        heading: "Deciding the gate last",
        body: [
          "A heavy gate pulls on its columns every time it opens. If the gate is chosen after the wall is built, the columns may be too light to carry it. Decide the gate type and size first, so the gate columns can be built stronger, and check that the gate swings into the plot and not onto the road.",
        ],
      },
      {
        heading: "Choosing on the lowest price per metre",
        body: [
          "Two quotes per metre can describe very different walls. One may have a deeper foundation, closer columns and plaster, and the other may leave them out. Compare the same list for every builder: foundation depth, column size and spacing, the type of block or stone, plaster and paint, and the gate. Our guide on what a quotation should include shows what to ask.",
        ],
      },
      {
        heading: "Paying everything before the work is seen",
        body: [
          "Agree stages, such as the foundation, the walling, the plaster and the gate, and pay each after you have seen it. The foundation is covered once the walling starts, so inspect the trench before it is closed.",
        ],
      },
    ],
    related: [
      { label: "Perimeter walls: what to know before you build", href: "/insights/perimeter-walls-what-to-know/" },
      { label: "Perimeter wall cost in Kenya: what you pay per metre", href: "/insights/perimeter-wall-cost-kenya/" },
      { label: "Building on black cotton soil", href: "/insights/building-on-black-cotton-soil/" },
      { label: "Does your building quotation include everything?", href: "/insights/does-your-quotation-include-everything/" },
      { label: "Perimeter wall calculator: get an instant estimate", href: "/perimeter-wall-calculator/" },
      { label: "Site supervision mistakes homeowners make", href: "/insights/site-supervision-mistakes-homeowners-make/" },
    ],
  },
  {
    slug: "roofing-mistakes-kenya",
    title: "Roofing mistakes in Kenya that cause leaks",
    description:
      "Roofing mistakes in Kenya that cause leaks and early repairs: thin sheets, weak fixing, low pitch, poor joints and untreated timber, and how to avoid them.",
    date: "2026-12-03",
    quick:
      "Most roof leaks come from a few avoidable mistakes: thin sheets, too few fixings, a pitch that is too low for the profile, poor joints and untreated timber. Ask about each one before the roof goes on.",
    sections: [
      {
        heading: "Choosing the roof after the walls are up",
        body: [
          "The roof covering decides how heavy the roof is, and the weight decides how strong the trusses and walls must be. Choose the covering before the structure is designed. Our guide on roofing options compares the common choices.",
        ],
      },
      {
        heading: "Buying thin sheets to save money",
        body: [
          "Thin sheets dent, flap in the wind and wear out sooner. The gauge number runs backwards, so a higher number means a thinner sheet. Ask for the gauge and the thickness in millimetres in writing, check the maker's marking on the sheets when they arrive, and be careful with a price far below the rest of the market.",
        ],
      },
      {
        heading: "Too few fixings, or the wrong ones",
        body: [
          "A roof that is lightly fixed can lift in strong wind and leak around the holes. Ask what fasteners are used, how many per sheet, and whether each has a sealing washer. A good roofer fixes through the right part of the profile, as the sheet maker advises.",
        ],
      },
      {
        heading: "A pitch that is too low for the profile",
        body: [
          "Each sheet profile has a minimum slope below which water can back up under the laps in heavy rain. A very low pitch also leaves leaves and dust on the sheets. Ask the maker or your engineer for the minimum pitch of the profile you choose, and design the roof to it.",
        ],
      },
      {
        heading: "Poor laps and no flashing",
        body: [
          "Most roof leaks are not through the middle of a sheet. They come from the joints: the overlap between sheets, the ridge, the valleys, and where the roof meets a wall. These need proper overlaps and flashings. Check them after the first heavy rain, while the roofer is still on the job.",
        ],
      },
      {
        heading: "Untreated timber and weak trusses",
        body: [
          "If the roof uses timber, it should be treated against termites and rot, and the trusses should be made to the structural drawing, not guessed on site. A sagging truss pulls the sheets out of line and opens the joints. Steel trusses should be painted against rust, including at the cuts and welds.",
        ],
      },
      {
        heading: "No ceiling or insulation",
        body: [
          "Iron sheets are noisy in heavy rain and hot in the sun. A ceiling and insulation under the sheets deal with both. It is far cheaper to plan them with the roof than to add them to an occupied house.",
        ],
      },
      {
        heading: "Forgetting gutters and rainwater",
        body: [
          "Water running off the roof should be led away from the walls and foundation. Plan the gutters, downpipes and fascia boards at the start, and consider a tank to store the rainwater.",
        ],
      },
    ],
    related: [
      { label: "Roofing in Kenya: iron sheets, tiles or flat roof?", href: "/insights/roofing-options-kenya/" },
      { label: "Types of iron sheets in Kenya", href: "/insights/types-of-iron-sheets-kenya/" },
      { label: "Roofing sheets calculator", href: "/roofing-sheets-calculator/" },
      { label: "Flat roof leaking: causes and fixes", href: "/insights/flat-roof-leaking-causes-and-fixes/" },
      { label: "Rainwater harvesting for homes", href: "/insights/rainwater-harvesting-for-homes/" },
      { label: "Timber or steel roof trusses: how to choose", href: "/insights/timber-or-steel-roof-trusses-kenya/" }, { label: "Site supervision mistakes homeowners make", href: "/insights/site-supervision-mistakes-homeowners-make/" },
    ],
  },
  {
    slug: "building-approvals-kenya",
    title: "Building approvals in Kenya: what you need",
    description:
      "County plan approval, NCA project registration, NEMA and the occupation certificate, explained in plain English for Kenyan homeowners.",
    date: "2026-11-03",
    sections: [
      {
        heading: "Why approvals matter",
        body: [
          "Building without approval can lead to a stop order, a fine or, in the worst case, demolition. Approved drawings also protect you: they show the building was designed by qualified people and checked by the county.",
          "Approvals take time, so start them early, while you are still finalising the design and budget.",
        ],
      },
      {
        heading: "Start with the land documents",
        body: ["Before the county will look at your drawings, you will usually need:"],
        list: [
          "The title deed or lease for the plot",
          "A survey map showing the plot and its beacons",
          "A land rates clearance certificate from the county",
          "Land rent clearance if the land is leasehold",
        ],
      },
      {
        heading: "County building plan approval",
        body: [
          "A registered architect prepares the architectural drawings, and a registered structural engineer prepares the structural drawings and calculations. The application goes to the county's planning department, and most counties now take it online.",
          "The county checks things like plot coverage, building height, setbacks from the boundary, parking and access. If something does not comply, you get a query and the architect revises the drawings. Engineers now also register their projects on the Engineers Board of Kenya's online portal before the drawings go to the county.",
        ],
      },
      {
        heading: "NEMA, for bigger projects",
        body: [
          "Projects that may affect the environment need an Environmental Impact Assessment licence from NEMA. This usually applies to larger developments such as apartments, schools and commercial buildings, and to sensitive sites. A NEMA-registered expert prepares the assessment. Ask your architect early whether your project needs one, because it can add weeks to the timeline.",
        ],
      },
      {
        heading: "Register the project with the NCA",
        body: [
          "Before work starts, the project should be registered with the National Construction Authority. The developer registers through the NCA portal using the approved drawings, other approvals, a bill of quantities summary and the contract with the builder. Registration itself is free, but projects above KSh 5 million attract a construction levy of 0.5% of the contract value.",
          "The NCA also checks that your contractor is registered and holds a current practising licence in the right category for the size of the job.",
        ],
      },
      {
        heading: "Inspections and the occupation certificate",
        body: [
          "County inspectors may visit at key stages: foundations, slabs, roofing and completion. Keep the approved drawings on site so they can be checked.",
          "When the building is complete, apply for an occupation certificate. You need it to occupy or let the building legally, and it is often needed for permanent water and power connections.",
        ],
      },
      {
        heading: "How a contractor helps",
        body: [
          "A good contractor will not start without approvals in place and will build to the approved drawings. If the design changes during the build, the drawings should be revised and approved again, not changed on site.",
        ],
      },
    ],
    related: [{ label: "How to check a building contractor", href: "/insights/how-to-check-a-building-contractor/" }, { label: "How to read a house floor plan", href: "/insights/how-to-read-a-house-floor-plan/" }, { label: "Adding a floor to an existing house", href: "/insights/adding-a-floor-to-an-existing-house-kenya/" }],
  },
  {
    slug: "roofing-options-kenya",
    title: "Roofing in Kenya: iron sheets, tiles or flat roof?",
    description:
      "Iron sheets, stone-coated tiles, clay and concrete tiles, and flat concrete roofs compared on weight, noise, upkeep and how long they last.",
    date: "2026-11-03",
    quick:
      "Iron sheets are the lightest and cheapest roof, but noisier and hotter. Stone-coated tiles are quieter and still light. Clay and concrete tiles and flat concrete roofs are heavy and need a stronger structure. Choose before the structure is designed.",
    sections: [
      {
        heading: "Choose the roof with the structure",
        body: [
          "The roof covering decides how heavy the roof is, and the weight decides how strong the trusses, walls and ring beam must be. Choose the covering before the structural design is finished, not after the walls are up.",
        ],
      },
      {
        heading: "Iron sheets (mabati)",
        body: [
          "Iron sheets are light, quick to fix and the most affordable option. They come in corrugated, box and tile profiles, and in different thicknesses (gauges). Thicker sheets dent less and last longer.",
          "Their main drawbacks are noise in heavy rain and heat under the roof. Good insulation and a ceiling deal with both.",
        ],
      },
      {
        heading: "Stone-coated steel tiles",
        body: [
          "These are steel tiles with a stone-chip finish. They look like traditional tiles but weigh far less, so the roof structure can stay light. The stone coating also makes them quieter in rain than plain sheets.",
          "They need careful fixing at hips, valleys and ridges, so the quality of the roofer matters as much as the tiles.",
        ],
      },
      {
        heading: "Clay and concrete tiles",
        body: [
          "Clay and concrete tiles are durable and quiet, and they keep the house cooler. They are also heavy, so the roof structure and walls must be designed for the load. Broken tiles are easy to replace one at a time.",
        ],
      },
      {
        heading: "Flat concrete roofs",
        body: [
          "A flat roof gives a modern look and can become a usable terrace. It needs proper waterproofing and a slight fall so rain drains away. Our flat roofs guide covers this in more detail.",
        ],
      },
      {
        heading: "What each roof costs per square metre",
        body: [
          "These are Redbay's guide rates for December 2026, per square metre of roof, fixed. No VAT is added. They do not include trusses unless stated.",
        ],
        list: [
          "Iron sheets, gauge 30: about KSh 1,240 unpainted, and KSh 1,440 to 1,550 pre-painted or box profile",
          "Iron sheets, gauge 28: about KSh 1,480 unpainted, and KSh 1,550 to 2,090 pre-painted or box profile",
          "Stone-coated steel tiles: KSh 2,550 to 3,040",
          "Concrete tiles, with battens: KSh 2,660 to 2,860",
          "Clay tiles, with battens: KSh 2,470 to 2,700",
          "Flat concrete roof: a 150 mm reinforced slab at KSh 7,000 to 12,000, plus 4 mm torch-on waterproofing at KSh 1,200 to 2,635. Together about KSh 8,200 to 14,600.",
          "Trusses: treated timber KSh 1,800 to 2,500, and steel KSh 2,800 to 3,500",
        ],
      },
      {
        heading: "Questions to ask before you choose",
        body: [],
        list: [
          "How heavy is it, and is the structure designed for that weight?",
          "Timber or steel trusses, and is the timber treated against termites?",
          "How noisy will it be in heavy rain, and what insulation is planned?",
          "Are gutters, downpipes and fascia boards included in the quote?",
          "If you are near the coast, is the covering rated for salt air?",
        ],
      },
    ],
    related: [
      { label: "Two-storey home with a stone-coated tile roof, Kamulu", href: "/projects/kamulu-roofing-shell/" },
      { label: "Bungalow with a grey stone-coated tile roof, Tala", href: "/projects/tala-bungalow-shell/" },
      { label: "Flat roofs: are they practical?", href: "/insights/flat-roofs-practical-questions/" },
      { label: "Types of iron sheets in Kenya", href: "/insights/types-of-iron-sheets-kenya/" },
      { label: "Roofing sheets calculator", href: "/roofing-sheets-calculator/" },
      { label: "Timber or steel roof trusses: how to choose", href: "/insights/timber-or-steel-roof-trusses-kenya/" },
    ],
  },
  {
    slug: "types-of-iron-sheets-kenya",
    title: `Iron Sheet Types and Prices Kenya 2026: From ${ksh(SHEET_FROM)}`,
    description:
      `Gauge 30 sheets from ${ksh(SHEET_FROM)} a metre, tile profiles in gauge 28 about ${ksh(sheetPrice("europe-tile-g28"))}. Corrugated, box or tile-look, what gauge means and how to spot thin sheets.`,
    date: "2026-11-25",
    quick:
      "Iron sheets in Kenya come in a few profiles (corrugated, box and tile-look) and different gauges, which describe how thick the metal is. Check the gauge, the coating and the maker's marking before you buy.",
    sections: [
      {
        heading: "Three things set one iron sheet apart from another",
        body: [
          "When someone says iron sheets, or mabati, they could mean many products. Three things tell them apart: the profile (the shape), the gauge (the thickness) and the coating (what protects the steel). Ask for all three in every quote, so that you compare like with like.",
        ],
      },
      {
        heading: "The three profiles",
        body: [
          "Corrugated sheets have the familiar wavy shape. One widely sold corrugated sheet from Mabati Rolling Mills has 11 ribs, 76.2 mm apart, and its manufacturer lists it for roofing and walling in homes.",
          "Box profile sheets have flat-topped ribs with flat sections between them. One example, Maxcover, is 25 mm high and its maker positions it for homes and light commercial buildings, especially on tight budgets.",
          "Tile profile sheets are pressed to look like clay tiles, and are usually pre-painted. One tile-profile sheet from the same maker can be used on roofs pitched from 15 degrees, with battens no more than 600 mm apart. Check the minimum pitch for the sheet you choose before the roof structure is built.",
        ],
        list: [
          "Corrugated: the traditional look, and common for homes and walls",
          "Box profile: flat-topped ribs, and a clean modern line",
          "Tile profile: looks like roof tiles, at a lower weight and cost than real tiles",
        ],
      },
      {
        heading: "Which profile for which job",
        body: [
          "Use this as a first filter, then confirm the details with the maker's data sheet for the sheet you pick:",
        ],
        list: [
          "House roof on a budget, plain look: corrugated. The most common choice, and also used for walling.",
          "Modern, clean roof lines: box profile. Flat-topped ribs give straight shadow lines.",
          "A roof that should look like clay tiles, but lighter: tile profile. Usually pre-painted, and it needs a minimum roof pitch, so decide this before the roof structure is built.",
          "Low-pitch or flat-looking roof: ask the maker for the minimum pitch of the sheet before you order, because it differs between profiles.",
          "Long spans between supports: choose a thicker gauge, and ask your engineer or builder to specify it.",
          "Comparing quotes: ask each supplier for profile, gauge in millimetres and coating, so you compare like with like.",
        ],
      },
      {
        heading: "What gauge means",
        body: [
          "Gauge is the thickness of the steel. The gauge number runs backwards: a higher number means a thinner sheet. So 28 gauge is thicker than 30 gauge.",
          "The exact thickness depends on the maker. Mabati Rolling Mills lists 30 gauge as 0.25 mm and 28 gauge as 0.32 mm on one box profile sheet, and offers a tile profile sheet in 0.32, 0.40, 0.50 and 0.60 mm. Ask the supplier for the thickness in millimetres, not only the gauge number.",
          "Thicker sheets dent less, resist wind better and can span further between supports. They also cost more and weigh more, which the roof structure must carry. For long spans, ask your engineer or builder to specify the gauge.",
        ],
      },
      {
        heading: "Coatings: galvanised or aluminium-zinc",
        body: [
          "Steel rusts, so roofing steel carries a metal coating. Two kinds are sold in Kenya. Galvanised sheets are coated with zinc. Aluminium-zinc sheets are coated with an alloy of aluminium and zinc, for example 55% aluminium and 43% zinc on one corrugated sheet.",
          "Each kind has its own Kenyan standard from the Kenya Bureau of Standards (KEBS): KS EAS 11:2019 for galvanised sheets, and KS EAS 410:2021 for aluminium-zinc sheets. A heavier coating protects longer, which is why the weight of the coating matters as much as the thickness of the steel.",
        ],
      },
      {
        heading: "Plain, painted and textured finishes",
        body: [
          "Sheets come plain or pre-painted at the factory. Factory paint is baked on, which is more durable than paint applied later. Finishes range from smooth to textured, and some makers also offer gloss. Colours such as maroon, tile red, brick red, dark green and charcoal are common.",
          "A painted sheet costs more than a plain one. It also reflects more heat when the colour is light, and it looks finished without a coat of paint on site.",
        ],
      },
      {
        heading: "Cover width and lengths: how many sheets you need",
        body: [
          "A sheet is wider than the roof area it covers, because neighbouring sheets overlap. Suppliers quote the effective cover width, which is the width each sheet actually covers. One corrugated sheet is 865 mm wide but covers 762 mm, and one box profile sheet covers 1,015 mm.",
          "Work out the number of sheets from the effective cover, not the full width. Order each length to suit the roof, so sheets run from ridge to eaves without a join where possible. Long sheets are harder to carry and fix, and one tile-profile maker recommends 6 m as the longest length for its thinnest sheet.",
        ],
        list: [
          "Measure the roof run from ridge to eaves, and add the overhang",
          "Divide the roof width by the effective cover width to count sheets",
          "Order the right lengths, so you do not cut and waste sheets on site",
          "Add ridge caps and flashings, which are sold separately",
        ],
      },
      {
        heading: "Iron sheet prices at Redbay",
        body: [
          "Roofing sheets are sold by the running metre, cut to the length of your roof. These are Redbay's prices, delivered, with no VAT added:",
        ],
        list: [
          `Corrugated, glossy, gauge 30: ${ksh(sheetPrice("corrugated-glossy-g30"))} a metre`,
          `Box profile, glossy, gauge 30: ${ksh(sheetPrice("box-profile-glossy-g30"))} a metre`,
          `Box profile, matte: ${ksh(sheetPrice("box-profile-matte-g30"))} a metre in gauge 30, ${ksh(sheetPrice("box-profile-matte-g28"))} in gauge 28`,
          `Tile profiles (Europe, Jenga, Classic Brit): ${ksh(sheetPrice("europe-tile-g30"))} a metre in gauge 30, ${ksh(sheetPrice("europe-tile-g28"))} in gauge 28`,
        ],
      },
      {
        heading: "How many iron sheets for a house",
        body: [
          `For a bungalow with a simple two-slope roof, counting 3 m corrugated sheets with 5% spare:`,
        ],
        list: houseSizes
          .filter((h) => h.beds <= 4)
          .map((h) => `${h.beds} bedroom${h.beds > 1 ? "s" : ""} (about ${h.area} m²): about ${roofFor(h.area).sheets3m} sheets, or about ${roofFor(h.area).boxMetres} m of box profile`),
      },
      {
        heading: "How to check sheets before you buy",
        body: [
          "In 2022 KEBS found roofing sheets on the market with a thinner coating than the standard requires, with widths below the standard, and without proper labels. You can protect yourself with a few checks.",
        ],
        list: [
          "Look for the factory name, profile, gauge and date of manufacture stamped on the sheet. Missing details are a warning sign.",
          "Look for the KEBS Diamond Mark or Standardization Mark on the product.",
          "Check the mark by sending the code under the S-Mark by SMS to 20023, in the form SM#code. If the details do not match, report the product to KEBS on 1545.",
          "Ask for the thickness in millimetres and the coating type in writing.",
          "Be careful with prices far below the rest of the market. Thin steel and a light coating are how sheets are made cheaper.",
        ],
      },
      {
        heading: "Which one should you choose?",
        body: [
          "For most homes, a corrugated or box profile sheet in a sensible gauge is the practical choice, because makers position them for homes and light commercial buildings. Tile profile sheets suit owners who want the look of tiles at a lower weight. Stone-coated tiles are a separate and heavier-duty option, covered in our roofing guide.",
          "Prices change often and depend on the gauge, the profile and the finish, so we do not list them here. Ask for a dated written quote from at least two suppliers, with the profile, gauge and coating on each line.",
        ],
      },
    ],
    related: [
      { label: "Roofing in Kenya: iron sheets, tiles or flat roof?", href: "/insights/roofing-options-kenya/" },
      { label: "Roofing sheets calculator", href: "/roofing-sheets-calculator/" },
      { label: "How to check a building contractor", href: "/insights/how-to-check-a-building-contractor/" },
      { label: "Does your building quotation include everything?", href: "/insights/does-your-quotation-include-everything/" },
      { label: "Timber or steel roof trusses: how to choose", href: "/insights/timber-or-steel-roof-trusses-kenya/" },
      { label: "Roofing cost per square metre", href: "/insights/roofing-cost-per-square-metre-kenya/" },
    ],
  },
  {
    slug: "building-at-the-coast",
    title: "Building at the Kenyan coast: materials that last",
    description:
      "Salt air, humidity, termites and heat: how to choose materials and details for a home in Diani, Ukunda, Kilifi or Mombasa that will last.",
    date: "2026-11-03",
    sections: [
      {
        heading: "The coast is hard on buildings",
        body: [
          "Salt in the air, high humidity, strong sun and termites all work against a building at the coast. Materials that last for decades inland can rust, rot or stain within a few years near the sea. Planning for this from the start costs far less than repairs later.",
        ],
      },
      {
        heading: "Steel and metalwork",
        body: [
          "Salt air makes ordinary steel rust quickly. For railings, balustrades and fixings, use marine-grade stainless steel or properly galvanised and painted steel. Check the grade, not just the shine: cheaper stainless steel can still stain near the sea.",
          "Inside concrete, the reinforcement needs enough concrete cover and a good mix so salt cannot reach it.",
        ],
      },
      {
        heading: "Clean sand and good concrete",
        body: [
          "Sand used for concrete and plaster must be clean. Unwashed sea sand carries salt that attacks reinforcement and causes damp patches on walls. Ask where the sand comes from.",
        ],
      },
      {
        heading: "Coral stone",
        body: [
          "Coral stone is a traditional coastal material. It keeps houses cool and gives a warm finish when used as cladding. It is porous, so it should be sealed and kept away from standing water at the base of walls.",
        ],
      },
      {
        heading: "Timber and termites",
        body: [
          "Termites are common at the coast. Use treated hardwood for pergolas, trusses and doors, and treat cut ends on site. Treating the soil under the foundations before the slab is cast is also worth doing.",
        ],
      },
      {
        heading: "Design for heat and air",
        body: ["The best coastal homes stay cool without relying only on air conditioning:"],
        list: [
          "Cross ventilation through the main rooms",
          "Deep overhangs, balconies and pergolas that shade walls and windows",
          "Pale roof and wall finishes that reflect heat",
          "Breathable paints that let damp walls dry out",
          "Aluminium windows and doors, which do not rot or swell",
        ],
      },
    ],
    related: [
      { label: "Five-bedroom coastal maisonette, Diani", href: "/projects/diani-maisonette/" },
      { label: "Makuti-thatched gazebo, Diani", href: "/projects/diani-gazebo/" },
      { label: "Home interiors, Ukunda", href: "/projects/ukunda-interiors/" },
    ],
  },
  {
    slug: "machine-cut-stone-vs-blocks",
    title: "Machine-cut stone or blocks: which walling?",
    description:
      "Machine-cut stone vs concrete blocks in Kenya: strength, finish, speed and what drives the cost. A plain comparison to help you choose before you build.",
    date: "2026-11-03",
    quick:
      "Machine-cut stone goes up fast with square faces and can be left exposed. Blocks are the common plastered choice. Which is cheaper depends on how far the quarry is, so compare delivered prices for your site.",
    sections: [
      {
        heading: "The walls set the budget",
        body: [
          "Walling is one of the biggest items in a house budget. The material you choose affects how fast the walls go up, how much mortar and plaster you need, and how the house looks if you leave the walls unplastered.",
        ],
      },
      {
        heading: "Machine-cut stone",
        body: [
          "Machine-cut stone comes from quarries in standard sizes with clean, square faces. Walls go up straight and fast, use less mortar, and can be left exposed for a natural stone look.",
          "Quality varies between quarries. Check that the stones are hard, evenly sized and not crumbling at the edges. Transport is a big part of the cost, so the distance from the quarry matters.",
        ],
      },
      {
        heading: "Hand-dressed stone",
        body: [
          "Hand-dressed stone is shaped on site by masons. It suits foundations and rustic finishes, but sizes are less even, so walls take longer and use more mortar.",
        ],
      },
      {
        heading: "Concrete blocks",
        body: [
          "Concrete blocks are made from cement, sand and ballast. Well-made blocks are strong and uniform, and they are common on upper floors because they are consistent. Poorly made blocks with too little cement are weak, so buy from a reliable supplier or make them on site under supervision.",
        ],
      },
      {
        heading: "What walling costs per square metre",
        body: [
          "These are Redbay's guide rates for December 2026, per square metre of finished wall. No VAT is added. The all-in figure varies with where the site is, because transport from the quarry or yard is a large part of it.",
        ],
        list: [
          "Machine-cut stone, 200 mm: materials KSh 1,600 to 1,800 and labour KSh 600 to 800. All-in about KSh 2,380 near Juja and Ndarugu, KSh 2,605 in Ruiru and KSh 2,980 in Njiru.",
          "Concrete block, 150 mm (6 inch): materials KSh 1,600 to 1,800 and labour KSh 550 to 700. All-in about KSh 2,260 for hollow blocks and KSh 2,420 for solid blocks.",
          "Concrete block, 200 mm: all-in about KSh 2,515 to 2,530. 250 mm block: KSh 2,690 to 3,245.",
        ],
      },
      {
        heading: "Plaster changes the comparison",
        body: [
          "Concrete blocks need plaster on both faces. Machine-cut stone can be pointed and left exposed on the outside, and plastered only inside. Two-coat plaster of 12 to 15 mm costs about KSh 350 to 450 for materials and KSh 150 to 250 for labour per square metre, or roughly KSh 640 to 690 all-in. Add it to the block price when you compare, and add it only once for stone.",
          "Machine-cut stone pieces cost about KSh 25 each (6 × 9 inch) or KSh 30 (9 × 9 inch) at the quarry in the Ndarugo and Juja area. Delivered within Nairobi they cost about KSh 42 to 46 and KSh 60 to 70.",
        ],
      },
      {
        heading: "How to decide",
        body: [],
        list: [
          "What is available near your site, and how far it must travel",
          "Whether the walls will be plastered or left exposed",
          "What the structural engineer specifies for load-bearing walls",
          "Speed: regular sizes build faster and need less plaster",
          "Mixing is fine: many homes use stone below and blocks above",
        ],
      },
    ],
    related: [
      { label: "Precast houses in Kenya", href: "/insights/precast-house-construction-kenya/" },
      { label: "Stone and block two-storey home, Kamulu", href: "/projects/kamulu-roofing-shell/" },
      { label: "Two-storey house shell, Kikuyu", href: "/projects/kikuyu-house/" },
      { label: "Perimeter wall in Kikuyu", href: "/projects/kikuyu-perimeter-wall/" },
      { label: "Cement, sand and ballast: what to check", href: "/insights/cement-sand-and-ballast-what-to-check/" },
    ],
  },
  {
    slug: "maisonette-or-bungalow",
    title: "Maisonette or bungalow: which suits your plot?",
    description:
      "How plot size, budget, family needs and plans to build in phases decide between a maisonette and a bungalow in Kenya.",
    date: "2026-11-03",
    sections: [
      {
        heading: "Start with the plot",
        body: [
          "On a small plot, building up is often the only way to get the space you need and still keep a garden and parking. On a larger plot, a bungalow can spread out and keep everything on one level.",
          "County rules on plot coverage limit how much of the plot a building can cover, which can push a design upwards.",
        ],
      },
      {
        heading: "How the costs differ",
        body: [
          "A maisonette needs a suspended floor slab, a staircase and stronger columns and foundations. A bungalow of the same floor area needs a bigger foundation and a bigger roof. Neither is automatically cheaper, so compare itemised quotes for both designs on your plot.",
        ],
      },
      {
        heading: "Think about who will live there",
        body: [
          "Stairs suit some families and not others. If elderly parents will live with you, or you plan to stay in the house as you age, put at least one bedroom and a bathroom on the ground floor.",
          "A maisonette separates living and sleeping areas, which many families like for privacy and security.",
        ],
      },
      {
        heading: "Building in phases",
        body: [
          "If you plan to add a floor later, the foundations, columns and stair position must be designed for it from the start, and an engineer must confirm this in the drawings. Adding a floor to a bungalow that was not designed for it is risky and often not possible.",
        ],
      },
      {
        heading: "A quick checklist",
        body: [],
        list: [
          "Plot size, slope and county coverage rules",
          "Family needs now and in 10 to 20 years",
          "Views and privacy from neighbours",
          "Whether you will build in phases",
          "Itemised quotes for both options on your plot",
        ],
      },
    ],
    related: [
      { label: "Maisonette, Nanyuki", href: "/projects/nanyuki-baraka-home/" },
      { label: "Five-bedroom maisonette, Diani", href: "/projects/diani-maisonette/" },
      { label: "Bungalow, Oljororok", href: "/projects/oljororok-bungalow/" },
      { label: "Building your house in phases", href: "/insights/building-your-house-in-phases/" },
      { label: "How to read a house floor plan", href: "/insights/how-to-read-a-house-floor-plan/" },
      { label: "Adding a floor to an existing house", href: "/insights/adding-a-floor-to-an-existing-house-kenya/" },
      { label: "Cost of building a 3 bedroom bungalow", href: "/insights/cost-of-building-a-3-bedroom-bungalow-kenya/" },
      { label: "Cost of building a 4 bedroom maisonette", href: "/insights/cost-of-building-a-4-bedroom-maisonette-kenya/" },
    ],
  },
  {
    slug: "planning-a-school-building",
    title: "Planning a school building in Kenya",
    description:
      "Planning a school in Kenya? Classroom sizes, safety and exits, building around term dates and finishes that last. A plain guide for owners and boards.",
    date: "2026-11-03",
    sections: [
      {
        heading: "Safety comes first",
        body: [
          "The Ministry of Education's Safety Standards Manual for Schools sets out what school buildings should provide. Your architect should design to it, and your contractor should build to it. Key points for classrooms include:",
        ],
        list: [
          "Classrooms of about 7.5 m by 6 m",
          "No more than 40 learners with two-seater desks, or 30 with one-seater desks",
          "Doors that open outward and are never locked from outside while learners are inside",
          "Windows without grills that open easily",
          "Wide stairways at both ends of storey buildings, with strong handrails",
          "Serviced fire extinguishers in every block",
        ],
      },
      {
        heading: "Dormitories need extra care",
        body: [
          "The manual also covers dormitories: wide doors that open outward, exits at each end and in the middle, space between beds and clear corridors. These rules exist because of past tragedies, so treat them as the minimum.",
        ],
      },
      {
        heading: "Plan the whole site, not one block",
        body: [
          "Most schools grow over time. A master plan shows where future classrooms, labs, toilets, the kitchen, play areas and parking will go, so each new block fits. Courtyard layouts like the one at Merishaw keep learners within sight and give sheltered walkways between rooms.",
        ],
      },
      {
        heading: "Build around the school calendar",
        body: [
          "If the school is running, plan noisy and dangerous work for the holidays and fence the site off from learners. A clear programme agreed in advance avoids disrupting exams.",
        ],
      },
      {
        heading: "Finishes that survive school life",
        body: ["School buildings take hard use. Choose:"],
        list: [
          "Hard-wearing floors that are easy to clean",
          "Washable paint on lower walls and corridors",
          "Strong steel balustrades on corridors and stairs",
          "Enough toilets and handwashing points for the number of learners",
          "Water storage and good rainwater drainage",
        ],
      },
      {
        heading: "Approvals",
        body: [
          "School projects need county approval, NCA registration and often a NEMA licence. Start these early, because they can take longer than you expect.",
        ],
      },
    ],
    related: [
      { label: "Merishaw School, Isinya", href: "/projects/merishaw-school/" },
      { label: "Building approvals in Kenya", href: "/insights/building-approvals-kenya/" },
      { label: "Using a BoQ to plan funding for a development", href: "/insights/using-a-boq-to-plan-funding-kenya/" },
    ],
  },
  {
    slug: "solar-power-for-homes-and-schools",
    title: "Solar power for homes and schools in Kenya",
    description:
      "Grid-tied, hybrid or off-grid solar, sizing a system, batteries and licensed installers, explained for Kenyan homes and schools.",
    date: "2026-11-03",
    sections: [
      {
        heading: "Start with what you want to power",
        body: [
          "The right system depends on what it must run. List the appliances you want on solar, how much power each uses and for how many hours a day. Lights, TVs and phones need far less than water pumps, electric cookers or water heaters. A proper assessment avoids paying for a system that is too big, or living with one that is too small.",
        ],
      },
      {
        heading: "Three types of system",
        body: [],
        list: [
          "Grid-tied: works alongside KPLC power to cut your bill and can earn net-metering credit, but usually switches off during a blackout",
          "Hybrid: grid-tied with batteries, so key loads keep running during blackouts",
          "Off-grid: panels and batteries only, for sites far from the grid",
        ],
      },
      {
        heading: "Batteries",
        body: [
          "Batteries are often the most expensive part of a system. Lithium batteries cost more upfront but last longer and can be drained further than lead-acid batteries. Only buy the battery capacity you need for the hours you want covered.",
        ],
      },
      {
        heading: "Plan it into a new building",
        body: [
          "If you are building, plan solar from the start. Leave a roof area open to the sky without shade, run cable conduits during construction, and set aside a cool, ventilated space for the inverter and batteries. This is cheaper and neater than adding it later.",
        ],
      },
      {
        heading: "Use a licensed installer",
        body: [
          "Under the Energy (Solar Photovoltaic Systems) Regulations, solar installers in Kenya must be licensed by EPRA. Ask to see the licence. A poorly installed system can be a fire risk and will not deliver what was promised.",
          "If the power is only for your own use on your own premises, you do not need an EPRA generation licence. Selling power to others is different and needs advice first.",
        ],
      },
      {
        heading: "Schools and institutions",
        body: [
          "Schools use most of their power during the day, which is when solar produces. That makes solar a strong fit for classrooms, offices, labs and water pumping. Pair it with energy-saving lighting and equipment to get the most from every panel.",
        ],
      },
    ],
    related: [
      { label: "Redbay Energy: solar and wind", href: "/companies/energy/" },
      { label: "Net metering in Kenya", href: "/insights/net-metering-kenya/" },
      { label: "Solar power for schools", href: "/insights/solar-for-schools-kenya/" },
    ],
  },
  {
    slug: "precast-house-construction-kenya",
    title: "Precast Houses in Kenya: Prices and What to Check",
    description:
      "Precast houses and perimeter walls in Kenya: average prices for panels, posts and slabs, what a quote covers and leaves out, and how Redbay builds them.",
    date: "2026-12-12",
    quick:
      "Yes, you can build with precast in Kenya, and Redbay builds precast houses and precast perimeter walls. The walls, slabs and beams are made in a factory and joined on your site, so the shell can go up in days. Some precast firms build the whole house, others only supply the parts, so check exactly what a quote covers before you compare prices.",
    sections: [
      {
        heading: "What a precast house is",
        body: [
          "A precast house is built from concrete parts made in a factory instead of walls laid stone by stone on site. Wall panels arrive with the door and window openings already formed, and often with pipes for the wiring cast in. A lorry delivers them, a crew lifts them into place, and the joints are fixed and sealed.",
          "The same idea covers precast columns, beams, floor slabs and foundation beams. A related system uses polystyrene (EPS) panels with a steel mesh, sprayed with concrete on site.",
        ],
      },
      {
        heading: "Why everyone is asking about it",
        body: [
          "The method became widely known when the house for the family of the late marathon runner Kelvin Kiptum went up in about seven days in February 2024. Since then precast houses have been shared widely online, with three-bedroom shells advertised as going up in under two weeks.",
          "Speed is the real selling point. A stone or block shell takes weeks of walling, curing and propping. Precast walls go up in days because the concrete has already cured in the factory.",
        ],
      },
      {
        heading: "What the factory price covers, and what it does not",
        body: [
          "Read a precast quote carefully. Some precast firms build the whole house. Others, or the same firm on a supply-only quote, make the parts to your approved drawings and leave the rest of the house to you and your contractor. A low price often means a supply-only or shell-only quote.",
          "Check who pays for each of these. On a supply-only or shell-only quote they are usually not in the price:",
        ],
        list: [
          "Clearing the site, setting out and levelling",
          "The foundation or ground slab, unless you buy a precast foundation",
          "Transport, offloading and any crane hire",
          "The crew that assembles and seals the panels",
          "The roof: trusses, iron sheets, gutters and fascia",
          "Doors, windows and burglar proofing",
          "Plumbing, wiring, ceilings, tiles and paint",
          "Water tank, septic tank or soak pit, and the outside works",
          "Drawings, county approval, the engineer's sign-off and site supervision",
        ],
      },
      {
        heading: "Average prices for precast materials",
        body: [
          "These are typical supply prices from Kenyan precast suppliers' published lists in 2025 and 2026. They change with the supplier, the size and the distance from the factory, so use them to plan and get a current quote before you buy.",
        ],
        list: [
          "Wall panel, about 0.6 m wide and 2 to 3 m high: KSh 1,800 to 3,000 each, depending on height and thickness",
          "Wall panels by area: about KSh 2,000 to 3,500 per m² of wall",
          "Concrete posts (H-columns) that hold the panels: KSh 1,500 to 5,500 each, depending on height",
          "Precast perimeter wall, panels and posts put up: about KSh 2,700 to 4,000 a metre for a standard height, before transport and any razor wire",
          "Labour to put up a precast fence only: about KSh 500 to 2,000 a metre, depending on the region",
          "Beam-and-block floor or roof slab (precast T-beams with blocks between them): about KSh 2,800 to 4,500 per m²",
          "Transport: about KSh 15,000 to 35,000 a lorry load (about 24 panels) around Nairobi and the coast, and more for far counties",
          "Walls for a two-bedroom house: about 80 panels, roughly KSh 180,000 to 210,000 for the panels and posts alone",
        ],
      },
      {
        heading: "Redbay precast prices",
        body: [
          "Our prices for building with precast, with the panels, posts, labour and supervision included. Transport is extra, because it depends on how far your site is from the factory. No VAT is added.",
        ],
        list: [
          "Precast perimeter wall, 2.4 m high, put up: from KSh 8,600 a metre",
          "A 50 × 100 ft plot (about 88 m of wall after the gate): about KSh 760,000, against about KSh 1.1 to 1.28 million for the same wall in stone",
          "Precast house shell with a suspended floor (T-beams and infills), walls and roof: from KSh 16,500 per m² of floor",
          "Shell with windows and a steel door: from KSh 18,500 per m²",
          "Complete house to our standard finish: from KSh 42,000 per m², against KSh 45,000 to 50,000 in stone",
          "Transport: about KSh 16,500 a lorry within Nairobi. A three-bedroom house or a 50 × 100 wall takes about two lorries",
        ],
      },
      {
        heading: "What a whole precast house costs",
        body: [
          "Advertised precast prices are mostly for the shell: foundation, walls and sometimes the roof. A simple two-bedroom shell is commonly priced at under KSh 1 million, and a three-bedroom bungalow shell at around KSh 1 to 1.5 million, before finishes.",
          "Finishes add a large share on top: on a modest house, often about two-thirds of the shell price again. The saving is in the walls and the time. The roof, doors, windows, wiring, plumbing and finishes cost about the same whichever walls you use. So compare like with like: take the factory quote for the panels, add a priced list of everything around them, and put that total next to a stone or block price for the same plan.",
          "We price both for you from the same drawings, so you can see the real difference before you choose.",
        ],
      },
      {
        heading: "When precast makes sense, and when it does not",
        body: ["Precast suits some jobs better than others."],
        list: [
          "Good fit: several identical units, such as rentals, hostels or an estate, where the same panels repeat",
          "Good fit: a tight deadline, or a site where walling labour, stone or water are hard to get",
          "Good fit: a simple, regular plan on a level plot",
          "Think twice: a one-off design with many angles, curves or changes of level",
          "Think twice: a steep plot that needs retaining walls, or a road a loaded lorry cannot reach",
          "Think twice: plans to add a floor later. Most panel bungalows are not designed to carry one unless the engineer allows for it from the start",
          "Check first: if you are using a mortgage or construction loan, ask your bank and valuer before you commit. Lenders and insurers in Kenya are still cautious about some alternative building methods",
        ],
      },
      {
        heading: "What to check before you pay a deposit",
        body: ["Before you pay anyone for precast parts, make sure you have answers to these:"],
        list: [
          "Approved drawings that show the precast system, not a stone design with precast added later",
          "A structural engineer's sign-off for the panels, the joints and the foundation",
          "A factory quote that lists every panel, beam and slab, with the openings in the right places",
          "In writing, who transports, offloads, assembles and seals the joints",
          "How the joints are waterproofed, so rain does not get in where panels meet",
          "Where the pipes for sockets, switches and plumbing are cast in, because they are hard to move later",
          "That a delivery lorry, and a crane if needed, can reach and turn on your plot",
          "Your bank's and insurer's written acceptance if you are borrowing",
        ],
      },
      {
        heading: "Precast perimeter walls",
        body: [
          "Precast also works for boundary walls. Concrete posts are set in concrete footings and precast panels slide in between them, so a long wall goes up much faster than stone and needs no plaster on the panels.",
          "Check the panel height and thickness, how deep the posts go, and whether the top is finished with a coping or razor wire. On soft or sloping ground the posts need deeper footings. We build both precast and stone perimeter walls and can price them side by side for your boundary. Try both in our perimeter wall calculator.",
        ],
      },
      {
        heading: "How Redbay builds a precast house",
        body: [
          "We build the whole precast house, or build everything around the panels if you have already bought them from a factory. If you have not chosen a supplier yet, we help you compare quotes.",
        ],
        list: [
          "Site visit: we check access, levels and the soil before anything is ordered",
          "A priced bill of quantities for everything around the panels, and a stone or block price for the same plan if you want to compare",
          "Foundation or ground slab built to the factory's setting-out",
          "Receiving and checking the panels, then assembly and joint sealing with the factory crew",
          "Roof, doors and windows, plumbing, wiring, ceilings and finishes",
          "Water tank, septic tank and outside works, with site supervision throughout",
        ],
      },
    ],
    related: [
      { label: "Cost of building a house per square metre", href: "/insights/cost-of-building-a-house-per-square-metre-kenya/" },
      { label: "Machine-cut stone vs blocks", href: "/insights/machine-cut-stone-vs-blocks/" },
      { label: "Perimeter wall cost in Kenya", href: "/insights/perimeter-wall-cost-kenya/" },
      { label: "Does your quotation include everything?", href: "/insights/does-your-quotation-include-everything/" },
      { label: "Bill of quantities service", href: "/bill-of-quantities-service/" },
    ],
  },
];
