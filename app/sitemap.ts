import { developerTypes } from "@/lib/developer-types";
import type { MetadataRoute } from "next";
import { designs } from "@/lib/designs";
import { topics } from "@/lib/knowledge";
import { insights } from "@/lib/insights";
import { locations } from "@/lib/locations";
import { services } from "@/lib/services";
import { changed } from "@/lib/lastmod";
import { companies, projects, site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, lastModified: Date, changeFrequency: "monthly" | "yearly" = "monthly") => ({
    url: `${site.url}${path}`,
    lastModified,
    changeFrequency,
    priority,
  });
  // Page files plus the data they show
  const home = changed("app/page.tsx", "lib/site.ts");
  const divisions = changed("lib/site.ts", "app/companies/[slug]/page.tsx", "lib/designs.ts");
  const projectData = changed("lib/site.ts", "app/projects/[slug]/page.tsx");
  const designData = changed("lib/designs.ts", "app/designs/[slug]/page.tsx");
  const serviceData = changed("lib/services.ts", "app/services/[slug]/page.tsx");
  const locationData = changed("lib/locations.ts", "app/locations/[slug]/page.tsx");
  return [
    page("/", 1, home),
    page("/about/", 0.8, changed("app/about/page.tsx", "lib/site.ts")),
    ...companies.map((c) => page(`/companies/${c.slug}/`, 0.9, divisions)),
    page("/projects/", 0.8, changed("app/projects/page.tsx", "lib/site.ts")),
    ...projects.filter((p) => p.slug).map((p) => page(`/projects/${p.slug}/`, 0.7, projectData)),
    page("/designs/", 0.8, changed("app/designs/page.tsx", "lib/designs.ts")),
    ...designs.map((d) => page(`/designs/${d.slug}/`, 0.6, designData)),
    page("/insights/", 0.8, changed("app/insights/page.tsx", "lib/insights.ts", "lib/knowledge.ts")),
    ...topics.map((t) => page(`/insights/topics/${t.slug}/`, 0.7, changed("app/insights/topics/[topic]/page.tsx", "lib/knowledge.ts"))),
    ...insights.map((i) => page(`/insights/${i.slug}/`, 0.5, new Date(i.date), "yearly")),
    page("/shop/", 0.9, changed("app/shop/page.tsx", "components/shop.tsx", "lib/products.ts")),
    page("/perimeter-wall-calculator/", 0.9, changed("app/perimeter-wall-calculator/page.tsx", "lib/wall.ts")),
    page("/roofing-sheets-calculator/", 0.8, changed("app/roofing-sheets-calculator/page.tsx", "lib/roofing-calc.ts")),
    page("/solar-calculator/", 0.8, changed("app/solar-calculator/page.tsx", "lib/solar.ts")),
    page("/waterproofing-calculator/", 0.8, changed("app/waterproofing-calculator/page.tsx", "lib/waterproofing-calc.ts")),
    page("/privacy/", 0.3, changed("app/privacy/page.tsx")),
    page("/capability-statement/", 0.7, changed("app/capability-statement/page.tsx")),
    page("/building-materials-calculator/", 0.8, changed("app/building-materials-calculator/page.tsx")),
    page("/hybrid-solar-wind-systems/", 0.8, changed("app/hybrid-solar-wind-systems/page.tsx")),
    page("/build-in-kenya-from-abroad/", 0.8, changed("app/build-in-kenya-from-abroad/page.tsx")),
    page("/contractor-checklist/", 0.8, changed("app/contractor-checklist/page.tsx", "lib/checklist.ts")),
    page("/developers/", 0.9, changed("app/developers/page.tsx")),
    ...developerTypes.map((d) => page(`/developers/${d.slug}/`, 0.8, changed("app/developers/[type]/page.tsx", "lib/developer-types.ts"))),
    page("/rental-block-calculator/", 0.9, changed("app/rental-block-calculator/page.tsx", "lib/rental-block.ts")),
    page("/building-with-a-construction-loan/", 0.8, changed("app/building-with-a-construction-loan/page.tsx", "lib/loan-checklist.ts")),
    page("/house-cost-calculator/", 0.8, changed("app/house-cost-calculator/page.tsx", "lib/house-cost.ts")),
    page("/get-a-quote/", 0.9, changed("app/get-a-quote/page.tsx", "lib/quote.ts")),
    page("/services/", 0.8, changed("app/services/page.tsx", "lib/services.ts")),
    ...services.map((x) => page(`/services/${x.slug}/`, 0.9, serviceData)),
    page("/bill-of-quantities-service/", 0.9, changed("app/bill-of-quantities-service/page.tsx")),
    page("/site-supervision/", 0.9, changed("app/site-supervision/page.tsx", "components/service-landing.tsx")),
    page("/building-inspection/", 0.9, changed("app/building-inspection/page.tsx", "components/service-landing.tsx")),
    page("/book-a-site-visit/", 0.8, changed("app/book-a-site-visit/page.tsx", "components/site-visit-form.tsx")),
    page("/locations/", 0.8, changed("app/locations/page.tsx", "lib/locations.ts")),
    ...locations.map((l) => page(`/locations/${l.slug}/`, 0.9, locationData)),
    page("/contact/", 0.8, changed("app/contact/page.tsx", "lib/site.ts")),
  ];
}
