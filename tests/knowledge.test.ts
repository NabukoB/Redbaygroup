// The Knowledge Hub: every guide sits in exactly one topic, and every link on a topic points somewhere real.
import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { insights } from "@/lib/insights";
import { guideCalc, guideHelp, topics } from "@/lib/knowledge";
import { services } from "@/lib/services";
import { companies, companyHref } from "@/lib/site";

const known = new Set([
  "/", "/projects/", "/designs/", "/services/", "/contact/", "/bill-of-quantities-service/", "/site-supervision/", "/building-inspection/", "/book-a-site-visit/",
  "/house-cost-calculator/", "/developers/", "/rental-block-calculator/", "/building-with-a-construction-loan/", "/developers/rental-blocks/", "/developers/hostels-and-student-housing/", "/developers/schools-and-institutions/", "/developers/gated-plots-and-site-works/", "/build-in-kenya-from-abroad/", "/hybrid-solar-wind-systems/", "/building-materials-calculator/", "/capability-statement/", "/privacy/", "/contractor-checklist/", "/perimeter-wall-calculator/", "/roofing-sheets-calculator/", "/waterproofing-calculator/", "/solar-calculator/", "/shop/",
  ...services.map((s) => `/services/${s.slug}/`),
  ...companies.map(companyHref),
]);

describe("knowledge hub", () => {
  it("puts every guide in exactly one topic", () => {
    const all = topics.flatMap((t) => t.guides);
    expect(all.filter((s, i) => all.indexOf(s) !== i)).toEqual([]);
    expect(insights.map((i) => i.slug).filter((s) => !all.includes(s))).toEqual([]);
    for (const s of all) expect(insights.some((i) => i.slug === s), s).toBe(true);
  });
  it("has unique topic slugs and sensible page text", () => {
    expect(new Set(topics.map((t) => t.slug)).size).toBe(topics.length);
    for (const t of topics) {
      expect(t.seoTitle.length, t.slug).toBeLessThanOrEqual(55);
      expect(t.seoDescription.length, t.slug).toBeGreaterThanOrEqual(70);
      expect(t.seoDescription.length, t.slug).toBeLessThanOrEqual(160);
      expect(t.help.length, t.slug).toBeGreaterThanOrEqual(2);
    }
  });
  it("only links to pages that exist", () => {
    for (const t of topics) for (const h of t.help) expect(known.has(h.href), `${t.slug}: ${h.href}`).toBe(true);
  });
  it("sends each per-guide help list to real guides and real pages", () => {
    for (const [slug, list] of Object.entries(guideHelp)) {
      expect(insights.some((i) => i.slug === slug), slug).toBe(true);
      expect(list.length, slug).toBeGreaterThanOrEqual(2);
      for (const h of list) expect(known.has(h.href.split(/[?#]/)[0]!), `${slug}: ${h.href}`).toBe(true);
    }
  });
  it("links to the site setup service from the wall pages", () => {
    for (const s of ["perimeter-wall-cost-kenya", "perimeter-walls-what-to-know"]) expect(guideHelp[s]!.some((h) => h.href === "/services/site-setup/"), s).toBe(true);
  });
  it("has a share image for every guide, topic and page that names one", () => {
    const names = [
      "hub", "contractor-checklist", "roofing-sheets-calculator", "waterproofing-calculator", "solar-calculator", "house-cost-calculator", "perimeter-wall-calculator", "build-in-kenya-from-abroad", "hybrid-solar-wind-systems", "building-materials-calculator", "capability-statement", "site-supervision", "building-inspection", "book-a-site-visit",
      ...topics.map((t) => `t-${t.slug}`),
      ...insights.map((i) => `g-${i.slug}`),
    ];
    for (const n of names) expect(existsSync(join(process.cwd(), "public", "share", `${n}.png`)), `run scripts/make-share-cards.sh: missing ${n}`).toBe(true);
  });
});

describe("guide calculator links", () => {
  it("point from real guides to real calculator pages", () => {
    const slugs = insights.map((i) => i.slug);
    for (const [slug, c] of Object.entries(guideCalc)) {
      expect(slugs).toContain(slug);
      expect(existsSync(join(process.cwd(), "app", c.href.replace(/^\/|\/$/g, ""), "page.tsx"))).toBe(true);
    }
  });
});
