// Project-type pages for small and medium developers. General planning advice and what Redbay does;
// no unsourced figures. Proof links point only to real Redbay projects.
export type DeveloperType = {
  slug: string;
  name: string;
  seoTitle: string; // under 55 characters
  seoDescription: string; // 70 to 160 characters
  title: string;
  intro: string;
  plan: string[]; // what to settle before you build
  we: string[]; // what Redbay does
  guides: string[];
  projects: string[];
  tools: { label: string; href: string }[];
  faqs: { q: string; a: string }[];
  message: string;
};

export const developerTypes: DeveloperType[] = [
  {
    slug: "rental-blocks",
    name: "Rental blocks and apartments",
    seoTitle: "Rental Block Contractor in Kenya",
    seoDescription:
      "Redbay prices and builds rental blocks and apartments in Kenya: BoQ first, one fixed price, payments by finished stage. Try the rental block calculator.",
    title: "Rental blocks and apartments",
    intro:
      "Repeat floors, shared stairs and services, and a date when rent should start. We price the whole block in a bill of quantities first, then build it in stages you can check.",
    plan: [
      "The mix of units, such as bedsitters, one and two bedrooms, and how many of each",
      "Stairs, corridors, water tank, meters and parking, which add area that earns no rent",
      "Whether to build the full block at once or in phases as money comes in",
      "Drawings and approvals before any digging starts",
      "A cost plan that includes the items outside the building: wall, gate, drainage and paving",
    ],
    we: [
      "A bill of quantities from your drawings, with labour and materials separate",
      "One fixed price and an agreed list of payment stages",
      "Building the frame, walls, roof and finishes under one contract",
      "Project management of the site and schedule if you prefer to keep your own builder",
    ],
    guides: [
      "rental-block-cost-and-payback-kenya",
      "planning-a-rental-block-units-and-services-kenya",
      "building-your-house-in-phases",
      "paying-your-contractor-stage-by-stage-kenya",
    ],
    projects: ["kikuyu-house", "nanyuki-baraka-home", "diani-maisonette"],
    tools: [
      { label: "Rental block calculator", href: "/rental-block-calculator/" },
      { label: "Building materials calculator", href: "/building-materials-calculator/" },
    ],
    faqs: [
      {
        q: "How do I know what my rental block will cost?",
        a: "Use the rental block calculator for a guide figure from your units and unit size. Then send drawings for a bill of quantities, which gives a firm price.",
      },
      {
        q: "Can I build the block in phases?",
        a: "Often yes, if the foundation, stairs and services are planned for the full building from the start. We can price each phase separately.",
      },
    ],
    message: "Hello Redbay Group, I am planning a rental block and would like a BoQ and a quote. The number of units and the plot location are: ",
  },
  {
    slug: "hostels-and-student-housing",
    name: "Hostels and student housing",
    seoTitle: "Hostel and Student Housing Contractor Kenya",
    seoDescription:
      "Redbay prices and builds hostels and student housing in Kenya: many repeat rooms, shared services, a BoQ first and payments by finished stage.",
    title: "Hostels and student housing",
    intro:
      "Many similar rooms, shared washrooms and corridors, and a calendar that matters. We price the building room by room, then build it in stages so you can plan around the opening date.",
    plan: [
      "The number of rooms and beds, and whether washrooms are shared or inside the room",
      "Water supply, storage and drainage for many people at one time",
      "Safe stairs, corridors and exits for the number of people the building will hold",
      "Durable floors and walls that are easy to clean and repair",
      "The date you need to open, and what can be finished in a later phase",
    ],
    we: [
      "A bill of quantities from your drawings, with labour and materials separate",
      "A phased programme and fixed price",
      "Site management and checks at each stage",
      "Finishes and fittings quoted as separate lines, so you can adjust them to your budget",
    ],
    guides: [
      "hostel-construction-cost-and-planning-kenya",
      "planning-a-school-building",
      "planning-a-rental-block-units-and-services-kenya",
      "using-a-boq-to-plan-funding-kenya",
      "septic-tank-or-biodigester",
    ],
    projects: ["merishaw-school"],
    tools: [
      { label: "Building materials calculator", href: "/building-materials-calculator/" },
      { label: "Capability statement", href: "/capability-statement/" },
    ],
    faqs: [
      {
        q: "Have you built a hostel before?",
        a: "Our closest comparable work is institutional and school buildings with many repeated rooms, such as the classroom blocks at Merishaw School. Ask us for details and references for the part of your building you want to check.",
      },
      {
        q: "Can the building be finished in phases?",
        a: "Yes, if the structure and services are designed for the whole building. We price the phases in the bill of quantities.",
      },
    ],
    message: "Hello Redbay Group, I am planning a hostel or student housing project and would like a BoQ and a quote. The number of rooms and the plot location are: ",
  },
  {
    slug: "schools-and-institutions",
    name: "Schools and institutional buildings",
    seoTitle: "School and Institution Contractor in Kenya",
    seoDescription:
      "Redbay builds schools and institutional buildings in Kenya in phases, from foundations to finishes, with a BoQ, a programme and a fixed price.",
    title: "Schools and institutional buildings",
    intro:
      "Classroom blocks, dormitories and offices usually grow in phases as funds arrive. We price each phase in a bill of quantities and build it in stages you can check.",
    plan: [
      "The phases, and what each phase must deliver so the school can use it",
      "Foundation, frame and services designed for the full building from the start",
      "Water, sanitation, power and fire safety for the number of people",
      "School terms and what can be built while the school is running",
      "Funding sources and the documents each funder asks for",
    ],
    we: [
      "A bill of quantities and phased programme from your drawings",
      "One fixed price per phase",
      "Building the frame, roof and finishes, and the site works around the building",
      "A capability statement with registration, insurance and process for procurement",
    ],
    guides: [
      "planning-a-school-building",
      "using-a-boq-to-plan-funding-kenya",
      "building-your-house-in-phases",
      "how-to-check-a-building-contractor",
    ],
    projects: ["merishaw-school", "sacco-office-nairobi"],
    tools: [
      { label: "Capability statement", href: "/capability-statement/" },
      { label: "Contractor checklist", href: "/contractor-checklist/" },
    ],
    faqs: [
      {
        q: "Can you build around a running school?",
        a: "We plan the phases and site access with you so the work disturbs lessons as little as possible. We agree this in the programme before work starts.",
      },
      {
        q: "Do you provide documents for procurement?",
        a: "Yes. Our capability statement lists registration, insurance, process and selected work, with a one-page PDF.",
      },
    ],
    message: "Hello Redbay Group, I am planning a school or institutional building and would like a BoQ and a quote. The project and the location are: ",
  },
  {
    slug: "gated-plots-and-site-works",
    name: "Gated plots and site works",
    seoTitle: "Perimeter Wall and Site Works for Developers",
    seoDescription:
      "Redbay builds perimeter walls, gates, site setup and external works for developers in Kenya, priced per metre with the wall rate stated up front.",
    title: "Gated plots, perimeter walls and site works",
    intro:
      "A secure plot, a gate and clear access come before the building. We price the wall per running metre, and set up the site so the build can start safely.",
    plan: [
      "The boundary length, the height of the wall and the gate position",
      "The ground on your plot, because soft or sloping ground changes the foundation",
      "Drainage, so water leaves the plot without damaging the wall",
      "Where the site house, store, toilet and security will sit during the build",
      "Paving and parking for the finished development",
    ],
    we: [
      "Perimeter walls priced per running metre, with the gate priced separately",
      "Site setup: a site house, toilet, CCTV and a barricade or wall",
      "Drainage and external works around the building",
      "Cabro paving for access roads and parking",
    ],
    guides: [
      "perimeter-wall-cost-kenya",
      "perimeter-walls-what-to-know",
      "sloping-plot-retaining-walls-and-drainage-kenya",
      "cabro-paving-cost-kenya",
    ],
    projects: ["karen-perimeter-wall", "kikuyu-perimeter-wall", "nanyuki-perimeter-wall"],
    tools: [
      { label: "Perimeter wall calculator", href: "/perimeter-wall-calculator/" },
      { label: "Site setup service", href: "/services/site-setup/" },
    ],
    faqs: [
      {
        q: "How is a perimeter wall priced?",
        a: "Per running metre, for a stated height and foundation depth, with the gate priced separately. Use the perimeter wall calculator for a quick estimate from your boundary length.",
      },
      {
        q: "Can you set up the site before the building starts?",
        a: "Yes. Our site setup service covers a site house, toilet, CCTV and a barricade or wall, so the plot is secure before building begins.",
      },
    ],
    message: "Hello Redbay Group, I need a perimeter wall and site works for a development. The boundary length and the plot location are: ",
  },
];
