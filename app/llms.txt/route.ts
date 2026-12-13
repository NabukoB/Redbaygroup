// llms.txt: a plain-text guide to the site for AI assistants and agents (llmstxt.org).
// Built from the same data as the pages, so it updates with every new project or guide.
import { WALL_RATE_RANGE } from "@/lib/wall";
import { designs } from "@/lib/designs";
import { insights } from "@/lib/insights";
import { locations } from "@/lib/locations";
import { services } from "@/lib/services";
import { products, productsUpdated } from "@/lib/products";
import { ksh } from "@/lib/wall";

// Roofing sheet prices, from the product list so they never drift
const fencePrices = products.filter((p) => p.unit === "roll").map((p) => `${p.name}: ${ksh(p.price)}`).join("; ");
const sheetPrices = products.filter((p) => p.unit === "metre").map((p) => `${p.name}: ${ksh(p.price)} a metre`).join("; ");
import { companies, faqs, hasPage, projects, site } from "@/lib/site";

export const dynamic = "force-static";

const u = (path: string) => `${site.url}${path}`;

export function GET() {
  const withPages = projects.filter(hasPage);
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.legal} is an ${site.nca} building contractor registered with the National Construction Authority of Kenya, based in ${site.location}. Redbay Group builds homes, schools, perimeter walls and interiors, and installs solar and wind power, across Kenya.`,
    "",
    "## Contact",
    "",
    `- Phone and WhatsApp: ${site.phone}`,
    `- Email: ${site.email}`,
    `- WhatsApp link: https://wa.me/${site.whatsapp}`,
    `- Office: ${site.location}, Kenya`,
    `- Contact page: ${u("/contact/")}`,
    "",
    "## Pricing",
    "",
    "- Quotes are itemised bills of quantities with one fixed price, quoted with no VAT added (Redbay is not VAT-registered).",
    `- Perimeter walls: ${WALL_RATE_RANGE} per running metre, depending on the specification, for a wall 2.4 m high on a foundation 0.8 m deep; no VAT added; gate priced separately.`,
    `- [Perimeter wall cost calculator](${u("/perimeter-wall-calculator/")}): instant estimate from the boundary length.`,
    `- [Construction Knowledge Hub](${u("/insights/")}): guides by topic, from building costs to roofing, materials and finishes.`,
    `- [Redbay Essentials shop: roofing sheets](${u("/shop/?c=roofing-sheets")}): pre-painted roofing sheets sold by the metre, cut to length, free delivery. ${sheetPrices} (Redbay prices, ${productsUpdated}, no VAT added).`,
    `- [Redbay Essentials shop: fencing](${u("/shop/?c=fencing")}): galvanised chain link and chicken mesh, priced per 16 m roll, free delivery. ${fencePrices} (Redbay prices, ${productsUpdated}, no VAT added). Posts and labour quoted separately.`,
    `- [Redbay Essentials shop: water tanks](${u("/shop/")}): Kentank and Top Tank water tanks in 5,000 litres (KSh 40,000 and KSh 38,000) and 10,000 litres (KSh 85,000 and KSh 82,000) (Redbay prices, December 2026, no VAT added), free delivery to site; base, tank and tap installation and plumbing quoted separately. Orders by WhatsApp.`,
    `- [Capability statement](${u("/capability-statement/")}): registration, insurance, process and selected work for institutions, with a one-page PDF.`,
    `- [Building materials calculator](${u("/building-materials-calculator/")}): how many blocks, bags of cement, sand and ballast a job needs.`,
    `- [Solar and wind hybrid systems](${u("/hybrid-solar-wind-systems/")}): check whether wind makes sense at your site; design and installation by Redbay Energy.`,
    `- [Build in Kenya from abroad](${u("/build-in-kenya-from-abroad/")}): drawings, BoQ, managed build and inspections for Kenyans living abroad.`,
    `- [Contractor checklist](${u("/contractor-checklist/")}): 10 questions to ask before hiring a building contractor, with a PDF.`,
    `- [Roofing sheets calculator](${u("/roofing-sheets-calculator/")}): how many iron sheets a roof needs.`,
    `- [Waterproofing calculator](${u("/waterproofing-calculator/")}): APP membrane rolls, primer or cementitious kits for an area, with materials and installation priced. Free quotes.`,
    `- [Solar calculator](${u("/solar-calculator/")}): the solar system size (1, 3 or 5 kW packages) for a Kenya Power bill or a list of appliances. Free quotes.`,
    `- [For developers](${u("/developers/")}): Redbay prices, builds and manages rental blocks, hostels, schools and gated plots for small and medium developers; BoQ first, one fixed price, staged payments.`,
    `- [Rental block calculator](${u("/rental-block-calculator/")}): guide build cost and rough payback from the number and size of units.`,
    `- [Building with a construction loan or mortgage](${u("/building-with-a-construction-loan/")}): what Kenyan banks ask for before funding a build, how stage payments work, and a bank-ready checklist (PDF).`,
    `- [House cost calculator](${u("/house-cost-calculator/")}): published Nairobi cost per square metre for a house.`,
    `- [Bill of quantities service](${u("/bill-of-quantities-service/")}): itemised BoQ prepared from your drawings, with labour and materials split; KSh 150 per m² of floor area, ready in 72 hours for homes and 5 days for commercial buildings.`,
    `- [Site supervision](${u("/site-supervision/")}): stage inspections, materials and payment checks, and photo reports for people building with their own fundi or contractor.`,
    `- [Building inspection](${u("/building-inspection/")}): written defects report for a house or build, with priorities and rough repair costs. Not a structural certificate.`,
    `- [Book a site visit](${u("/book-a-site-visit/")}): request a visit for a quote, supervision or inspection, by WhatsApp or enquiry form.`,
    `- [Get a quote](${u("/get-a-quote/")}): short form that opens WhatsApp with project details, or sends an enquiry.`,
    "",
    "## Specialised services",
    "",
    ...services.map((x) => `- [${x.name}](${u(`/services/${x.slug}/`)}): ${x.seoDescription}`),
    "",
    "## Companies",
    "",
    ...companies.map((c) => `- [${c.name}](${u(`/companies/${c.slug}/`)}): ${c.text}`),
    "",
    "## Areas served",
    "",
    ...locations.map((l) => `- [${l.title}](${u(`/locations/${l.slug}/`)}): ${l.towns.join(", ")}`),
    "",
    "## Projects",
    "",
    ...withPages.map((p) => `- [${p.name}, ${p.place}](${u(`/projects/${p.slug}/`)}): ${p.summary}`),
    "",
    "## Guides",
    "",
    ...insights.map((g) => `- [${g.title}](${u(`/insights/${g.slug}/`)}): ${g.description}`),
    "",
    "## Frequently asked questions",
    "",
    ...faqs.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
    "## Optional",
    "",
    `- [Home designs](${u("/designs/")}): ${designs.length} concept designs (client-commissioned or inspiration designs Redbay can build) shown as 3D renders`,
    `- [About](${u("/about/")})`,
    `- [Sitemap](${u("/sitemap.xml")})`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
