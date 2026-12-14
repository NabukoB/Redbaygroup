// Energy guides (November 2026). Rules checked against the Energy (Net-Metering) Regulations, 2024
// and reports on the 2018 revocation of the Solar Water Heating Regulations. No output figures
// for specific turbines or panels: those depend on the site and the product.
import type { Insight } from "./insights";
import { KWH_PER_KWP, PANEL_W, TARIFF, packages, solarSize, unitsFromBill } from "./solar";

const bills = [3000, 6000, 10000, 15000].map((b) => ({ b, ...solarSize(unitsFromBill(String(b)).daily) }));
// Energy to lift water: 1 kWh lifts about 367 m³ by 1 m. Pumps turn about 45% of their power into lift.
const LIFT = 367;
const PUMP_EFF = 0.45;
const pumpExample = { m3: 5, head: 80 };
const pumpKwh = (pumpExample.m3 * pumpExample.head) / LIFT / PUMP_EFF;
const pumpKw = Math.round((pumpKwh / KWH_PER_KWP) * 1.3 * 10) / 10; // 30% margin for cloudy days and dusty panels

export const energyInsights: Insight[] = [
  {
    slug: "net-metering-kenya",
    title: "Net Metering Kenya 2026: How It Works and How to Apply",
    description:
      "Net metering in Kenya under the 2024 rules and EPRA's 2026 update: 4 kW and 10 kW home limits, half-unit credits, how to apply and what it is worth.",
    date: "2026-12-14",
    quick:
      "Net metering lets a Kenya Power customer with solar or wind send spare power to the grid. Each unit you send earns credit worth half a unit, which comes off later bills. Homes can connect up to 4 kW on single-phase power or 10 kW on three-phase, and you must apply to Kenya Power and sign an agreement first: under an EPRA notice reported in September 2026, power sent to the grid without approval is treated as dumping and charged.",
    sections: [
      {
        heading: "What net metering is",
        body: [
          "Net metering lets a home, school or business with its own solar panels, wind turbine or small hydro send spare power to the Kenya Power grid. A two-way meter records the power you take from the grid and the power you send to it, and what you send earns credit on your bill.",
          "It runs under the Energy (Net-Metering) Regulations, 2024 (Legal Notice 104 of 2024). Kenya Power, or another licensed retailer, runs it, and EPRA, the energy regulator, oversees it. Any renewable system under 1 MW can qualify.",
        ],
      },
      {
        heading: "Who can use it",
        body: ["You must be a grid-connected customer who owns the system. The size limits are:"],
        list: [
          "Homes on single-phase power: up to 4 kW",
          "Homes on three-phase power: up to 10 kW",
          "Businesses and institutions: up to 1 MW, and no more than the highest demand on their bills in the past 12 months",
          "Systems over 10 kW need a feasibility study by an engineer with the application",
          "The whole country is capped at 100 MW for the first five years, with places given first come, first served",
        ],
      },
      {
        heading: "How the credit works",
        body: [
          "You pay for the power you take from the grid, less your credit. Each unit (kWh) you send out earns credit worth half a unit: send 100 units and you get 50 units of credit. The credit is not paid in cash.",
          "Unused credit carries over to the next bill, but anything left at the end of Kenya Power's financial year on 30 June is lost. So net metering rewards a system sized to your own use, not one built to sell power.",
        ],
      },
      {
        heading: "What it is worth: a worked example",
        body: [
          `A ${packages[1]!.kw} kW system gives about ${Math.round(packages[1]!.kw * KWH_PER_KWP)} units on an average day. Say the house uses 6 of them while the sun is up, and the other ${Math.round(packages[1]!.kw * KWH_PER_KWP) - 6} go to the grid because nobody is home.`,
          `That is about ${(Math.round(packages[1]!.kw * KWH_PER_KWP) - 6) * 30} units a month sent out, earning ${((Math.round(packages[1]!.kw * KWH_PER_KWP) - 6) * 30) / 2} units of credit. At about KSh ${TARIFF} a unit, that credit is worth about KSh ${(((Math.round(packages[1]!.kw * KWH_PER_KWP) - 6) * 30) / 2 * TARIFF).toLocaleString("en-KE")} a month off later bills.`,
          "Storing the same power in a battery and using it in the evening is worth the full unit, not half. That is why a home that uses most of its power after dark usually gets more from a battery, while a home that is empty by day, or a business with steady daytime use, gets more from net metering.",
        ],
      },
      {
        heading: "Which system suits net metering",
        body: [],
        list: [
          `The ${packages[0]!.kw} kW and ${packages[1]!.kw} kW packages fit within the 4 kW single-phase limit`,
          `The ${packages[2]!.kw} kW package needs three-phase power to be connected for net metering`,
          "A hybrid inverter with a battery can still be net-metered, as long as the inverter is approved for grid connection",
          "Wind and solar-wind hybrid systems qualify too, within the same limits",
        ],
      },
      {
        heading: "How to apply to Kenya Power",
        body: [],
        list: [
          "Apply to Kenya Power with your system details: size, panels, inverter and where it connects",
          "Kenya Power checks how the system will affect its network and may inspect the site",
          "Kenya Power must give its decision within 60 days. Once approved, pay the non-refundable deposit and fees approved by EPRA, and sign the net-metering agreement, which runs for five years and can be renewed",
          "Install and commission the two-way meter within six months of signing, at your own cost, or the application is cancelled",
          "Have the system installed by a person licensed by EPRA for that work, with a lockable switch Kenya Power can reach, or an inverter that shuts down by itself when the grid goes off, so no power flows back into lines being repaired",
        ],
      },
      {
        heading: "The 2026 rule on unapproved export",
        body: [
          "News reports of an EPRA Gazette Notice dated 18 September 2026 say that power pushed into the Kenya Power network without approval or a net-metering agreement now counts as dumping and is charged at the applicable base tariff, backdated to 1 July 2025. How it will be enforced had not been made public by late 2026.",
          "If your grid-tied inverter can send power to the grid and you have no agreement, either apply for net metering or set the inverter to zero export so it never feeds the grid.",
        ],
      },
      {
        heading: "Questions people ask",
        body: [],
        list: [
          "Can I be paid cash for power I send out? No. You only get credit against later bills",
          "What happens to my credit on 30 June? Any credit left is lost, so size the system to your own use",
          "Does it work with prepaid (token) meters? Net metering needs a two-way meter. Ask Kenya Power how credit will show on your account before you install",
          "Can I install now and apply later? You can install, but do not export until the agreement is signed. Use zero-export mode until then",
        ],
      },
    ],
    related: [
      { label: "Solar calculator", href: "/solar-calculator/" },
      { label: "How many solar panels for a 3 bedroom house", href: "/insights/how-many-solar-panels-for-a-house-kenya/" },
      { label: "1, 3 and 5 kW solar packages", href: "/companies/energy/#packages" },
      { label: "Solar power for homes and schools", href: "/insights/solar-power-for-homes-and-schools/" },
    ],
  },
  {
    slug: "small-wind-turbines-kenya",
    title: "Small wind turbines for homes and schools in Kenya",
    description:
      "When a small wind turbine makes sense in Kenya, how vertical-axis turbines differ, why your site matters, and how Redbay Energy supplies and installs them.",
    date: "2026-11-04",
    quick:
      "Yes. Redbay Energy supplies and installs small wind turbines in Kenya, including Elege and FS series turbines. Whether one makes sense depends on how windy your exact site is, so check the wind first.",
    sections: [
      {
        heading: "Are small wind turbines available in Kenya?",
        body: [
          "Yes. Redbay Energy offers supply and installation of small wind turbines for homes and schools in Kenya. Wind pairs best with solar panels and a battery, so we look at the whole system, not the turbine alone.",
          "A turbine only pays off where the wind is good enough, so the first step is to check your site. The sections below explain how.",
        ],
      },
      {
        heading: "Wind depends on your site",
        body: [
          "Solar works almost anywhere in Kenya. Wind does not: it depends on how windy your exact site is. The power in the wind rises very steeply with wind speed, so doubling the wind speed gives roughly eight times the power. A small difference in average wind makes a big difference to what a turbine produces.",
          "Open, high ground, ridges, lakeshores and parts of the coast tend to be windier. Sites surrounded by tall trees and buildings usually are not.",
        ],
      },
      {
        heading: "Check the wind before you buy",
        body: [
          "Before investing, check how much wind your site actually gets. A wind meter (anemometer) on a pole for a few months gives real data. Local knowledge helps too: if the trees lean one way and the washing always dries fast, that is a good sign.",
        ],
      },
      {
        heading: "Height and clear air",
        body: [
          "Trees, roofs and walls slow the wind and make it turbulent. A turbine should be mounted well above nearby obstacles on a strong, properly founded mast. Mounting a turbine on a house roof is usually a poor choice, as the wind there is turbulent and the vibration can carry into the building.",
        ],
      },
      {
        heading: "Vertical-axis turbines",
        body: [
          "Most turbines you see have a propeller facing the wind. Vertical-axis turbines spin around an upright shaft instead. They accept wind from any direction without turning to face it, cope better with gusty, changing wind, and are usually quieter. They are generally less efficient than propeller types in steady, strong wind, so the choice depends on your site.",
          "Redbay Energy installs Elege vertical-axis turbines, chosen for sites where the wind changes direction often.",
        ],
      },
      {
        heading: "Brands and sizes we supply",
        body: [
          "Redbay Energy supports two turbine brands. Prices are on request, because the right size and mast depend on your site.",
        ],
        list: [
          "Elege vertical-axis turbines, EL-1000 to EL-5000, rated from 1 kW to 5 kW. The maker lists them starting to turn at 1.5 to 2 m/s, reaching rated power at about 12 m/s and a cut-in speed of about 4 m/s, below which they make no useful power.",
          "FS series horizontal-axis (propeller) turbines with two blades, models FS-400, FS-600, FS-1000 and FS-2000, rated at about 11 m/s, with masts of 7 to 12 metres.",
        ],
      },
      {
        heading: "Rated power is not what you will get",
        body: [
          "A turbine's rated power is what it makes at its rated wind speed, which is 11 to 12 m/s for these models. That is a strong wind, and most Kenyan sites average far less. Because power rises with the cube of wind speed, a turbine in a 6 m/s wind makes only about one eighth of its rated power, and in a 4 m/s wind about one thirtieth. These are rough figures from the physics, not a promise for any turbine.",
          "So size a turbine from the wind you measure at your site, not from the number on the box. All speeds and ratings above are the manufacturers' own figures. Send us your location and what you want to power, and we will quote the right size, mast and installation.",
        ],
      },
      {
        heading: "Wind works best with solar",
        body: [
          "Wind often blows when the sun is weak: at night, in the evening and during cloudy, stormy weather. Pairing a turbine with solar panels and a battery gives steadier power than either on its own. Our guide to hybrid systems explains how they fit together.",
        ],
      },
      {
        heading: "Questions to ask",
        body: [],
        list: [
          "How windy is the site, and how was that measured?",
          "How tall is the mast, and what foundation holds it?",
          "What happens in very strong wind: does the turbine brake or furl?",
          "How does it connect to the batteries and inverter?",
          "What maintenance does it need, and who does it?",
        ],
      },
    ],
    related: [
      { label: "Hybrid solar and wind systems", href: "/hybrid-solar-wind-systems/" },
      { label: "Redbay Energy: solar and wind", href: "/companies/energy/" },
      { label: "Solar and wind hybrid systems", href: "/insights/solar-wind-hybrid-systems/" },
    ],
  },
  {
    slug: "solar-wind-hybrid-systems",
    title: "Solar and wind hybrid systems explained",
    description:
      "How a solar and wind hybrid system works, why it gives steadier power than solar alone, and what a home or school needs: panels, turbine, batteries, inverter.",
    date: "2026-11-04",
    sections: [
      {
        heading: "Why combine them",
        body: [
          "Solar panels produce power only in daylight and less on cloudy days. Wind is often stronger at night and in stormy weather. A hybrid system uses both, so the batteries are topped up more often and you depend less on the grid or a generator.",
        ],
      },
      {
        heading: "The main parts",
        body: [],
        list: [
          "Solar panels on the roof or on a ground frame",
          "A wind turbine on a mast, clear of trees and buildings",
          "A charge controller for each source, so batteries charge safely",
          "A battery bank to store power for the evening and night",
          "An inverter that turns battery power into normal household power",
          "Optional connection to the grid, which can qualify for net metering",
        ],
      },
      {
        heading: "Who it suits",
        body: [
          "A hybrid makes most sense where the site is windy and where power is needed at night: boarding schools, homes off the grid, farms and places with frequent blackouts. On a sheltered site, more solar and batteries is usually the better buy.",
        ],
      },
      {
        heading: "Size it to the need",
        body: [
          "Start with a list of what must run and for how long, especially at night. That sets the battery size. The panels and turbine are then sized to refill the batteries on a typical day. Oversizing wastes money; undersizing leaves you in the dark.",
        ],
      },
      {
        heading: "Keep it safe and working",
        body: [
          "Use licensed installers, proper earthing and lightning protection, and fuses or breakers on every circuit. Keep batteries in a cool, ventilated room. Panels need occasional cleaning, and a turbine needs a check on its bearings and fixings at least once a year.",
        ],
      },
    ],
    related: [
      { label: "Small wind turbines for homes and schools", href: "/insights/small-wind-turbines-kenya/" },
      { label: "Solar power for homes and schools", href: "/insights/solar-power-for-homes-and-schools/" },
      { label: "Redbay Energy: solar and wind", href: "/companies/energy/" },
    ],
  },
  {
    slug: "solar-water-heaters-kenya",
    title: "Solar water heaters in Kenya: are they worth it?",
    description:
      "How solar water heaters work, flat-plate or evacuated-tube, sizing the tank, hard water and roof placement, and why they are no longer compulsory in Kenya.",
    date: "2026-11-04",
    sections: [
      {
        heading: "Why they pay off",
        body: [
          "Heating water with an electric heater or instant shower uses a lot of power. A solar water heater uses the sun instead, so the savings show on every bill. For a family, a boarding school or a guest house that uses hot water every day, the heater usually pays for itself over time.",
        ],
      },
      {
        heading: "Are they compulsory?",
        body: [
          "Kenya once required solar water heating on buildings that use more than 100 litres of hot water a day. Parliament revoked those rules in 2018, so a solar water heater is now your choice, not a legal requirement. It is still one of the simplest ways to cut power bills.",
        ],
      },
      {
        heading: "Flat-plate or evacuated-tube",
        body: [],
        list: [
          "Flat-plate panels are tough, simple and work well in sunny, warm areas",
          "Evacuated-tube heaters lose less heat, so they do better in cool or cloudy places like the highlands",
          "Where the water is hard, choose a system designed for it, or the pipes and tubes will scale up",
        ],
      },
      {
        heading: "Size the tank to the household",
        body: [
          "The tank should hold about a day's hot water for everyone using it. Size it for how many people shower and whether the kitchen and laundry also use hot water. A small electric backup element keeps water hot on cloudy days.",
        ],
      },
      {
        heading: "Plan it into the build",
        body: [
          "The roof must carry the weight of a full tank, so tell your builder early. Place the panel where it gets sun most of the day, keep pipe runs short and insulated, and plan the cold and hot water lines before the walls are plastered. We fitted one this way on our Kakamega bungalow.",
        ],
      },
    ],
    related: [
      { label: "Family bungalow with a solar water heater, Kakamega", href: "/projects/kakamega-bungalow/" },
      { label: "Redbay Energy: solar and wind", href: "/companies/energy/" },
      { label: "Water tank size for a home in Kenya", href: "/insights/water-tank-size-for-a-home-kenya/" },
    ],
  },
  {
    slug: "solar-for-schools-kenya",
    title: "Solar power for schools in Kenya: a planning guide",
    description:
      "How to plan solar for a school in Kenya: day and boarding loads, batteries, water pumping, security against theft, maintenance and phasing the investment.",
    date: "2026-11-04",
    sections: [
      {
        heading: "Schools suit solar",
        body: [
          "Most school power is used during the day, for lights, computers, printers and labs. That is exactly when solar panels produce, so a day school can use most of its solar power directly with only a small battery.",
        ],
      },
      {
        heading: "Boarding schools need night power",
        body: [
          "A boarding school also needs power in the evening and at night for dormitory lights, prep, security lighting and the kitchen. That power comes from batteries, so boarding schools need a larger battery bank. List the night loads carefully, as they set most of the cost.",
        ],
      },
      {
        heading: "Water pumping",
        body: [
          "Pumping water from a borehole to a raised tank is one of the best uses of solar. A solar pump fills the tank during the day, and the tank stores water instead of a battery storing power. This often pays back faster than any other part of a school's solar system.",
        ],
      },
      {
        heading: "Security and safety",
        body: [],
        list: [
          "Use anti-theft fixings on panels, and fence or light ground-mounted arrays",
          "Lock the battery and inverter room, and keep it cool and ventilated",
          "Fit proper earthing and lightning protection",
          "Keep sockets and cables out of reach of young learners",
        ],
      },
      {
        heading: "Maintenance and monitoring",
        body: [
          "Dusty compounds cover panels quickly, so plan regular cleaning. Train one staff member to read the inverter display and spot problems early, and agree a service visit with the installer. Many inverters can send daily reports to a phone.",
        ],
      },
      {
        heading: "Start small, grow later",
        body: [
          "A school can start with the most important loads, such as offices, the computer room and the water pump, and add panels and batteries as funds allow. Plan the wiring and inverter so the system can grow without being replaced.",
        ],
      },
    ],
    related: [
      { label: "Merishaw School, Isinya", href: "/projects/merishaw-school/" },
      { label: "Planning a school building", href: "/insights/planning-a-school-building/" },
      { label: "Redbay Energy: solar and wind", href: "/companies/energy/" },
    ],
  },
  {
    slug: "how-many-solar-panels-for-a-house-kenya",
    title: "How Many Solar Panels for a 3 Bedroom House in Kenya?",
    description:
      `A 3 bedroom house in Kenya usually needs 3 to 6 solar panels of ${PANEL_W} W, depending on the bill. How to work it out from your Kenya Power bill, with examples.`,
    date: "2026-12-14",
    quick:
      `Divide your monthly Kenya Power bill by about KSh ${TARIFF} to get units, then by 30 for a day. Each ${PANEL_W} W panel gives about ${Math.round(PANEL_W / 1000 * KWH_PER_KWP * 10) / 10} units a day. A 3 bedroom home with a KSh 6,000 bill uses about ${bills[1]!.daily} units a day and needs about ${bills[1]!.panels} panels; most families fit a 3 kW system of 6 panels so there is room to grow.`,
    sections: [
      {
        heading: "Start from your power use, not the number of bedrooms",
        body: [
          "Two 3 bedroom houses can use very different amounts of power. One with a gas cooker and LED lights may use 4 units a day; another with an electric water heater, a freezer and a borehole pump may use 15. So the bill is a better guide than the bedroom count.",
          `A Kenya Power unit is 1 kWh. Once fuel charges, levies and VAT are added, a home pays about KSh ${TARIFF} a unit, so the bill divided by ${TARIFF} gives the units for the month.`,
        ],
      },
      {
        heading: "From units to panels",
        body: [
          `In Kenya, 1 kW of panels gives about ${KWH_PER_KWP} units on an average day once heat, dust and wiring losses are counted. A ${PANEL_W} W panel, the common size for homes, gives about ${Math.round(PANEL_W / 1000 * KWH_PER_KWP * 10) / 10} units a day. Divide your daily units by that to get the panels:`,
        ],
        list: bills.map((x) => `KSh ${x.b.toLocaleString("en-KE")} a month: about ${x.daily} units a day, about ${x.kw} kW, ${x.panels} panels${x.pkg ? ` (the ${x.pkg.kw} kW package covers it)` : ""}`),
      },
      {
        heading: "Batteries for evenings and blackouts",
        body: [
          "Panels only work in daylight. Power for the evening, the night and blackouts comes from a battery. A family that uses most of its power after dark needs a bigger battery, not more panels. Lithium batteries last longer and can be used more deeply than the older lead-acid type.",
          `As a guide, our packages pair ${packages.map((p) => `${p.kw} kW with ${p.battery} kWh`).join(", ")} of lithium battery.`,
        ],
      },
      {
        heading: "Roof space",
        body: [
          `A ${PANEL_W} W panel is about 2.3 m by 1.1 m. Six panels need about 16 m² of roof. Kenya sits on the equator, so the direction the roof faces matters far less than shade: keep the panels clear of trees, water tanks and neighbouring buildings, because shade on one panel can pull down the output of the whole row.`,
        ],
      },
      {
        heading: "Big loads change the size",
        body: ["These appliances use far more than lights and a TV, so list them before sizing:"],
        list: [
          "Instant showers and electric water heaters: a solar water heater is cheaper",
          "Electric cookers and ovens: gas or a planned induction circuit is usually better",
          "Borehole and booster pumps: often best on their own solar pump",
          "Irons, kettles and washing machines: fine on a larger inverter, used in daylight",
        ],
      },
      {
        heading: "Who should install it",
        body: [
          "Kenyan rules require solar systems to be installed by a solar technician licensed by EPRA, the energy regulator. Ask the installer for the licence, a written list of parts with brands and warranties, and a test of the system before you pay the final amount.",
        ],
      },
    ],
    related: [
      { label: "Solar calculator", href: "/solar-calculator/" },
      { label: "1, 3 and 5 kW solar packages", href: "/companies/energy/#packages" },
      { label: "Net metering in Kenya", href: "/insights/net-metering-kenya/" },
      { label: "Solar water heaters", href: "/insights/solar-water-heaters-kenya/" },
    ],
  },
  {
    slug: "solar-borehole-pump-kenya",
    title: "Solar Borehole Pumps in Kenya: Sizing and What to Check",
    description:
      "How to size a solar borehole pump in Kenya from the water you need and the depth, why a tank beats a battery, and what to check before you buy.",
    date: "2026-12-14",
    quick:
      `A solar pump is sized from two numbers: how much water you need a day and the total height it is lifted. Pumping ${pumpExample.m3} m³ a day from ${pumpExample.head} m needs about ${Math.round(pumpKwh * 10) / 10} units a day, or about ${pumpKw} kW of panels. The pump fills a raised tank by day, and the tank stores the water, so no battery is needed.`,
    sections: [
      {
        heading: "Why solar suits a borehole",
        body: [
          "A borehole pump is one of the biggest loads on a home, farm or school. On Kenya Power it can make up a large part of the bill, and on a generator it burns fuel every day. A solar pump runs on daylight, which is when the sun is there anyway, and fills a tank that serves the house day and night.",
        ],
      },
      {
        heading: "The two numbers that size the pump",
        body: [],
        list: [
          "Water a day: a family of five may use 500 to 1,000 litres, more with a garden, livestock or tenants. Schools and farms should count per learner, per animal and per hectare",
          "Total lift (head): the depth to the water when pumping, plus the height of the tank, plus friction in the pipe. The yield test report from the driller gives the pumping water level",
        ],
      },
      {
        heading: "A worked example",
        body: [
          `It takes about 1 unit (kWh) to lift ${LIFT} m³ of water by 1 m. Pumps and their controllers turn roughly ${Math.round(PUMP_EFF * 100)}% of the power into lift. So ${pumpExample.m3} m³ a day from a total head of ${pumpExample.head} m needs ${pumpExample.m3} × ${pumpExample.head} ÷ ${LIFT} ÷ ${PUMP_EFF} = about ${Math.round(pumpKwh * 10) / 10} units a day.`,
          `With 1 kW of panels giving about ${KWH_PER_KWP} units a day, and 30% extra for cloudy days and dust, that is about ${pumpKw} kW of panels. The pump supplier then picks a pump whose curve delivers that flow at that head in about 5 to 6 hours of good sun.`,
        ],
      },
      {
        heading: "Let the tank be the battery",
        body: [
          "Storing water is far cheaper than storing power. Size the tank for one to three days of use, raise it so water reaches the house by gravity, and the pump only needs to run when the sun is up. Batteries are only worth it when water must be pumped at night.",
        ],
      },
      {
        heading: "What to check before you buy",
        body: [],
        list: [
          "The borehole's safe yield from the test report: never pump more than the borehole can give",
          "A pump made for solar, either a DC pump or an AC pump with a solar pump inverter",
          "Dry-run protection and a float switch in the tank, so the pump stops when the water is low or the tank is full",
          "Water quality: salty or sandy water wears pumps faster, so ask for a pump rated for it",
          "Paperwork: drilling a borehole needs authorisation from the Water Resources Authority first, and drilling without it is an offence. Farms and institutions also need a NEMA environmental assessment, and a water use permit follows once the borehole is in use",
          "A secure, anti-theft frame for the panels",
        ],
      },
    ],
    related: [
      { label: "Solar calculator", href: "/solar-calculator/" },
      { label: "Water tank size for a home", href: "/insights/water-tank-size-for-a-home-kenya/" },
      { label: "Solar for schools", href: "/insights/solar-for-schools-kenya/" },
      { label: "Redbay Energy", href: "/companies/energy/" },
    ],
  },
];
