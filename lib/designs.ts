// Home designs (3D renders, not completed buildings): client-commissioned, or plans Redbay has bought.
// Every page and card labels them as concept designs. Clients are not named.
// Descriptions only state what is visible in the renders or the plans.
import type { ProjectPhoto } from "@/lib/site";
import type { NonEmpty } from "@/lib/utils";
import { tiers } from "@/lib/house-cost";

export type Design = {
  slug: string;
  name: string;
  style: string;
  summary: string;
  features: string[];
  photos: NonEmpty<ProjectPhoto>;
  source?: "client" | "inspiration" | "redbay"; // defaults to client; inspiration = an outside design we can build a version of; redbay = our own concept design
  size?: string; // overall size from the plans
  floors?: { heading: string; rooms: string[] }[]; // the layout, described in words (plans are not shown)
  interiorsFrom?: number; // index of the first interior render; these also show on the Interiors page as inspiration
  bedrooms: number;
  storeys: number;
  area: number; // m² under the roof, rooms only (not verandas, terraces or open parking)
  areaEstimated?: true; // area worked out from the renders, not from plans
  finish?: "luxury"; // priced at the luxury rate; otherwise the standard rate
};

// Guide price for the building: floor area times the lowest rate of its finish (lib/house-cost.ts)
export const designPrice = (d: Design) => d.area * (d.finish === "luxury" ? tiers[2].low : tiers[1].low);
export const millions = (n: number) => `KSh ${(Math.round(n / 10_000) / 100).toLocaleString("en-KE")}m`;
export const designFacts = (d: Design) =>
  [`${d.bedrooms} bed`, d.storeys === 1 ? "Bungalow" : `${d.storeys} storeys`, `${d.area} m²`].join(" · ");

// Photo descriptions with the bedroom count and size added, so image search and AI answers can match "4 bedroom round house" and similar
export const designPhotos = (d: Design): NonEmpty<ProjectPhoto> =>
  d.photos.map((ph) => ({ ...ph, alt: `${ph.alt} (${d.name}: ${d.bedrooms}-bedroom ${d.storeys === 1 ? "bungalow" : `${d.storeys}-storey house`} design, about ${d.area} m²)` })) as unknown as NonEmpty<ProjectPhoto>;

// Photos are numbered 1, 2, 3... in the design's folder. Every design needs at least one.
const shots = ([first, ...rest]: NonEmpty<string>): NonEmpty<ProjectPhoto> => [
  { file: "1", alt: first },
  ...rest.map((alt, i) => ({ file: String(i + 2), alt })),
];

export const designs: Design[] = [
  {
    slug: "butterfly-roof-bungalow",
    bedrooms: 3, storeys: 1, area: 165,
    name: "Butterfly-Roof Bungalow",
    style: "Single-storey modern home under a V-shaped butterfly roof",
    summary:
      "A three-bedroom modern bungalow under a V-shaped butterfly roof, with high windows for light, a stone entrance porch and a master suite at the back.",
    source: "redbay",
    features: [
      "Butterfly roof: two wings slope down to one central gutter, so the house looks low and wide from the street",
      "High windows under the roof on every side bring in daylight and let hot air out, so rooms stay bright and cool",
      "Rainwater runs from the central gutter down one enclosed pipe into a tank at the back, with no gutters hanging over the windows",
      "Stone entrance porch with a timber front door, glass side panels, downlights and wide stone steps",
      "One straight bedroom corridor off the entrance hall, so bedrooms stay quiet and away from visitors",
      "Master suite at the back, through a walk-through wardrobe to its own en-suite",
      "Visitors' toilet just inside the front door, so guests never pass the bedrooms",
      "Dining and family area opens through sliding glass doors onto a covered back verandah",
      "Kitchen open to the dining area over a counter, plus a back kitchen and store with its own side door",
      "White render with natural stone panels, charcoal windows and a timber-lined roof edge with downlights",
    ],
    floors: [
      {
        heading: "Ground floor",
        rooms: [
          "Stone entrance porch and steps",
          "Entrance hall",
          "Visitors' toilet",
          "Living room",
          "Dining and family area, with sliding doors to the back verandah",
          "Kitchen, open to the dining area over a counter",
          "Back kitchen and store, with a side door",
          "Bedroom corridor",
          "Master bedroom with a walk-through wardrobe",
          "Master en-suite",
          "Bedroom 2",
          "Bedroom 3",
          "Shared bathroom",
          "Covered back verandah",
        ],
      },
      {
        heading: "Roof and water",
        rooms: ["V-shaped butterfly roof with one central gutter", "Enclosed downpipes front and back", "Rainwater tank at the back on a stone base"],
      },
    ],
    photos: shots([
      "Front of a white single-storey bungalow with a V-shaped butterfly roof, high windows under the roof, natural stone panels and a timber front door in a recessed stone porch",
      "Back of the butterfly-roof bungalow with a covered verandah, sliding glass doors, stone panels and a green rainwater tank fed from the central gutter",
      "Kitchen and living side of the bungalow with high strip windows, a large sliding window, a kitchen window and a side door to the back kitchen",
      "Bedroom side of the bungalow with high strip windows, two bedroom windows, a narrow corridor window and a dark stone plinth",
    ]),
  },
  {
    slug: "courtyard-atrium-maisonette",
    bedrooms: 3, storeys: 2, area: 227,
    name: "Courtyard Atrium Maisonette",
    style: "Two-storey family home built around an open courtyard",
    summary:
      "A three-bedroom maisonette built around an open-air courtyard, every bedroom en-suite, with a family TV room and study upstairs and a master balcony.",
    source: "redbay",
    features: [
      "Open-air courtyard at the heart of the house, with a water feature and sliding glass doors onto it",
      "Three bedrooms, all en-suite, including a ground-floor guest bedroom for visiting parents",
      "Master suite upstairs with a walk-in wardrobe, en-suite and a balcony over the back garden",
      "Kitchen open to the dining area over a counter table, plus a closed back kitchen and store for heavy cooking",
      "Family TV room and a study upstairs, off a gallery that looks down into the courtyard",
      "Solid outer walls with the big glass facing the courtyard and back garden, for security and privacy",
      "Louvred roof vent over the stairs lets hot air out, so the house stays cooler",
      "White and soft-blue plaster, black-framed windows, a timber front door in a recessed porch and a dark stone plinth",
    ],
    floors: [
      {
        heading: "Ground floor",
        rooms: [
          "Recessed entrance porch with a timber front door",
          "Entrance lobby",
          "Visitors' toilet",
          "Sitting room",
          "Dining area, with sliding doors to the back verandah",
          "Kitchen, open to the dining area over a counter table",
          "Back kitchen and store, with a service door to the drying yard",
          "Guest bedroom, en-suite",
          "Open-air courtyard with a water feature",
          "Covered back verandah on three columns",
        ],
      },
      {
        heading: "First floor",
        rooms: [
          "Gallery around the courtyard",
          "Master bedroom with a walk-in wardrobe",
          "Master en-suite",
          "Master balcony over the verandah",
          "Bedroom 2, en-suite",
          "Family TV room",
          "Study",
        ],
      },
      {
        heading: "Roof",
        rooms: ["Flat roof behind a parapet, with room for solar panels", "Louvred vent over the stairs", "Water tanks kept off the roof, screened in the back garden"],
      },
    ],
    photos: shots([
      "Front of a white and soft-blue two-storey maisonette with a recessed porch, timber front door, black-framed windows and dark stone steps",
      "Back of the maisonette with a covered verandah on white columns, sliding glass doors and a first-floor balcony with a black steel railing",
      "Side of the maisonette with black-framed windows on both floors, a white band between the floors and the verandah and balcony at the corner",
      "Other side of the maisonette with large and small black-framed windows, a stone plinth and the verandah columns at the back",
    ]),
  },
  {
    slug: "three-bedroom-hipped-roof-bungalow",
    bedrooms: 3, storeys: 1, area: 116,
    name: "Three-Bedroom Hipped-Roof Bungalow",
    style: "Single-storey family home with an arched front porch",
    summary:
      "A 116 m² three-bedroom bungalow with a master en-suite, a sitting room open to the dining area and kitchen, and front and back porches.",
    source: "redbay",
    features: [
      "Dark grey hipped roof with a 600 mm overhang and a timber-clad gable over the entrance",
      "Arched front porch on sandstone-clad columns, with steps up to a timber front door and a glass sidelight",
      "Cream walls on a grey stone plinth, white-framed windows and wall lights",
      "Master bedroom with a built-in wardrobe and its own en-suite",
      "Bedrooms 2 and 3 with built-in wardrobes, sharing a bathroom off the lobby",
      "Sitting room open to the dining area, with a large front window",
      "Open kitchen with a breakfast counter and a back door to a covered back porch",
      "A lobby with a door keeps the bedroom wing private from the living area",
    ],
    floors: [
      {
        heading: "Ground floor",
        rooms: [
          "Front porch, with steps up",
          "Sitting room",
          "Dining area, open to the sitting room",
          "Open kitchen with a breakfast counter for three",
          "Back porch, off the kitchen",
          "Lobby, closed off from the living area by a door",
          "Master bedroom, with a built-in wardrobe",
          "Master en-suite",
          "Bedroom 2, with a built-in wardrobe",
          "Bedroom 3, with a built-in wardrobe",
          "Shared bathroom",
        ],
      },
    ],
    photos: shots([
      "Front of a cream three-bedroom bungalow with a dark grey hipped roof, a timber-clad gable over an arched front porch on sandstone-clad columns, a timber front door with a glass sidelight and white-framed windows",
      "Side of the bungalow with two large white-framed windows, the porch corner and steps, a grey stone plinth and flower beds",
      "The other side of the bungalow, with two large windows and a small bathroom window under the hipped roof",
      "Back of the bungalow with the back porch and kitchen door, two bedroom windows and a small bathroom window",
      "3D floor plan: master bedroom with en-suite at the front left, sitting room open to the dining area and kitchen, bedrooms 2 and 3 with a shared bathroom at the back",
    ]),
  },
  {
    slug: "two-bedroom-pitched-roof-bungalow",
    bedrooms: 2, storeys: 1, area: 85,
    name: "Two-Bedroom Pitched-Roof Bungalow",
    style: "Single-storey starter home with a front veranda",
    summary:
      "A compact two-bedroom bungalow under a red hipped roof, with a master en-suite, open living and dining, and a covered front veranda. Fits a 50 × 100 plot.",
    source: "redbay",
    features: [
      "Hipped roof in red tile-profile iron sheets, with black gutters and downpipes",
      "Cream walls on a grey plinth, sandstone cladding on the veranda columns and a feature panel by the master bedroom",
      "Covered front veranda along the whole front, with steps up to a timber front door",
      "Open living and dining room opening onto the veranda",
      "Master bedroom with a built-in wardrobe and its own en-suite",
      "Second bedroom beside a shared bathroom, with a storage room off the passage",
      "Kitchen with a back door, plus a store and laundry room",
      "Black-framed windows on every side; a third bedroom can be added at the back later without changing the roof line",
    ],
    floors: [
      {
        heading: "Ground floor",
        rooms: [
          "Front veranda across the full width, with columns and entrance steps",
          "Living and dining room, opening off the veranda",
          "Kitchen with fitted counters and a back door",
          "Store and laundry room",
          "Master bedroom with a built-in wardrobe",
          "En-suite bathroom for the master bedroom",
          "Bedroom 2",
          "Shared bathroom",
          "Passage with a storage room",
        ],
      },
    ],
    photos: shots([
      "Front of a cream two-bedroom bungalow with a red hipped tile-profile roof, a covered veranda on columns with sandstone bases, a timber front door and black-framed windows",
      "Side of the bungalow with the veranda corner, a sandstone feature panel, a small bathroom window and a large bedroom window under the red hipped roof",
      "The other side of the bungalow with a small window and two large black-framed windows, grey plinth and flower beds",
      "Concept floor plan: kitchen, store and laundry, bathroom and bedroom 2 at the back; living and dining, master bedroom with built-in wardrobe and en-suite at the front; full-width front veranda",
    ]),
  },
  {
    slug: "sloping-roof-three-bedroom-maisonette",
    bedrooms: 3, storeys: 2, area: 187,
    name: "Sloping-Roof Three-Bedroom Maisonette",
    style: "Two-storey family home, master suite upstairs",
    summary:
      "A modern 187 m² family home with an open-plan ground floor, a master suite with its own study and lounge upstairs, and a roof terrace under a pergola.",
    source: "inspiration",
    features: [
      "Clean white walls, grey split-stone accents and a striking sloping roof mixed with flat roofs",
      "Bright open-plan living, dining and kitchen with tall windows and a stone TV wall",
      "Kitchen island opening onto the dining area, plus a separate back kitchen and pantry for jiko, chapati and frying",
      "Two bedrooms sharing a bathroom in their own wing, which closes off with a door for privacy",
      "Visitors' toilet by the entrance",
      "Master suite upstairs with a walk-in closet, en-suite, private study and lounge, and a high window that follows the roofline",
      "Roof terrace under a timber pergola, for evenings outside",
      "Dark roof and trims, black-framed windows; suits a family of four or five, or a couple who work from home",
    ],
    floors: [
      {
        heading: "Ground floor",
        rooms: [
          "Covered porch, with steps up to the entrance",
          "Foyer with a visitors' WC",
          "Living room, with a stone TV wall",
          "Dining area open to the kitchen",
          "Open kitchen with an island",
          "Back kitchen with a pantry and its own yard door",
          "Laundry with a yard door",
          "Bedrooms 2 and 3, with built-in wardrobes",
          "Shared bathroom",
          "Hall with the stairs; a door closes off the bedroom wing",
        ],
      },
      {
        heading: "First floor",
        rooms: [
          "Master bedroom under the sloping ceiling, with a high window that follows the roofline",
          "Private study and lounge area",
          "Walk-in closet",
          "En-suite bathroom",
          "Landing opening onto the roof terrace",
          "Roof terrace, under a timber pergola",
        ],
      },
    ],
    photos: shots([
      "Front of a white two-storey maisonette with a single-slope roof, a clerestory window, grey stone cladding, a covered porch and a timber pergola on the roof terrace",
      "Aerial view of the maisonette showing the sloping roof, the roof terrace with outdoor furniture under a timber pergola, and cabro paving around the house",
      "Back of the maisonette with the kitchen window, two yard doors with steps, the tall stair window and the pergola terrace",
    ]),
  },
  {
    slug: "flat-roof-villa-with-pool-lounge",
    bedrooms: 2, storeys: 1, area: 250, areaEstimated: true, finish: "luxury",
    name: "Flat-Roof Villa with Pool Lounge",
    style: "Single-storey luxury home",
    summary:
      "A single-storey flat-roof villa with stone and timber cladding, floor-to-ceiling glass, a pool lounge, an attached garage and a covered terrace.",
    source: "inspiration",
    features: [
      "Flat roof with a slim dark edge over white textured render",
      "Stone-effect brick cladding and timber panels, with a round feature opening in the stone wall",
      "Black-framed, floor-to-ceiling glass along the living area",
      "Raised timber terrace under a covered roof with downlights",
      "Attached garage with a roller door, plus open parking for two more cars",
      "Pool lounge with a plunge pool at the back of the house",
      "Wall lights, gravel paths and a metal slat gate at the front",
    ],
    floors: [
      {
        heading: "Arrival and living",
        rooms: [
          "Covered front entrance leading to an entrance hall with a built-in cloakroom",
          "Central hallway linking every part of the house",
          "Large open-plan living, dining and kitchen area with floor-to-ceiling glass, a long dining table and a kitchen counter with a hob, sink and dishwasher",
          "Pantry beside the kitchen",
          "Laundry room, and a storage room off the hallway",
        ],
      },
      {
        heading: "Bedrooms and bathrooms",
        rooms: [
          "Master bedroom with a double bed, a private bathroom with a bath, toilet and basin, and a walk-in dressing room",
          "Second bedroom with a double bed",
          "Study with a desk and built-in cabinets along one wall",
          "Guest toilet and a separate shower room off the hallway",
        ],
      },
      {
        heading: "Pool and wellness wing",
        rooms: [
          "Link passage from the hallway to the pool lounge",
          "Pool lounge with a square plunge pool, a sun lounger and a sofa and armchair seating area",
          "Shower, toilet with a basin, and a wellness room beside the pool lounge",
        ],
      },
      {
        heading: "Garage and outdoors",
        rooms: [
          "Garage for one car, with two store rooms opening off it",
          "Open parking for two more cars on the drive",
          "Covered terrace with a dining table and an outdoor kitchen with a built-in grill and sink",
          "Garden patio with sun loungers and a seating area",
          "Everything on one level, with no stairs",
        ],
      },
    ],
    photos: shots([
      "Garden side of the flat-roof villa with a stone wall and round opening, a timber terrace with sun loungers, floor-to-ceiling glass and a gravel path through the garden",
      "Wide view of the single-storey villa with stone cladding, timber panels and black-framed floor-to-ceiling glass under a flat white roof",
      "Street front of the villa with a metal slat gate, a garage door under a flat canopy, entrance steps and a paved drive",
      "Front of the villa with a covered carport on the left, a roller garage door in the stone wall and glazed doors on the right, with a curved gravel path",
      "Covered timber terrace with sun loungers and a dining set under a flat roof with downlights, beside floor-to-ceiling glass",
      "Entrance side of the villa with a garage door under the flat roof, stone cladding with lit wall lights and a paved forecourt",
    ]),
  },
  {
    slug: "three-bedroom-flat-roof-bungalow",
    bedrooms: 3, storeys: 1, area: 110,
    name: "Three-Bedroom Flat-Roof Bungalow",
    style: "Single-storey family home",
    summary:
      "A compact three-bedroom bungalow with a flat roof in bold blue and white, two bathrooms and a large terrace for outdoor living.",
    source: "inspiration",
    interiorsFrom: 4,
    features: [
      "Flat roof with slim dark edge and hidden gutters",
      "Two-tone blue and white render on a dark plinth",
      "Covered front porch with a rain chain",
      "Sliding glass doors onto a large raised terrace",
      "Compact square plan that keeps building costs down",
      "Warm interiors: gypsum ceilings with hidden lighting, timber doors and built-in wardrobes",
    ],
    floors: [
      {
        heading: "Living spaces",
        rooms: [
          "Front porch, under a flat canopy",
          "Entrance hall leading to a central hallway",
          "Living room with sliding doors to the terrace",
          "Kitchen",
          "Large terrace, along the side of the house",
        ],
      },
      {
        heading: "Bedrooms and bathrooms",
        rooms: [
          "Three bedrooms off the central hallway",
          "Two bathrooms",
          "Everything on one level, with no stairs",
        ],
      },
    ],
    photos: shots([
      "Blue and white flat-roof bungalow with a covered front porch, white front door and climbing plants",
      "Side view of the bungalow with sliding doors opening onto a large raised terrace with outdoor seating",
      "Corner view showing the white and blue walls, porch canopy and downpipe",
      "Rear view of the bungalow with a large window, sliding doors and a terrace with steps",
      "Entrance hallway with a tiled floor, timber doors, a floating console and a gypsum ceiling with hidden lighting, looking through to the living room",
      "Living room with a corner sofa, wall-mounted TV unit, timber slat feature wall and sliding doors to the terrace",
      "Open kitchen and dining area with grey lower cabinets, cream upper cabinets, an oven, cooker hood and a six-seat dining table",
      "Master bedroom with an upholstered bed, built-in wardrobes either side of a dressing table and a ring pendant light",
      "Second bedroom with a double bed, built-in wardrobe, study desk and curtained window",
      "Third bedroom with a double bed, built-in wardrobe, wall desk and garden view",
    ]),
  },
  {
    slug: "four-bedroom-maisonette",
    bedrooms: 4, storeys: 2, area: 210,
    name: "Modern Four-Bedroom Maisonette",
    style: "Two-storey family home",
    summary:
      "A modern flat-roof maisonette with four bedrooms upstairs, a guest room and double garage below, and a timber pergola terrace for outdoor living.",
    source: "inspiration",
    features: [
      "Flat roof with white render, stone cladding and timber panels",
      "Master suite with walk-in wardrobe and private balcony",
      "Double garage with a timber-finish door",
      "Timber pergola over a large covered terrace",
      "Glass balconies and full-height sliding doors",
    ],
    floors: [
      {
        heading: "Ground floor",
        rooms: [
          "Open living room with the staircase, opening onto the covered terrace",
          "Kitchen and dining area",
          "Pantry or store",
          "Entrance hall with built-in wardrobe",
          "Guest bedroom or study",
          "Shower room with toilet",
          "Double garage, with a door into the house",
          "Covered terrace under the pergola",
        ],
      },
      {
        heading: "First floor",
        rooms: [
          "Master bedroom, with a walk-in wardrobe and its own balcony",
          "Three more bedrooms, each with built-in wardrobes",
          "Family bathroom with bath",
          "Second bathroom with corner bath",
          "Laundry or linen room",
          "Landing linking all rooms",
        ],
      },
    ],
    photos: shots([
      "Modern two-storey maisonette with a double garage, an upper balcony framed in white render and a timber pergola terrace",
      "Rear view of the maisonette with stone cladding, glass balconies and a timber-decked terrace under a pergola",
      "The maisonette at dusk with warm interior lighting, glass balconies and the pergola terrace",
    ]),
  },
  {
    slug: "hillside-villa",
    bedrooms: 5, storeys: 3, area: 350, areaEstimated: true, finish: "luxury",
    name: "Hillside Villa",
    style: "Three-storey family home",
    summary:
      "A three-storey villa designed for a sloping plot, with a garage tucked into the hillside, balconies on every floor and a warm mix of stone and render.",
    features: [
      "Basement garage built into the slope",
      "Balconies with black steel railings on each floor",
      "Stone-clad columns and chimney",
      "Timber-trimmed gables and a dark tiled roof",
    ],
    photos: shots([
      "Front view of a three-storey villa with stone columns, balconies on each floor and a basement garage",
      "Side view of the villa on its sloping plot with palms and a hedge-lined driveway",
      "Side elevation showing the stone base, cream upper walls and tiled roof",
    ]),
  },
  {
    slug: "mediterranean-villa",
    bedrooms: 4, storeys: 2, area: 260, areaEstimated: true, finish: "luxury",
    name: "Mediterranean Villa",
    style: "Two-storey villa",
    summary:
      "A two-storey villa with soft arches, a sweeping outdoor staircase and a wraparound balcony, set in a landscaped garden.",
    features: [
      "Curved external staircase with glass balustrade and step lights",
      "Wraparound upper balcony",
      "Arched windows and full-height glazed entrance",
      "Stone-clad column and textured render",
    ],
    photos: shots([
      "Two-storey villa with a curved outdoor staircase, arched glazing and a wraparound balcony",
    ]),
  },
  {
    slug: "stone-solar-cottage",
    bedrooms: 3, storeys: 1, area: 110, areaEstimated: true,
    name: "Stone Cottage with Solar Roof",
    style: "Single-storey cottage",
    summary:
      "A single-storey stone cottage with a solar-panelled roof, a pergola-covered terrace and a sunken outdoor lounge for evenings outside.",
    features: [
      "Natural stone walls",
      "Roof-mounted solar panels",
      "Pergola-covered terrace and sunken outdoor lounge",
      "Raised stone planters and wide sliding windows",
    ],
    photos: shots([
      "Aerial view of a stone cottage with solar panels, a covered terrace and a sunken lounge",
      "Front view of the stone cottage with solar panels and planters along the terrace",
      "Terrace view with the pergola, stone columns and sunken outdoor seating",
      "Side view of the cottage showing large windows, the solar roof and stone walls",
    ]),
  },
  {
    slug: "round-house",
    bedrooms: 4, storeys: 1, area: 150, areaEstimated: true,
    name: "The Round House",
    style: "Round bungalow",
    summary:
      "A round bungalow under a tall conical tiled roof, with dressed-stone walls, a columned veranda and curved entrance steps.",
    features: [
      "Conical tiled roof with deep eaves",
      "Dressed-stone walls with a rendered upper band",
      "Columned veranda and curved steps",
      "Paved path wrapping the house",
    ],
    photos: shots([
      "Round bungalow with a conical tiled roof, stone walls and curved entrance steps",
      "Another angle of the round house showing the columned veranda and garden",
    ]),
  },
  {
    slug: "modern-flat-roof-bungalow",
    bedrooms: 3, storeys: 1, area: 140, areaEstimated: true,
    name: "Modern Flat-Roof Bungalow",
    style: "Single-storey modern home",
    summary:
      "A clean, modern bungalow with a flat roof, white render and vertical timber cladding, opening onto a pool terrace at the back.",
    features: [
      "Flat roof with deep overhangs",
      "Vertical timber-look cladding against white render",
      "Covered entrance and garage",
      "Large glazing onto a pool terrace",
    ],
    photos: shots([
      "Modern flat-roof bungalow at dusk with timber cladding, a covered entrance and garage",
      "Rear view of the bungalow with large glazing opening onto a pool terrace",
      "Corner view showing the timber cladding and white rendered volumes",
      "Side view of the bungalow with timber cladding and a covered terrace",
    ]),
  },
  {
    slug: "colour-block-bungalow",
    bedrooms: 3, storeys: 1, area: 140, areaEstimated: true,
    name: "Colour-Block Bungalow",
    style: "Single-storey contemporary home",
    summary:
      "A bold contemporary bungalow in deep blue with orange trims and a pink plinth, built around a covered carport and tall steel-framed windows.",
    features: [
      "Bold colour scheme: blue walls, orange trims, pink plinth",
      "Vertical timber cladding",
      "Covered carport",
      "Floor-to-ceiling steel-framed windows",
    ],
    photos: shots([
      "Colour-block bungalow in blue with orange window frames, entrance and carport",
      "Long side of the bungalow with floor-to-ceiling steel-framed windows",
      "Front view with the covered carport and planted entrance",
      "Wide view of the bungalow showing the timber-clad wings and courtyard",
    ]),
  },
  {
    slug: "ensuite-maisonette-roof-terrace",
    bedrooms: 4, storeys: 2, area: 240, areaEstimated: true,
    name: "Ensuite Maisonette with Roof Terrace",
    style: "Two-storey family home",
    summary:
      "A two-storey maisonette with four ensuite bedrooms, open living, dining and kitchen downstairs, a study upstairs and a rooftop terrace.",
    source: "inspiration",
    features: [
      "Four bedrooms, every one ensuite",
      "Open-plan living room, dining and kitchen on the ground floor",
      "Ground-floor bedroom, suited to guests or elderly family",
      "Study on the first floor",
      "Rooftop terrace, with a hybrid roof of flat roof sections and a terrace level",
      "White render with a yellow band, slatted-pattern parapet panels and a dark brick-effect feature wall",
      "Tall vertical window lighting the stairs, stone-clad plinth and a covered veranda with columns",
      "First-floor balcony with glass-and-black-framed doors, and parking beside the house",
    ],
    floors: [
      {
        heading: "Ground floor",
        rooms: [
          "Living room open to the dining area",
          "Dining area open to the kitchen",
          "Laundry room",
          "One ensuite bedroom",
          "Covered veranda at the front",
        ],
      },
      {
        heading: "First floor",
        rooms: [
          "Master bedroom, ensuite",
          "Bedroom 1, ensuite",
          "Bedroom 2, ensuite",
          "Study",
          "Balcony",
        ],
      },
      {
        heading: "Roof",
        rooms: ["Rooftop terrace", "Hybrid roof: flat roof sections with the terrace level"],
      },
    ],
    photos: shots([
      "Corner view of a two-storey maisonette with a yellow band, slatted parapet panels, a brick-effect feature wall, tall stair window and covered veranda",
      "Front view of the maisonette with a first-floor balcony, large black-framed glazing, covered veranda and a car parked beside the house",
      "The maisonette at dusk from the corner, with warm lights on in the windows, balcony and covered veranda",
      "Front view of the maisonette at dusk with the veranda and first-floor balcony lit",
      "High view of the maisonette showing the flat roof levels and the rooftop terrace with outdoor seating",
    ]),
  },
];
