import { WALL_RATE_RANGE } from "./wall";

export const site = {
  name: "Redbay Group",
  legal: "Redbay Construction Ltd",
  tagline: "Building places. Shaping futures.",
  url: "https://redbaygroup.co.ke",
  location: "Ruaraka, Nairobi",
  address: "Shelter Pride, Ground Floor, Room 1, Elgon Avenue, opposite Garden City Mall, Ruaraka, Nairobi",
  streetAddress: "Shelter Pride, Ground Floor, Room 1, Elgon Avenue, opposite Garden City Mall",
  locality: "Nairobi",
  founded: 2019,
  incorporated: 2022,
  nca: "NCA Category 7",
  phone: "+254 725 546 059",
  whatsapp: "254725546059",
  email: "hello@redbaygroup.co.ke",
  // Google Business Profile, listed as "Redbay Construction LTD"
  googleProfile: "https://share.google/jXxjlTGROMj5VwUtr",
  googleProfileName: "Redbay Construction LTD",
  facebook: "https://www.facebook.com/share/1NiTdxiXXz/",
  emailIsReal: true,
};

// Office opening hours, as on the Google Business Profile
export const openingHours = [
  { label: "Monday, Tuesday, Thursday", days: ["Monday", "Tuesday", "Thursday"], opens: "08:30", closes: "17:00", text: "8:30 AM to 5:00 PM" },
  { label: "Wednesday, Friday", days: ["Wednesday", "Friday"], opens: "08:00", closes: "17:00", text: "8:00 AM to 5:00 PM" },
  { label: "Saturday", days: ["Saturday"], opens: "09:00", closes: "13:00", text: "9:00 AM to 1:00 PM" },
  { label: "Sunday", days: [], opens: "", closes: "", text: "Closed" },
];

// Towns where Redbay has built (from the project list)
export const areas = ["Nairobi", "Karen", "Kamulu", "Kikuyu", "Isinya", "Lukenya", "Tala", "Kibwezi", "Nanyuki", "Nyahururu", "Oljororok", "Nakuru", "Kericho", "Kakamega", "Diani", "Ukunda"];

export type Division = "Homes" | "Schools" | "Interiors" | "Energy" | "Essentials";

export type Company = {
  slug: string;
  name: string;
  division: Division;
  line: string;
  text: string;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  services: { name: string; text: string }[];
};

// Essentials sells building materials, so its address is the shop
export const companyHref = (c: { slug: string }) => (c.slug === "essentials" ? "/shop/" : `/companies/${c.slug}/`);

export const companies: Company[] = [
  {
    slug: "construction",
    name: "Redbay Construction",
    division: "Homes",
    line: "Building resilient structures.",
    text: "Residential construction and development, delivering quality homes built for durability, functionality and modern living.",
    seoTitle: "Home Builders in Nairobi and Across Kenya",
    seoDescription:
      "NCA Category 7 home builders in Nairobi. We build maisonettes, bungalows and villas, plus perimeter walls, roofing and cabro paving across Kenya.",
    intro:
      "We build family homes from the foundation to the final coat of paint: maisonettes, bungalows and villas, built to your approved drawings and priced line by line.",
    services: [
      { name: "New homes", text: "Maisonettes, bungalows and villas, from setting out to handover." },
      { name: "Perimeter walls and gates", text: "Stone and block boundary walls, built straight and ready for gates and fencing." },
      { name: "Roofing and flat roofs", text: "New roofs, re-roofing and waterproofed flat roofs that drain properly." },
      { name: "Cabro paving and external works", text: "Driveways, parking and walkways laid on a compacted, graded base." },
      { name: "Earthworks and backfilling", text: "Site clearing, levelling and backfilling to the levels on your drawings." },
      { name: "Renovations and extensions", text: "Adding rooms or floors, and bringing older homes up to date." },
    ],
  },
  {
    slug: "schools",
    name: "Redbay Schools",
    division: "Schools",
    line: "Building spaces for learning.",
    text: "Developing functional, inspiring and adaptable educational infrastructure for schools and learning institutions.",
    seoTitle: "School Construction and Classroom Builders in Kenya",
    seoDescription:
      "Redbay Schools builds classrooms, school blocks, extensions and upper floors for schools in Kenya, delivered by an NCA Category 7 licensed contractor.",
    intro:
      "Schools need buildings that are safe, durable and easy to maintain. We build new school blocks, add floors and extensions, and finish learning spaces so they stand up to daily use.",
    services: [
      { name: "School buildings", text: "New classroom blocks and school buildings built to approved drawings." },
      { name: "Extensions and upper floors", text: "Adding classrooms or a new floor while the school keeps running." },
      { name: "Finishes for learning spaces", text: "Screeding, plastering, tiling, painting and window grills." },
      { name: "School compounds", text: "Perimeter walls, gates, paving and walkways around the school." },
    ],
  },
  {
    slug: "interiors",
    name: "Redbay Interiors",
    division: "Interiors",
    line: "Finishing with personality and taste.",
    text: "Transforming spaces through thoughtful design, quality finishes and functional interior solutions.",
    seoTitle: "Interior Finishes, Tiling and Epoxy Floors in Nairobi",
    seoDescription:
      "Interior finishes in Nairobi and across Kenya: tiling, epoxy flooring, screeding, plastering, painting and grills for homes, schools and offices.",
    intro:
      "Finishes are what people see and touch every day. We help you choose finishes that suit how a space is used, then install them properly.",
    services: [
      { name: "Floors", text: "Tiling, screeding and seamless epoxy floors for homes, schools and workshops." },
      { name: "Walls", text: "Plastering, painting and feature finishes." },
      { name: "Grills and metalwork", text: "Window and door grills fitted securely and finished to last." },
      { name: "Renovation finishes", text: "Refreshing tired rooms without rebuilding them." },
    ],
  },
  {
    slug: "energy",
    name: "Redbay Energy",
    division: "Energy",
    line: "Powering a sustainable future.",
    text: "Delivering solar and wind energy solutions for homes, institutions and developments.",
    seoTitle: "Solar Packages in Kenya: 1, 3 and 5 kW Systems",
    seoDescription:
      "Solar packages for Kenyan homes and schools: 1, 3 and 5 kW with panels, hybrid inverter and lithium battery, plus Elege wind turbines. Free quote on WhatsApp.",
    intro:
      "Reliable power matters for homes and schools alike. We plan solar and wind systems sized to how much power a building actually uses, from a 1 kW starter system to power for a whole school.",
    services: [
      { name: "Solar for homes", text: "1, 3 and 5 kW systems with panels, a hybrid inverter and lithium batteries, sized to your bill or appliances." },
      { name: "Solar for schools and institutions", text: "Day and boarding loads, water pumping and backup, planned so the system can grow in phases." },
      { name: "Wind turbines", text: "Elege vertical-axis wind turbines, which work in wind from any direction. Paired with solar for steadier power." },
      { name: "Power for new builds", text: "Wiring, roof space and battery room planned into the building from the start, so solar is cheaper to add." },
    ],
  },
  {
    slug: "essentials",
    name: "Redbay Essentials",
    division: "Essentials",
    line: "Building materials, supplied and delivered.",
    text: "Quality building materials for homes and projects: water storage tanks, roofing sheets and chain link fencing.",
    seoTitle: "Water Tanks and Building Materials in Kenya",
    seoDescription:
      "Redbay Essentials supplies water tanks, roofing sheets and chain link in Kenya with free delivery to site. See prices and order on WhatsApp.",
    intro:
      "We supply the materials your build needs: Kentank and Top Tank water tanks, pre-painted roofing sheets cut to your length, and galvanised chain link, all delivered free to your site. Base, installation, plumbing and roof fixing are quoted separately.",
    services: [
      { name: "Water storage tanks", text: "Kentank and Top Tank tanks, supplied to your site." },
      { name: "Roofing sheets", text: "Tile, box and corrugated profiles in gauge 30 and 28, sold per metre and cut to length." },
      { name: "Chain link fencing", text: "Galvanised chain link in 12.5 and 11 gauge, and chicken mesh, 4 to 8 ft high, sold in 16 m rolls." },
      { name: "Free delivery to site", text: "We deliver tanks and sheets to your plot at no extra charge." },
      { name: "Base, tank and tap installation", text: "We build the base, set the tank and fit the taps. Quoted for your site." },
      { name: "Plumbing", text: "Pipework from the tank to where you need water. Quoted for your site." },
    ],
  },
];

export type ProjectPhoto = { file: string; alt: string };

export type Project = {
  name: string;
  place: string;
  division: Division;
  note: string;
  // Projects with photos get their own page at /projects/<slug>/
  slug?: string;
  summary?: string;
  scope?: string[];
  photos?: ProjectPhoto[];
  // Short silent clips in /public/projects/<slug>/video/<file>.mp4, with a <file>.jpg poster
  videos?: { file: string; title: string; portrait?: boolean }[];
  // Closing call to action on the project page
  cta?: { title: string; text: string };
};

// A project that has its own page: a slug, a summary and at least one photo.
export type ProjectWithPage = Project & { slug: string; summary: string; photos: [ProjectPhoto, ...ProjectPhoto[]] };
export const hasPage = (p: Project): p is ProjectWithPage => Boolean(p.slug && p.summary && p.photos?.length);

// Image helpers: every image exists at -1600.webp and -800.webp in /public/<base>
export const imgSrc = (base: string, file: string, w: 800 | 1600) => `${base}/${file}-${w}.webp`;
export const photoSrc = (slug: string, file: string, w: 800 | 1600) => imgSrc(`/projects/${slug}`, file, w);

// Real projects only. Add interiors and energy jobs here as they are documented.
// Projects with photos are listed first.
export const projects: Project[] = [
  {
    name: "Merishaw School",
    place: "Isinya, Kajiado",
    division: "Schools",
    note: "School buildings",
    slug: "merishaw-school",
    cta: {
      title: "Planning a school build?",
      text: "Send us your drawings or brief. We will return an itemised bill of quantities, a phased programme and a fixed quote.",
    },
    summary:
      "Classroom blocks for Merishaw School in Isinya, built around a courtyard, from foundations to the concrete frame, steel roofing and finishes.",
    scope: [
      "Setting out and foundation excavation",
      "Reinforced concrete frame, slabs and corridors",
      "Block walling, plastering and rendering",
      "Steel roof trusses and roofing",
      "Steel balustrades, windows and doors",
      "Painting, courtyard paving and landscaping",
    ],
    photos: [
      { file: "courtyard-walkway", alt: "Merishaw School courtyard with a concrete slab walkway leading between three-storey classroom blocks with red columns" },
      { file: "courtyard-finished", alt: "Finished classroom blocks at Merishaw School with cream walls, red columns and balconies around the courtyard" },
      { file: "courtyard-paving", alt: "Workers laying paving in the Merishaw School courtyard between the finished classroom wings" },
      { file: "rear-facade", alt: "Painted rear wall of a classroom block with a red stair tower and steel roof trusses" },
      { file: "classroom-wing", alt: "Ground-floor classrooms and corridor with steel balustrades and young palms planted outside" },
      { file: "courtyard-roofing", alt: "Courtyard view during construction with steel roof trusses going up and water tanks on site" },
      { file: "three-storey-block", alt: "Three-storey classroom block with decorative wall openings and plumbing pipes ready on site" },
      { file: "steel-roof-trusses", alt: "Rendered classroom block with steel roof trusses and a balcony balustrade on the top floor" },
      { file: "courtyard-plastering", alt: "Classroom wings under scaffolding during plastering around the central courtyard" },
      { file: "wing-scaffolding", alt: "Timber scaffolding along a classroom wing while the walls are plastered" },
      { file: "soffit-plastering", alt: "Plasterers working on the corridor ceiling from steel scaffolding" },
      { file: "foundation-excavation", alt: "Site team excavating foundations for a new block, with the concrete frame behind" },
      { file: "foundation-setting-out", alt: "Foundation setting out with profile boards and pegs as the team digs the footings" },
    ],
  },
  {
    name: "Maisonette",
    place: "Baraka Estate, Nanyuki",
    division: "Homes",
    note: "Full build",
    slug: "nanyuki-baraka-home",
    summary:
      "A mortgage-financed family maisonette in Baraka Estate, Nanyuki, built from walling to the final coat of paint, with tiled floors and a cabro driveway.",
    scope: [
      "Machine-cut stone walling with a reinforced concrete frame",
      "Ground-floor and roof slabs, columned balconies and parapet detailing",
      "Steel windows, doors and black steel balustrades",
      "Internal and external plaster, cornices and painting",
      "Marble-effect floor tiles, tiled entrance steps and cabro driveway",
    ],
    photos: [
      { file: "finished-balconies", alt: "The finished house with columned balconies, black steel balustrades and decorative parapet detailing" },
      { file: "finished-front", alt: "Finished maisonette in Baraka Estate, Nanyuki, with white and grey walls, balconies and a cabro driveway" },
      { file: "finished-driveway", alt: "Side view of the finished home along the cabro-paved driveway and boundary wall" },
      { file: "interior-balcony-room", alt: "Upper-floor room with a full-height steel door opening onto the balcony and marble-effect floor tiles" },
      { file: "interior-tiled-room", alt: "Bright upper-floor room with marble-effect tiles, cornice and painted walls" },
      { file: "interior-living", alt: "Ground-floor living room with full-height steel windows and a ceiling with a recessed border" },
      { file: "walling", alt: "Machine-cut stone walling at ground floor with the slab formwork in place" },
      { file: "walling-openings", alt: "Close view of the stone walling, window openings and beam formwork" },
      { file: "walling-window", alt: "Stone walling around a window opening, with the boundary wall behind" },
      { file: "first-floor-walls", alt: "Ground-floor slab complete and first-floor walls rising" },
      { file: "roof-slab-formwork", alt: "Roof slab formwork and props in place, seen through the gate" },
      { file: "roof-slab-gate-view", alt: "Structure complete to roof level, with the formwork still up" },
      { file: "plastering", alt: "Plasterers rendering the walls between the balcony columns" },
      { file: "plastered-corner", alt: "Plastered corner with balconies, steel balustrades and full-height windows" },
      { file: "plastered-street-view", alt: "The plastered house seen from the road, behind the boundary wall and gate" },
      { file: "painting-start", alt: "Painting under way on the ground floor, with scaffolding still up" },
      { file: "painting-scaffold", alt: "Exterior painting in progress on the balconies and parapets" },
    ],
  },
  {
    name: "Four-bedroom home",
    place: "Lukenya, Machakos",
    division: "Homes",
    note: "Full build",
    slug: "lukenya-four-bedroom",
    summary:
      "A modern four-bedroom home in Lukenya, built from the foundations up, with a stone-clad facade, balconies and steel windows.",
    scope: [
      "Stone foundations and ground-floor slab",
      "Machine-cut stone walling with a reinforced concrete frame",
      "First-floor and roof slabs cast on site",
      "Steel windows, doors and balcony balustrades",
      "External plaster and decorative stone cladding",
    ],
    photos: [
      { file: "finished-stone-cladding", alt: "Four-bedroom house in Lukenya with yellow and charcoal stone cladding in a diagonal pattern, balconies and black steel windows" },
      { file: "plastered-balconies", alt: "The plastered house from the road, with steel balustrades fitted on the balconies" },
      { file: "plastering-from-road", alt: "External plastering in progress, seen over the boundary wall" },
      { file: "plastered-front", alt: "Front of the house after plastering, with grey steel windows fitted" },
      { file: "windows-fitted", alt: "Steel windows and doors fitted before plastering" },
      { file: "walls-from-road", alt: "First-floor walls and parapets going up, seen from outside the boundary wall" },
      { file: "first-floor-walls", alt: "First-floor walling and parapets with the floor slab cast" },
      { file: "slab-pour", alt: "Site team pouring the first-floor slab with a concrete mixer and hoist" },
      { file: "foundations", alt: "Stone foundations being laid inside the walled plot" },
    ],
  },
  {
    name: "5-bedroom maisonette",
    place: "Kibwezi, Makueni",
    division: "Homes",
    note: "Shell, roof and plaster",
    slug: "kibwezi-maisonette",
    summary:
      "A two-storey, five-bedroom home in Kibwezi, Makueni, built from foundations to a hip-and-gable roof in black stone-coated tiles, with plastered outside walls.",
    scope: [
      "Setting out and machine-cut stone foundation walling",
      "Reinforced concrete columns, beams and first-floor slab",
      "Stone walling to both floors, with balconies and a covered veranda",
      "Timber roof trusses and battens for a hip-and-gable roof",
      "Black stone-coated roof tiles with white fascia boards",
      "External plastering",
    ],
    photos: [
      { file: "finished-roof-front", alt: "Two-storey maisonette in Kibwezi with a black stone-coated tile roof, white fascia boards and plastered walls" },
      { file: "gable-front", alt: "Front gable and first-floor balcony of the Kibwezi home under its new tiled roof" },
      { file: "rear-plastered", alt: "Rear of the house with plastered walls, two roof levels and a first-floor terrace" },
      { file: "roof-tiles", alt: "Close view of the black stone-coated tiles on the main and lower roofs" },
      { file: "roof-battens", alt: "Timber roof trusses and battens fixed over the first-floor walls before tiling" },
      { file: "fascia-boards", alt: "Roof structure with white fascia boards fitted along the eaves" },
      { file: "first-floor-walling", alt: "Stone walls rising to the first floor, with column steel ready for the next pour" },
      { file: "ground-floor-frame", alt: "Ground floor with concrete columns, beams and stone walling, and the veranda taking shape" },
      { file: "two-storey-shell", alt: "The two-storey shell after the formwork was struck, with the first-floor walls complete" },
      { file: "foundation-walling", alt: "Mason laying the first courses of machine-cut stone foundation walling to a string line" },
      { file: "slab-formwork", alt: "Timber formwork for the ground-floor beams, set out over the stone walls" },
    ],
  },
  {
    name: "Bungalow",
    place: "Oljororok, Nyahururu",
    division: "Homes",
    note: "Shell works",
    slug: "oljororok-bungalow",
    summary:
      "Shell works for a bungalow in Oljororok, Nyahururu: slab, block walls, ring beam, timber roof and yellow stone cladding.",
    scope: [
      "Foundations and ground-floor slab",
      "Block walling with reinforced concrete columns",
      "Ring beam cast over the walls",
      "Timber roof structure and roofing",
      "Yellow stone cladding, external plaster and steel windows",
    ],
    photos: [
      { file: "plastered-stone-cladding", alt: "Bungalow in Oljororok, Nyahururu, with external plaster, yellow stone cladding, steel windows and a stone-columned porch" },
      { file: "roofing-cladding", alt: "Roof structure on and yellow stone cladding going up around the windows and entrance" },
      { file: "roof-timbers", alt: "Timber roof rafters going up over the walls, with yellow stone corner columns" },
      { file: "ring-beam-walling", alt: "Ring beam formwork along the top of the walls while masons lay yellow stone cladding" },
      { file: "ring-beam-formwork", alt: "Site team fixing the ring beam formwork on top of the block walls" },
      { file: "walling-columns", alt: "Block walls and reinforced concrete columns rising, with column formwork in place" },
      { file: "foundation-slab", alt: "Ground-floor slab cast, with wall lines marked and column starter bars in place" },
    ],
  },
  {
    name: "Two-storey home",
    place: "Kamulu, Nairobi",
    division: "Homes",
    note: "Roofing and shell",
    slug: "kamulu-roofing-shell",
    summary:
      "Shell works and roofing for a two-storey family home in Kamulu, with a machine-cut stone ground floor, balconies and a red stone-coated tile roof.",
    scope: [
      "Machine-cut stone walling on the ground floor",
      "Block walling on the upper floor with concrete slabs and balconies",
      "Timber roof structure with hips and gables",
      "Red stone-coated roofing tiles",
      "Timber fascia boards around the roof",
    ],
    photos: [
      { file: "front-corner", alt: "Two-storey home in Kamulu with a red stone-coated tile roof and stone ground floor" },
      { file: "front-full", alt: "Front of the Kamulu home showing the hipped roof, gables and upper-floor balconies" },
      { file: "rear-corner", alt: "Rear corner of the two-storey shell with the red tiled roof complete" },
      { file: "gable-balconies", alt: "Timber gable and balconies on the upper floor of the Kamulu home" },
      { file: "side-view", alt: "Side view of the Kamulu home showing the stone and block walling" },
    ],
  },
  {
    name: "Two-storey home",
    place: "Kericho",
    division: "Homes",
    note: "Roofing",
    slug: "kericho-roofing",
    summary:
      "Steel roof structure and red stone-coated tile roofing for a two-storey stone and block home in Kericho, with hips, gables and a rounded corner bay.",
    scope: [
      "Steel roof trusses over a hipped and gabled roof",
      "Painted steel purlins and roof battens",
      "Red stone-coated roofing tiles, laid in stages",
      "Grey flashings and trims at gables and eaves",
    ],
    photos: [
      { file: "finished-roof", alt: "Two-storey stone and block home in Kericho with a finished red tile roof and grey gable trims" },
      { file: "steel-trusses", alt: "Steel roof trusses fixed over the walls of a two-storey home in Kericho, with a roofer on the scaffold" },
      { file: "purlins-front", alt: "Green-painted steel purlins laid across the roof trusses of the Kericho home behind a stone boundary wall" },
      { file: "purlins-corner", alt: "Rounded corner bay of the Kericho home with the steel roof structure and purlins in place" },
      { file: "tiling-in-progress", alt: "Red roofing tiles being laid on the Kericho home, with battens fixed on the lower roof slopes" },
      { file: "gable-tiles", alt: "Gable ends and tiled roof of the Kericho home, with roofing tiles stacked ready to lay" },
    ],
  },
  {
    name: "Bungalow",
    place: "Tala, Kangundo",
    division: "Homes",
    note: "Shell and roofing",
    slug: "tala-bungalow-shell",
    summary:
      "Shell works for a family bungalow in Tala, Kangundo: stone foundation, block walls, ring beam, steel roof trusses and grey stone-coated tiles.",
    scope: [
      "Machine-cut stone foundation walling",
      "Block walling with a reinforced concrete ring beam",
      "Steel roof trusses with timber battens",
      "Grey stone-coated roofing tiles with hips and fascia boards",
      "Steel windows with grills",
      "External plastering",
    ],
    photos: [
      { file: "finished-roof", alt: "Bungalow in Tala, Kangundo with a grey stone-coated tile hipped roof and steel windows being fitted" },
      { file: "roof-side", alt: "Side view of the Tala bungalow with its finished hipped roof while the walls are plastered" },
      { file: "plastering", alt: "Plasterer working on the outside wall of the Tala bungalow beside the new boundary wall columns" },
      { file: "rear-wall", alt: "Plastered rear wall of the bungalow with steel-framed windows and the stone foundation below" },
      { file: "roof-trusses", alt: "Steel roof trusses and timber battens fixed over the block walls of the bungalow" },
      { file: "roof-battens", alt: "Roofing team fixing timber battens across the steel trusses of the hipped roof" },
      { file: "steel-trusses", alt: "Steel roof trusses being raised onto the ring beam of the Tala bungalow" },
      { file: "ring-beam", alt: "Ring beam formwork along the top of the block walls with a column being set in place" },
    ],
  },
  {
    name: "Maisonette",
    place: "Diani, Kwale",
    division: "Homes",
    note: "Coastal maisonette",
    slug: "diani-maisonette",
    summary:
      "A five-bedroom coastal maisonette between Ukunda and Diani, with coral stone cladding, smoked glass balconies and timber pergolas on the roof.",
    scope: [
      "Coral stone cladding on the main facade",
      "Frameless smoked glass balustrades on the balconies and roof",
      "Stainless steel railings on the ground-floor veranda",
      "Aluminium sliding doors and windows",
      "Treated hardwood pergolas with clear roofing sheets",
      "Rooftop terrace",
    ],
    photos: [
      { file: "front-pergolas", alt: "Coastal maisonette in Diani with coral stone cladding, a smoked glass balcony and timber pergolas on the roof" },
      { file: "balcony-pergola", alt: "Hardwood pergola with clear roofing over the upper balcony and frameless glass balustrade" },
      { file: "garden-facade", alt: "Garden side of the Diani maisonette with a stone-clad veranda, sliding doors and steel railings" },
      { file: "rooftop-pergola", alt: "Team fixing the rooftop pergola on the Diani maisonette above the glass-fronted balcony" },
      { file: "street-view", alt: "Diani maisonette seen from the street with its rooftop pergola above the boundary wall and gate" },
      { file: "timber-treatment", alt: "Carpenter sanding and treating hardwood pergola beams on site before fixing" },
    ],
  },
  {
    name: "Thatched gazebo",
    place: "Diani, Kwale",
    division: "Interiors",
    note: "Outdoor gazebo",
    slug: "diani-gazebo",
    cta: {
      title: "Want a gazebo like this?",
      text: "Send us your plot location and how you want to use the space. We will design it with you and give you a fixed quote.",
    },
    summary:
      "A traditional makuti-thatched gazebo in Diani on concrete columns and a raised coral stone base, with built-in wiring, low walls and a tiled floor.",
    scope: [
      "Raised coral stone base and concrete floor slab",
      "Concrete columns and low surrounding walls",
      "Treated pole roof frame with rafters and battens",
      "Makuti (palm leaf) thatch roof",
      "Electrical conduits and sockets chased into the walls",
      "Plastering, white paint and floor tiling",
    ],
    photos: [
      { file: "finished", alt: "Finished makuti-thatched gazebo in Diani with white walls, columns and a tiled floor" },
      { file: "finished-angle", alt: "Thatched gazebo seen from the front, with white columns and low walls under the deep makuti roof" },
      { file: "painting-tiling", alt: "Gazebo walls painted white while the floor tiles are laid under the new thatch" },
      { file: "thatching", alt: "Makuti thatch going onto the pole roof frame of the Diani gazebo" },
      { file: "wiring", alt: "Electrical conduits and socket boxes chased into the gazebo wall before plastering" },
      { file: "rafters", alt: "Pole rafters fixed to the ring beam as the first thatch goes on" },
      { file: "pole-frame", alt: "Pole roof frame of the gazebo taking shape over the concrete columns" },
      { file: "frame-start", alt: "First roof poles set on the columns of the gazebo next to the main house" },
    ],
  },
  {
    name: "Family bungalow",
    place: "Kakamega",
    division: "Homes",
    note: "Full build",
    slug: "kakamega-bungalow",
    summary:
      "A family bungalow in Kakamega built from setting out to a finished hipped roof, with block walls, a front veranda, steel windows and a solar water heater.",
    scope: [
      "Setting out and foundation excavation",
      "Stone foundation and block walling with a ring beam",
      "Treated timber roof trusses and battens",
      "Dark stone-coated roofing tiles with hips and fascia boards",
      "Steel windows and doors with grills",
      "Plastering and a solar water heater on the roof",
    ],
    photos: [
      { file: "finished-front", alt: "Finished family bungalow in Kakamega with a dark tiled hipped roof, steel windows and a solar panel" },
      { file: "roof-complete", alt: "Bungalow in Kakamega with the roof tiles complete and the walls ready for plastering" },
      { file: "roof-battens", alt: "Roofing team fixing battens over the timber trusses of the bungalow" },
      { file: "roof-trusses", alt: "Timber roof trusses going up over the block walls at dusk, seen across a maize field" },
      { file: "walls-ring-beam", alt: "Block walls and concrete ring beam at a corner of the bungalow, with the first truss in place" },
      { file: "foundation-excavation", alt: "Site team digging the foundation trenches for the Kakamega bungalow" },
      { file: "setting-out", alt: "Foundation lines marked out on the ground as the trenches are excavated" },
    ],
  },
  {
    name: "Office interiors",
    place: "Cyber 1, Nairobi",
    division: "Interiors",
    note: "Reception redecoration",
    slug: "cyber1-office-interiors",
    cta: {
      title: "Refreshing your office?",
      text: "Send us a few photos of the space. We will suggest colours and finishes and give you a fixed quote. We can work evenings and weekends so your office keeps running.",
    },
    summary:
      "Redecoration of the reception and waiting area at Cyber 1's Nairobi offices: navy feature walls, painted ceiling bulkheads and fresh white walls and ceilings.",
    scope: [
      "Navy feature walls behind the reception and around the arched doorway",
      "Ceiling bulkheads and beams painted to match the feature walls",
      "White emulsion on walls, ceilings, display niches and the oval ceiling feature",
      "Surface preparation, masking and protection of furniture and floors",
    ],
    photos: [
      { file: "reception-feature-wall", alt: "Reception at Cyber 1 offices with a navy feature wall, a white display niche and an oval ceiling feature with warm lighting" },
      { file: "navy-wall-arch", alt: "Navy feature wall with an arched doorway leading to the office corridor" },
      { file: "reception-ceiling", alt: "Curved ceiling bulkheads painted navy above the reception, with a mosaic glass pendant light" },
      { file: "waiting-area", alt: "Waiting area with a navy wall strip, freshly painted white walls and a timber-effect grid ceiling" },
      { file: "window-view", alt: "Reception counter by full-height windows, under a curved ceiling with pendant lights" },
      { file: "entrance-ceiling", alt: "Office entrance with timber double doors under a timber-effect grid ceiling and a navy bulkhead" },
    ],
  },
  {
    name: "SACCO head office",
    place: "Nairobi",
    division: "Interiors",
    note: "Office fit-out",
    slug: "sacco-office-nairobi",
    cta: {
      title: "Renovating an office?",
      text: "Send us your floor plan or a few photos of the space. We will plan the layout with you and give you a fixed quote. We can work evenings and weekends so your office keeps running.",
    },
    summary:
      "Office renovation for a SACCO head office in Nairobi: glass partitions, a boardroom, private offices, gypsum ceilings with LED lighting and a reception.",
    scope: [
      "Steel-framed glass partitions with frosted film and timber-finish panels",
      "Glass-fronted boardroom with feature wall cladding",
      "Private offices, training room and reception counter",
      "Gypsum bulkhead ceilings with recessed and linear LED lighting",
      "Built-in timber-finish cabinetry",
      "Wall painting with branded stripe detailing",
    ],
    photos: [
      { file: "reception", alt: "Renovated SACCO office in Nairobi with a reception counter, glass boardroom and partitioned offices" },
      { file: "boardroom-glass", alt: "Glass-fronted boardroom with frosted film, a glass door and timber feature cladding inside" },
      { file: "boardroom", alt: "Boardroom with a round table, mesh chairs and staggered timber-finish wall cladding" },
      { file: "open-office", alt: "Open office area with blue stripe detailing, frosted glass doors and recessed ceiling lights" },
      { file: "office-windows", alt: "Office wall with large windows, blue stripe band and recessed downlights" },
      { file: "private-office", alt: "Private office inside steel-framed frosted glass and timber-panel partitions" },
      { file: "partition-offices", alt: "Partitioned offices with frosted glass, timber-finish panels and a glazed door" },
      { file: "training-room", alt: "Training room with a gypsum bulkhead ceiling, linear LED lights and cove lighting" },
      { file: "cabinetry", alt: "Carpenters fitting built-in timber-finish cabinets in an office" },
      { file: "partition-install", alt: "Steel partition frames being installed across the office floor during the renovation" },
      { file: "ceiling-lighting", alt: "Painter finishing walls under a new gypsum ceiling with linear LED lights" },
    ],
  },
  {
    name: "Home interiors",
    place: "Nakuru",
    division: "Interiors",
    note: "Interior finishes",
    slug: "nakuru-interiors",
    summary:
      "Interior finishes for a home in Nakuru: a fluted wood and marble-effect TV wall, tray ceiling, pendant lights and a fitted kitchen with granite tops.",
    scope: [
      "Feature TV wall with fluted wood panels and marble-effect board",
      "Tray ceiling with cornice and chandelier",
      "Wall lights and pendant lights over the kitchen counter",
      "Fitted kitchen with granite worktops, built-in oven, hob and hood",
      "Floor tiling and wall painting",
    ],
    photos: [
      { file: "living-room", alt: "Living room in Nakuru with a fluted wood feature wall, tray ceiling and brass chandelier" },
      { file: "feature-wall", alt: "Feature TV wall with marble-effect panel, fluted wood slats and wall lights" },
      { file: "pendant-lights", alt: "Cage pendant lights over the living area with the feature wall and TV unit behind" },
      { file: "living-to-kitchen", alt: "Living room opening onto the kitchen through a serving counter with granite top" },
      { file: "kitchen", alt: "Fitted kitchen with granite worktops, gas hob, white and wood-finish cabinets and pendant lights" },
      { file: "kitchen-oven", alt: "Kitchen wall with built-in oven, hob, cooker hood and two-tone cabinets" },
      { file: "kitchen-side", alt: "Kitchen seen through the serving opening, with wood-finish wall units, cage pendants and a tiled splashback" },
      { file: "tv-unit", alt: "TV unit with wood top below the marble-effect panel, beside full-length curtains and a wall light" },
    ],
  },
  {
    name: "Home interiors",
    place: "Ukunda, Kwale",
    division: "Interiors",
    note: "Interior finishes",
    slug: "ukunda-interiors",
    summary:
      "Interior finishes for an open-plan family home in Ukunda: a feature TV wall, tray ceilings with concealed lighting, and polished floor tiling throughout.",
    scope: [
      "Feature TV wall with marble-effect panels, fluted slat panels and lit display shelves",
      "Tray ceilings with concealed LED strip lighting and downlights",
      "Large-format polished floor tiles with matching skirting",
      "Wall painting throughout the living and dining areas",
    ],
    photos: [
      { file: "living-room", alt: "Open-plan living room in Ukunda with a fluted wood and marble-effect feature TV wall, tray ceiling and polished tiles" },
      { file: "feature-wall", alt: "Feature TV wall with marble-effect panels, fluted slat panels and lit display shelves" },
      { file: "feature-wall-side", alt: "Side view of the feature wall beside painted walls, artwork and sliding windows" },
      { file: "living-to-kitchen", alt: "Living area opening onto the staircase with step lights and the kitchen beyond" },
      { file: "open-plan", alt: "Open-plan room with a column, tray ceiling with downlights and polished floor tiles" },
      { file: "entrance-detail", alt: "Painted wall, timber double doors and artwork in the living area" },
      { file: "dining-curtains", alt: "Dining area framed by a painted archway, with full-height curtains, downlights and the feature wall" },
      { file: "dining-to-kitchen", alt: "Dining area with a round column, artwork and a view through to the kitchen" },
      { file: "archway-view", alt: "View through a painted archway into a bright room with sliding windows and a tray ceiling" },
    ],
  },
  {
    name: "Two-storey family home",
    place: "Kikuyu, Kiambu",
    division: "Homes",
    note: "Shell works",
    slug: "kikuyu-house",
    summary:
      "Shell works for a two-storey family home in Kikuyu: concrete frame, walls, flat roof slabs, a stair tower and wide balconies with steel balustrades.",
    scope: [
      "Reinforced concrete frame, columns and floor slabs",
      "Walling and flat roof slabs with deep overhangs",
      "Stair tower with tall vertical windows and a raised water tank",
      "Balconies with decorative steel balustrades",
      "Steel windows and doors fitted, external render under way",
    ],
    photos: [
      { file: "front", alt: "Two-storey house in Kikuyu at shell stage with balconies, steel balustrades and timber scaffolding" },
      { file: "front-corner", alt: "Corner view of the Kikuyu house showing the balcony, steel windows and rendered walls" },
      { file: "rear", alt: "Rear of the house with the stair tower, tall windows and a long upper balcony" },
      { file: "rear-balcony", alt: "Upper balcony with decorative steel balustrade above the ground-floor veranda" },
      { file: "stair-tower", alt: "Stair tower with tall vertical windows and a water tank on the roof" },
      { file: "rear-render", alt: "Rear of the Kikuyu house with the rendered stair tower, tall windows and a balcony with a decorative steel balustrade" },
      { file: "side-wall-tank", alt: "Side of the Kikuyu house with the block perimeter wall going up, a ground water tank and the upper balcony" },
    ],
  },
  {
    name: "Perimeter wall",
    place: "Nanyuki, Laikipia",
    division: "Homes",
    note: "Perimeter wall",
    slug: "nanyuki-perimeter-wall",
    cta: {
      title: "Need a perimeter wall?",
      text: "Tell us the length of your boundary and the site location. We will measure it and give you a fixed price per running metre.",
    },
    summary:
      "A complete perimeter wall in Nanyuki, from trench to finish: stone walling with concrete columns, plastered and painted, with coping and a steel gate.",
    scope: [
      "Trench excavation for the foundation",
      "Machine-cut stone walling with reinforced concrete columns",
      "Plaster and paint on the outer face",
      "Coping along the top of the wall",
      "Steel sliding gate with pedestrian door",
    ],
    photos: [
      { file: "finished-gate", alt: "Finished grey perimeter wall in Nanyuki with a dark green steel gate and coping on top" },
      { file: "finished-wall", alt: "Plastered and painted perimeter wall in Nanyuki running either side of the steel gate" },
      { file: "finished-run", alt: "Long run of the finished Nanyuki perimeter wall, plastered and painted grey with coping on top" },
      { file: "finished-corner", alt: "Corner of the finished Nanyuki perimeter wall with coping and weep holes along the base" },
      { file: "column-gap", alt: "Stone wall panels either side of a reinforced column ready to be cast" },
      { file: "walling-panels", alt: "Machine-cut stone wall panels going up between the column positions" },
      { file: "walling-team", alt: "Masons laying stone courses along the Nanyuki boundary with column steel standing up" },
      { file: "stone-delivery", alt: "Worker wheeling machine-cut stone to the masons building the wall" },
      { file: "trench", alt: "Foundation trench dug along the boundary line beside the old fence and gate" },
    ],
    videos: [
      { file: "walling", title: "Stone panels going up between the column steel", portrait: true },
      { file: "finished-corner", title: "The finished wall: plaster, paint, coping and weep holes", portrait: true },
      { file: "finished-run", title: "A long run of the finished wall" },
    ],
  },
  {
    name: "Perimeter wall",
    place: "Karen, Nairobi",
    division: "Homes",
    note: "Perimeter wall",
    slug: "karen-perimeter-wall",
    cta: {
      title: "Need a perimeter wall?",
      text: "Tell us the length of your boundary and the site location. We will measure it and give you a fixed price per running metre.",
    },
    summary:
      "A long boundary wall in Karen on reinforced concrete columns and a machine-cut stone foundation, built in block walling with columns cast in place.",
    scope: [
      "Setting out with profile boards and string lines",
      "Trench excavation and concrete strip footing",
      "Reinforced concrete columns at regular spacing",
      "Machine-cut stone foundation courses",
      "Block walling between the columns",
      "Columns cast in formwork, ready for a ring beam and coping",
    ],
    photos: [
      { file: "finished-panels", alt: "Block perimeter wall in Karen with reinforced concrete columns between the panels" },
      { file: "wall-run", alt: "Long run of the Karen perimeter wall with column steel left for the ring beam" },
      { file: "column-casting", alt: "Columns cast in plywood formwork along the block wall in Karen" },
      { file: "column-formwork", alt: "Formwork on the concrete columns of the boundary wall while a worker waters the concrete" },
      { file: "stone-foundation", alt: "Machine-cut stone foundation laid in the trench with column steel rising through it" },
      { file: "foundation-courses", alt: "Mortared stone foundation courses in the trench beside a column cage" },
      { file: "foundation-trench-stone", alt: "Masons laying foundation stone along the string line in the trench" },
      { file: "column-cages", alt: "Steel column cages set out along the excavated trench for the Karen wall" },
    ],
  },
  {
    name: "Perimeter wall",
    place: "Kikuyu, Kiambu",
    division: "Homes",
    note: "Perimeter wall",
    slug: "kikuyu-perimeter-wall",
    cta: {
      title: "Need a perimeter wall?",
      text: "Tell us the length of your boundary and the site location. We will measure it and give you a fixed quote.",
    },
    summary:
      "A machine-cut stone perimeter wall for a home in Kikuyu, built on trench foundations with a stone base, a damp-proof layer and concrete columns.",
    scope: [
      "Trench excavation set out with string lines",
      "Concrete strip footing in the trench",
      "Hardcore stone foundation courses",
      "Damp-proof membrane above the foundation",
      "Machine-cut stone walling with concrete columns",
    ],
    photos: [
      { file: "wall-length", alt: "Finished section of machine-cut stone perimeter wall beside the house in Kikuyu" },
      { file: "wall-corner", alt: "Long run of the stone perimeter wall with concrete columns and the neighbouring wall" },
      { file: "stone-foundation", alt: "Stone foundation courses laid in the trench along the boundary line" },
      { file: "foundation-courses", alt: "Mortared stone foundation courses rising out of the trench" },
      { file: "trench-concrete", alt: "Concrete strip footing in the excavated trench with string lines for alignment" },
      { file: "trench-excavation", alt: "Site team excavating the foundation trench for the perimeter wall" },
    ],
  },
];

// Same wording as the company profile. Keep the two in step.
export const vision = "To be East Africa’s most trusted development group for precise, accountable delivery.";
export const mission = "To deliver safe, well-built structures through disciplined planning, honest costing and hands-on supervision.";
export const values = [
  { name: "Precision", text: "Accurate measurement, clear scopes and work built to drawing." },
  { name: "Accountability", text: "One point of responsibility, open reporting and honest costs." },
  { name: "Safety", text: "Every worker goes home safe. Every structure is built to last." },
  { name: "Integrity", text: "Fair dealing with clients, suppliers, workers and communities." },
];

export const approach = [
  { name: "Quality and durability", text: "Materials and workmanship chosen to last, checked at every stage." },
  { name: "Thoughtful design", text: "Spaces planned around how families, pupils and teachers will use them." },
  { name: "Responsible development", text: "Licensed, insured and built to the approved drawings." },
  { name: "Professional project delivery", text: "A clear quote, an agreed timeline and supervision on every site." },
  { name: "Long-term value", text: "Buildings that keep serving the people in them for generations." },
];

// A real sequence, so these are numbered on the page
export const steps = [
  { name: "Site visit and brief", text: "We walk the site, read your plans and agree what is being built." },
  { name: "Bill of quantities", text: "Every item measured and priced, so you can see where the money goes." },
  { name: "Fixed quotation", text: "One clear total, with the scope, timeline and payment stages written down." },
  { name: "Build and supervise", text: "Our team and trusted tradespeople build, with supervision on site." },
  { name: "Inspection and handover", text: "We walk through the finished work with you and fix what needs fixing." },
];

// How an energy job runs
export const energySteps = [
  { name: "Your power use", text: "We look at your bills or list your appliances, and agree what must keep running in a blackout." },
  { name: "Site check", text: "We check the roof, shade, direction and, for wind, how exposed the site is." },
  { name: "Design and quote", text: "Panel, inverter and battery sizes, with materials and labour priced separately." },
  { name: "Installation", text: "Fitted, earthed and wired with breakers on every circuit, by an EPRA-licensed solar technician." },
  { name: "Testing and handover", text: "We test the system with you, show you the app or display, and explain basic care." },
] as const;

export const faqs = [
  {
    q: "What do you build?",
    a: "Family homes, from bungalows to maisonettes, school buildings, perimeter walls and outdoor structures such as gazebos. Redbay Interiors fits out homes and offices, and Redbay Energy installs solar and wind power. We also offer specialised services: architectural and structural drawings, bills of quantities, waterproofing, roofing, site setup, project management, site audits and inspections, and property maintenance.",
  },
  {
    q: "Where in Kenya do you work?",
    a: "We are based in Ruaraka, Nairobi. We have built in Nairobi (including Karen and Kamulu), Kiambu (Kikuyu), Machakos (Lukenya and Tala), Makueni (Kibwezi), Kajiado (Isinya), Laikipia (Nanyuki), Nyandarua (Oljororok, Nyahururu), Nakuru, Kakamega and Kwale (Diani and Ukunda). Tell us where your site is and we will confirm.",
  },
  {
    q: "Are you a licensed contractor?",
    a: "Yes. Redbay Construction Ltd is registered with the National Construction Authority (NCA) as a Category 7 contractor.",
  },
  {
    q: "Are your projects insured?",
    a: "Yes. We hold Contractor’s All Risk insurance on our projects.",
  },
  {
    q: "How do you price a project?",
    a: "We measure the work into an itemised bill of quantities, then give you one fixed quotation with the scope, timeline and payment stages written down. Redbay is not VAT-registered, so no VAT is added to our prices.",
  },
  {
    q: "How much does a perimeter wall cost?",
    a: `${WALL_RATE_RANGE} per running metre, depending on the specification, for a wall 2.4 metres high on a foundation 0.8 metres deep. No VAT is added. The gate is priced separately. Our perimeter wall calculator gives an instant estimate, and we confirm the exact rate after seeing the site.`,
  },
  {
    q: "What should I send to get a quote?",
    a: "Your drawings if you have them, the site location, a few photos of the site, and when you would like to start. If you do not have drawings yet, tell us what you want to build and we will advise on next steps.",
  },
  {
    q: "Do you build from my architect’s drawings?",
    a: "Yes. We build to the approved drawings and work with your architect and engineer during construction. If you are still choosing a design, our home designs page shows concept designs we can build for you, adapted to your plot and budget.",
  },
  {
    q: "Can I build in phases?",
    a: "Yes. Many clients build the foundation, walls and roof first and do the finishes later, as funds allow. We price each phase separately in the bill of quantities and plan the order of work so each stage is protected from the weather and nothing has to be broken out later.",
  },
  {
    q: "Can you do only part of a project?",
    a: "Yes. As well as complete builds, we take on parts of a project: shell and roofing works only, finishes and interiors only, or a perimeter wall on its own.",
  },
  {
    q: "Do you renovate offices?",
    a: "Yes. Redbay Interiors fits out offices with glass partitions, boardrooms, suspended ceilings and LED lighting, built-in cabinets and painting. We can work in the evenings and at weekends, so your office keeps running during the renovation.",
  },
];
