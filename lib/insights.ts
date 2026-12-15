// Homeowner guides. General advice only: no local statistics without a source.
import { WALL_RATE_RANGE } from "./wall";

// A photo from one of our project pages, shown inside a guide with a link back to the project
export type GuidePhoto = { project: string; file: string; caption: string; alt: string };

export type Insight = {
  slug: string;
  title: string;
  description: string;
  date: string;
  // One or two plain sentences that answer the search question straight away
  quick?: string;
  sections: { heading: string; body: string[]; list?: string[]; photos?: GuidePhoto[] }[];
  // Our own work or guides that show this in practice; project pages link back
  related?: { label: string; href: string }[];
};

import { energyInsights } from "./insights-energy";
import { practicalInsights } from "./insights-practical";
import { topicInsights } from "./insights-topics";
import { developerInsights } from "./insights-developers";
import { houseInsights } from "./insights-houses";
import { rateInsights } from "./insights-rates";
import { waterproofingInsights } from "./insights-waterproofing";
import { moreInsights } from "./insights-more";

const baseInsights: Insight[] = [
  {
    slug: "does-your-quotation-include-everything",
    title: "Does your building quotation include everything?",
    description:
      "A plain-English checklist for comparing building quotations in Kenya, so you can spot missing items before you sign.",
    date: "2026-10-30",
    sections: [
      {
        heading: "Why two quotes can be so different",
        body: [
          "Two contractors can quote very different totals for the same house. Often the cheaper one has simply left things out. Those items come back later as extra costs, usually when the work has already started.",
          "The way to compare fairly is to check that each quotation covers the same work.",
        ],
      },
      {
        heading: "What a complete quotation should cover",
        body: ["Ask whether each of these is included, and where:"],
        list: [
          "Preliminaries: site setup, water, security and site supervision",
          "Substructure: excavation, foundations and the ground floor slab",
          "Superstructure: walls, columns, beams and upper floors",
          "Roofing, including gutters and downpipes",
          "Doors, windows and grills",
          "Finishes: plaster, screed, tiles, ceilings and paint",
          "Plumbing and electrical work",
          "External works: drainage, paving, walls and gates",
          "VAT, and whether the total is before or after it",
        ],
      },
      {
        heading: "Questions to ask before you sign",
        body: ["A good contractor will answer these without hesitation:"],
        list: [
          "Is this an itemised bill of quantities, or a lump sum?",
          "Who buys the materials, and at what price?",
          "What are the payment stages, and what must be finished before each one?",
          "What happens if quantities change on site?",
          "Is the contractor licensed with the NCA, and is the work insured?",
        ],
      },
      {
        heading: "Compare quotations line by line",
        body: [
          "Put the quotations side by side and go through them section by section, not total against total. Mark where one has an item that the other leaves out. Ask each contractor to price the missing items so both quotes cover the same work. Then compare the totals.",
        ],
      },
      {
        heading: "Items people forget",
        body: ["These often fall between quotes and turn up later as extras:"],
        list: [
          "Water and power on site during construction",
          "Skip hire or removal of rubble and excavated soil",
          "Curing concrete and protecting finished work",
          "Waterproofing for bathrooms, balconies and flat roofs",
          "Gutters, downpipes and drainage around the house",
          "Fittings such as locks, taps, switches and sockets",
          "Approvals, inspections and testing",
        ],
      },
      {
        heading: "Allowances and provisional sums",
        body: [
          "Some items cannot be priced exactly until a choice is made, such as tiles or light fittings. Contractors then include an allowance. Ask what the allowance covers and what it buys, because an allowance set too low is a cheap way to win a job. Know in advance who pays if your choice costs more.",
        ],
      },
    ],
    related: [
      { label: "Get a BoQ prepared for your drawings", href: "/bill-of-quantities-service/" },
      { label: "How to read a bill of quantities", href: "/insights/how-to-read-a-bill-of-quantities/" },
      { label: "Paying your contractor stage by stage", href: "/insights/paying-your-contractor-stage-by-stage-kenya/" },
      { label: "Cost of building a house per square metre", href: "/insights/cost-of-building-a-house-per-square-metre-kenya/" },
    ],
  },
  {
    slug: "flat-roofs-practical-questions",
    title: "Flat roofs look modern. Are they practical?",
    description:
      "What to ask your builder before choosing a flat roof for your home: waterproofing, drainage and maintenance.",
    date: "2026-10-30",
    sections: [
      {
        heading: "Why people choose them",
        body: [
          "Flat roofs give a clean, modern look and can be used as a terrace, or as a base for water tanks or solar panels. They can also make it easier to add a floor later.",
        ],
      },
      {
        heading: "Where they go wrong",
        body: [
          "A flat roof is never perfectly flat. It needs a slight slope so rainwater runs to the drains, and a proper waterproofing layer so water cannot seep into the slab. Most flat-roof leaks come from one of these two being done poorly, or from drains that get blocked and are never cleared.",
        ],
      },
      {
        heading: "What to ask your builder",
        body: ["Before you commit, ask:"],
        list: [
          "Which waterproofing system will be used, and is it guaranteed?",
          "How is the slope to the drains created, and where do the drains go?",
          "How will the roof be checked for leaks before handover?",
          "What maintenance will the roof need each year?",
        ],
      },
      {
        heading: "The short answer",
        body: [
          "A flat roof can work well when it is designed and waterproofed properly, and maintained. If any of the answers above are vague, check with your engineer before deciding.",
        ],
      },
    ],
    related: [{ label: "Redbay waterproofing service", href: "/services/waterproofing/" }, { label: "Balcony and terrace leaks", href: "/insights/balcony-and-terrace-leaks/" }],
  },
  {
    slug: "epoxy-floors-choose-for-your-home",
    title: "Epoxy floors: choose for your home, not the trend",
    description:
      "Epoxy flooring explained for homeowners: what it is, where it works, what can go wrong, and how it compares with tiles.",
    date: "2026-10-30",
    related: [{ label: "Choosing a floor finish for your house", href: "/insights/choosing-floor-finishes-for-a-house-kenya/" }],
    sections: [
      {
        heading: "What epoxy is",
        body: [
          "Epoxy is a resin coating poured over a prepared concrete floor. It sets into a seamless, glossy surface, and can be plain, flecked or metallic.",
        ],
      },
      {
        heading: "Where it works well",
        body: ["Epoxy suits spaces where a seamless, easy-to-clean floor matters:"],
        list: ["Garages and workshops", "Kitchens and utility rooms", "Modern living spaces with a minimal look"],
      },
      {
        heading: "What can go wrong",
        body: [
          "Most epoxy problems start under the coating. If the concrete is damp, dusty or poorly prepared, the epoxy can bubble, peel or crack. A glossy finish can also be slippery when wet unless a textured layer is added.",
        ],
      },
      {
        heading: "Epoxy or tiles?",
        body: [
          "Tiles are familiar, easy to replace one at a time, and come in many styles. Epoxy has no grout lines and looks seamless, but repairs are harder to hide. Choose based on how the room is used, your budget and how much upkeep you want, not on what is trending.",
        ],
      },
    ],
  },
  {
    slug: "building-your-house-in-phases",
    title: "Building your house in phases: how to do it right",
    description:
      "Many Kenyan families build in stages as money allows. How to plan phases so each one is safe, protected and ready for the next.",
    date: "2026-11-02",
    related: [{ label: "Paying your contractor stage by stage", href: "/insights/paying-your-contractor-stage-by-stage-kenya/" }, { label: "How to read a house floor plan", href: "/insights/how-to-read-a-house-floor-plan/" }, { label: "Cost of building a house per square metre", href: "/insights/cost-of-building-a-house-per-square-metre-kenya/" }, { label: "Adding a floor to an existing house", href: "/insights/adding-a-floor-to-an-existing-house-kenya/" }, { label: "Planning a rental block: units and services", href: "/insights/planning-a-rental-block-units-and-services-kenya/" }, { label: "Using a BoQ to plan funding for a development", href: "/insights/using-a-boq-to-plan-funding-kenya/" }, { label: "Cost of finishing a house", href: "/insights/cost-of-finishing-a-house-kenya/" }],
    sections: [
      {
        heading: "Why build in phases",
        body: [
          "Building in phases lets you pay as you go instead of taking on a large loan. Done well, it works. Done badly, you end up paying twice: for work that is exposed to the weather for months, or for parts that must be broken and redone.",
        ],
      },
      {
        heading: "Plan the whole house first",
        body: [
          "Get the full, approved drawings before the first phase starts, even if you will only build the foundation this year. The foundation, columns and starter bars must be sized for the finished house. Adding a floor later only works if the structure below was designed for it.",
        ],
      },
      {
        heading: "Sensible places to pause",
        body: ["These are natural stopping points, where the work can wait safely:"],
        list: [
          "After the foundation and ground-floor slab",
          "After the walls and ring beam, before the roof",
          "After the roof is on, when the building is protected from rain",
          "After plaster, before finishes such as tiles and paint",
        ],
      },
      {
        heading: "Protect the work between phases",
        body: ["A long pause is where most damage happens. Before you stop:"],
        list: [
          "Cover exposed starter bars so they do not rust",
          "Make sure rainwater drains away from the foundation",
          "Store materials off the ground and under cover, or do not buy them yet",
          "Keep a written record of what was built, so the next team knows",
        ],
      },
      {
        heading: "Ask for a phased quote",
        body: [
          "A good contractor can price the whole house and split the quote into phases. You then know the full cost from day one, and each phase has a clear scope and budget.",
        ],
      },
      {
        heading: "Pay for the structure first, not the extras",
        body: [
          "Put early money into the parts that cannot be changed cheaply later: the foundation, columns, slab, walls and roof. Fittings, paint and finishes can wait, and prices can be compared when you are ready. A house that is structurally complete and roofed is protected, even if the rooms inside are plain for a while.",
        ],
      },
      {
        heading: "Services you should plan now",
        body: ["It is much cheaper to lay these during the build than to break walls and floors later:"],
        list: [
          "Pipes, conduits and drainage routes through the slab and walls",
          "The septic tank, soak pit or sewer connection and its route",
          "The water tank position and its supply",
          "Space and routes for solar, if you plan to add it",
          "Conduit for electrical points, even if the fittings come later",
        ],
      },
      {
        heading: "Keep a phase file",
        body: [
          "At the end of each phase, keep a folder with the approved drawings, the quotation for that phase, receipts, dated site photos and notes on anything that changed. When you restart, a new builder can see exactly what is behind the walls. It also helps if you later need an inspection or a valuation.",
        ],
      },
    ],
  },
  {
    slug: "cracks-in-walls-when-to-worry",
    title: "Cracks in walls: when to worry and when not to",
    description:
      "Not every crack is a problem. How to tell a harmless plaster crack from a sign that something is moving, and what to do next.",
    date: "2026-11-02",
    related: [{ label: "Building on a sloping plot: walls and drainage", href: "/insights/sloping-plot-retaining-walls-and-drainage-kenya/" }, { label: "Cement, sand and ballast: what to check", href: "/insights/cement-sand-and-ballast-what-to-check/" }, { label: "Adding a floor to an existing house", href: "/insights/adding-a-floor-to-an-existing-house-kenya/" }, { label: "Renovating a house: what to check", href: "/insights/home-renovation-cost-kenya/" }],
    sections: [
      {
        heading: "Most cracks are cosmetic",
        body: [
          "Fine, hairline cracks in plaster are common, especially in the first year as the plaster dries and shrinks. They usually run in random directions, do not grow, and can be filled when the house is next painted.",
        ],
      },
      {
        heading: "Signs that need a closer look",
        body: ["Call a professional if you see any of these:"],
        list: [
          "Cracks wider than a coin's edge, or that keep getting wider",
          "Diagonal cracks running from the corners of doors and windows",
          "Stair-step cracks following the joints in block or stone walls",
          "Doors and windows that suddenly stick or will not close",
          "Cracks in the floor slab, beams or columns",
        ],
      },
      {
        heading: "Common causes",
        body: [
          "Bigger cracks usually point to movement: soil settling under the foundation, water collecting near the walls, or a beam or slab carrying more load than it was designed for. The crack itself is a symptom. The cause is what needs fixing.",
        ],
      },
      {
        heading: "What to do",
        body: [
          "Photograph the crack next to a ruler and note the date. Check it again after a few weeks. If it has grown, or matches any of the signs above, have a structural engineer inspect it before any repair. Filling a moving crack only hides the problem.",
        ],
      },
    ],
  },
  {
    slug: "gypsum-ceilings-where-they-work",
    title: "Gypsum ceilings: where they work and where to avoid",
    description:
      "Gypsum ceilings look clean and modern, but they hate water. Where to use them, where to choose something else, and how to make them last.",
    date: "2026-11-02",
    quick:
      "A gypsum ceiling is a ceiling made from gypsum board fixed to a light frame, then jointed and painted for a smooth finish. It suits dry rooms like living rooms and bedrooms, and should be avoided where water can reach it.",
    sections: [
      {
        heading: "Why gypsum is popular",
        body: [
          "Gypsum board gives a smooth, modern ceiling. It can hide wiring and pipes, take recessed lights and form tray ceilings with concealed lighting. It is also fairly quick to install.",
        ],
      },
      {
        heading: "Its weakness is water",
        body: [
          "Ordinary gypsum board softens, sags and stains when it gets wet. A small roof leak or a dripping pipe above it can ruin a whole section.",
        ],
      },
      {
        heading: "Where to think twice",
        body: ["Use moisture-resistant board, or a different ceiling, in:"],
        list: [
          "Bathrooms and showers",
          "Kitchens with heavy cooking steam",
          "Under a roof that has not been checked for leaks",
          "Covered outdoor areas such as verandas",
        ],
      },
      {
        heading: "How to make it last",
        body: ["A gypsum ceiling is only as good as what is above it:"],
        list: [
          "Fix every roof leak before the ceiling goes up",
          "Use a proper metal or treated-timber frame, evenly spaced",
          "Leave an access panel to reach pipes and wiring",
          "Paint with a good-quality emulsion once the joints are dry",
        ],
      },
      {
        heading: "Moisture-resistant is not waterproof",
        body: [
          "Moisture-resistant board is made to cope with steam and humid air in bathrooms and kitchens. It is not made to sit in water. A leaking pipe or roof will still damage it, so the rule about fixing leaks first applies to every type of board.",
        ],
      },
      {
        heading: "Check these before the ceiling is closed",
        body: ["Once the boards are up, every problem above them becomes expensive to reach. Before the installer closes the ceiling, make sure:"],
        list: [
          "The roof has been through at least one proper rain with no leaks",
          "Water and drainage pipes above the ceiling have been tested for leaks",
          "All wiring, light points and extractor ducts are in place and tested",
          "Any lights that will be recessed have their positions marked on the plan",
          "Access panels are placed where valves, junction boxes and tank connections sit",
        ],
      },
      {
        heading: "Cracks along the joints",
        body: [
          "Thin cracks along the joints between boards are the most common complaint. They come from movement in the frame or roof, and from joints that were not taped and filled properly. Ask the installer how the joints will be taped and filled, and how many coats of filler they apply. Leave the finished ceiling to dry fully before painting.",
        ],
      },
      {
        heading: "Questions to ask your installer",
        body: ["Ask these before you agree on a price, and write the answers into the quotation:"],
        list: [
          "Which type of board will you use in each room, and from which supplier?",
          "What is the frame made of, and how far apart are the supports?",
          "Does the price include joint tape, filler, paint and the access panels?",
          "Who repairs a ceiling that fails because of a defect in the installation, and for how long?",
        ],
      },
    ],
    related: [
      { label: "Gypsum ceiling cost in Kenya", href: "/insights/gypsum-ceiling-cost-kenya/" },
      { label: "Tray ceilings and lighting in a Nakuru home", href: "/projects/nakuru-interiors/" },
      { label: "Office ceilings with LED lighting, Nairobi", href: "/projects/sacco-office-nairobi/" },
      { label: "Home interiors, Ukunda", href: "/projects/ukunda-interiors/" },
      { label: "Office renovation guide", href: "/insights/office-renovation-guide/" },
    ],
  },
  {
    slug: "how-to-check-a-building-contractor",
    title: "How to check a building contractor before you hire",
    description:
      "Simple checks to make before handing over your project and money: licence, past work, insurance and how the contractor quotes.",
    date: "2026-11-02",
    related: [{ label: "Paying your contractor stage by stage", href: "/insights/paying-your-contractor-stage-by-stage-kenya/" }],
    sections: [
      {
        heading: "Check the licence",
        body: [
          "Building contractors in Kenya must be registered with the National Construction Authority (NCA). Ask for the registration certificate and check the name and category on the NCA's website. The category tells you the size of project the contractor is registered for.",
        ],
      },
      {
        heading: "See real work",
        body: ["Photos are a start, but go further:"],
        list: [
          "Ask for two or three past clients you can call",
          "Visit a site that is under construction, not only finished houses",
          "Look at the quality of walls, corners and finishes up close",
        ],
      },
      {
        heading: "Ask about insurance",
        body: [
          "Contractor's All Risk insurance covers damage to the works during construction, for example from fire, theft or storms. Ask whether the contractor carries it for your project.",
        ],
      },
      {
        heading: "Read the quotation carefully",
        body: [
          "A clear, itemised bill of quantities is a good sign. It shows the contractor has measured your project, and it makes comparing quotes fair. Be careful with very low lump-sum quotes; missing items usually come back as extra costs.",
        ],
      },
      {
        heading: "Agree it in writing",
        body: ["Before work starts, have a written agreement that covers:"],
        list: [
          "The full scope of work and the drawings it follows",
          "Payment stages tied to finished work, not to dates",
          "The timeline, and what happens if it slips",
          "Who buys which materials",
        ],
      },
      {
        heading: "Questions to ask past clients",
        body: ["When you call a past client, ask about the things that go wrong on most sites:"],
        list: [
          "Did the work finish on the date promised? If not, how late, and why?",
          "Did the final cost match the quotation? What was added, and was it explained?",
          "Was the contractor easy to reach during the work, and did they come when they said they would?",
          "Were there defects after handover, and how quickly were they fixed?",
          "Would you hire them again?",
        ],
      },
      {
        heading: "Warning signs",
        body: ["Be careful when a contractor:"],
        list: [
          "Asks for a large payment upfront before buying any materials or starting any work",
          "Cannot show an NCA certificate, or shows one in a different name",
          "Gives a lump-sum price with no breakdown and will not explain it",
          "Pushes you to sign quickly, or says the price is only valid today",
          "Has no address, no past sites you can visit and no one you can call",
          "Does not want the agreement written down",
        ],
      },
      {
        heading: "Stay involved while the work is going on",
        body: [
          "Checking the contractor does not end when you sign. Visit the site regularly or send someone you trust. Ask for dated photos at each stage, especially of work that will be covered, such as foundations, steel and pipes. Keep copies of the drawings, the agreement, every payment and every change you agree to. If you live far from the site, an independent inspection before each payment is a sensible way to make sure you pay only for finished work.",
        ],
      },
    ],
  },
  {
    slug: "perimeter-walls-what-to-know",
    title: "Perimeter Wall in Kenya: Meaning, Designs and Cost",
    description: `A perimeter wall is the wall around your plot. See stone and block designs we built, the usual 2.4 m height and the cost of ${WALL_RATE_RANGE} a metre.`,
    date: "2026-11-02",
    quick: `A perimeter wall (also called a boundary wall, compound wall or perimeter fence wall) is the wall around the edge of a plot. It marks your boundary, adds security and privacy, and is usually built before the house. At Redbay it costs ${WALL_RATE_RANGE} per running metre, depending on the specification.`,
    sections: [
      {
        heading: "What is a perimeter wall?",
        body: [
          "A perimeter wall, also called a boundary wall or compound wall, is the wall built around the edge of a plot. It marks where your land ends, keeps out people and animals, and gives the home privacy and security.",
          "It is often the first thing built on a plot, before the house, because it protects the site and the materials on it. The rest of this guide covers what makes one last.",
        ],
      },
      {
        heading: "Perimeter wall designs we have built",
        body: [
          "These are real walls we built: plastered and painted, block panels between concrete columns, and natural machine-cut stone. Tap a photo to see the full project, including video of the Nanyuki wall.",
        ],
        photos: [
          { project: "nanyuki-perimeter-wall", file: "finished-gate", caption: "Plastered and painted, with a steel gate and coping (Nanyuki)", alt: "Plastered and painted grey perimeter wall in Nanyuki with a dark green steel gate and coping on top" },
          { project: "nanyuki-perimeter-wall", file: "finished-run", caption: "A long run of the same wall, plastered and painted (Nanyuki)", alt: "Long run of the finished Nanyuki perimeter wall, plastered and painted grey with coping on top" },
          { project: "karen-perimeter-wall", file: "finished-panels", caption: "Block panels between reinforced concrete columns (Karen)", alt: "Block perimeter wall in Karen with reinforced concrete columns between the panels" },
          { project: "kikuyu-perimeter-wall", file: "wall-corner", caption: "Machine-cut stone left natural, with concrete columns (Kikuyu)", alt: "Long run of machine-cut stone perimeter wall with concrete columns in Kikuyu" },
        ],
      },
      {
        heading: "Confirm the boundary first",
        body: [
          "Before any digging, make sure you know exactly where your boundary is. A surveyor can re-establish the beacons. A wall built on the wrong line is expensive to move and can lead to disputes with neighbours.",
        ],
      },
      {
        heading: "The foundation matters most",
        body: [
          "Most failed boundary walls fail at the bottom. A proper wall sits on a trench footing, with a stone or concrete base and a damp-proof layer before the walling starts. Skipping these to save money is the most common mistake.",
        ],
      },
      {
        heading: "Common types of perimeter wall",
        body: ["The wall type depends on budget, look and how much privacy you need:"],
        list: [
          "Natural stone walling: strong and long-lasting, common in many parts of Kenya",
          "Machine-cut stone or concrete blocks: neat, even faces that plaster or paint well",
          "Reinforced concrete or precast panels: quick to put up",
          "Part wall with a fence or grill on top: lets light and air through",
        ],
      },
      {
        heading: "Columns and height",
        body: [
          "Long walls need reinforced concrete columns at regular intervals to keep them straight and stable. The taller the wall, the stronger the foundation and columns must be. Very tall walls should be checked by an engineer.",
        ],
      },
      {
        heading: "Plan for water",
        body: ["Water is a wall's main enemy. Make sure the design includes:"],
        list: [
          "Weep holes or gaps so water does not pond behind the wall",
          "A coping on top to shed rain",
          "Drainage along the base where water flows across the plot",
        ],
      },
      {
        heading: "Think about the gate early",
        body: [
          "Decide the gate size and type before the wall goes up, so the gate columns are built strong enough to carry it.",
        ],
      },
    ],
    related: [
      { label: "Free checklist: 10 questions to ask a contractor", href: "/contractor-checklist/" },
      { label: "Perimeter wall calculator", href: "/perimeter-wall-calculator/" },
      { label: "Perimeter wall cost per metre", href: "/insights/perimeter-wall-cost-kenya/" },
      { label: "Perimeter wall in Karen", href: "/projects/karen-perimeter-wall/" },
      { label: "Perimeter wall in Kikuyu", href: "/projects/kikuyu-perimeter-wall/" },
      { label: "Building on a sloping plot: walls and drainage", href: "/insights/sloping-plot-retaining-walls-and-drainage-kenya/" },
      { label: "Perimeter wall mistakes in Kenya", href: "/insights/perimeter-wall-mistakes-kenya/" },
    ],
  },
];

// Newest first, so the latest guides lead the list
export const insights: Insight[] = [...rateInsights, ...houseInsights, ...developerInsights, ...topicInsights, ...waterproofingInsights, ...practicalInsights, ...energyInsights, ...moreInsights, ...baseInsights];
