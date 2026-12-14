import Link from "@/components/link";
import { ArrowUpRight } from "lucide-react";
import { CtaPanel, Footer, Nav, PageHero, SectionHead, wrap } from "@/components/chrome";
import { JsonLd } from "@/components/json-ld";
import { ShareButtons } from "@/components/share-buttons";
import { RoofingCalculator } from "@/components/roofing-calculator";
import { roofRatePerM2 } from "@/lib/insights-rates";
import { ksh } from "@/lib/wall";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { ROOF_FACTOR, SHEET_M, houseSizes, roofFor } from "@/lib/house-quantities";

const bungalows = houseSizes.filter((h) => h.beds <= 4).map((h) => ({ ...h, ...roofFor(h.area) }));

const path = "/roofing-sheets-calculator/";

export const metadata = pageMeta({
  title: "Free Roofing Sheets Calculator: How Many Iron Sheets?",
  description:
    "Enter your roof width and length, pick corrugated or box profile, and get the number of sheets and total metres in seconds. Sheets delivered free.",
  path,
  image: "roofing-sheets-calculator",
});

const included = [
  "Roof width divided by the effective cover of one sheet, rounded up",
  "Effective cover, not full width, because neighbouring sheets overlap",
  "Each sheet runs ridge to eaves, with the overhang added",
  "A few spare sheets for cutting and damage",
  "Ridge caps, flashings and fixings counted separately",
];

const faqs = [
  {
    q: "How many iron sheets for a 2 or 3 bedroom house?",
    a: `For a bungalow with a simple gable roof, a 2 bedroom house of about 80 m² needs about ${bungalows[1]!.sheets3m} corrugated sheets of ${SHEET_M} m, and a 3 bedroom house of about 120 m² about ${bungalows[2]!.sheets3m}. Box profile is sold by the metre: about ${bungalows[1]!.boxMetres} m and ${bungalows[2]!.boxMetres} m. The table below gives 1 to 4 bedrooms.`,
  },
  {
    q: "Why does the count use effective cover?",
    a: "A corrugated sheet is 865 mm wide but covers 762 mm once it overlaps its neighbour. Counting by full width gives too few sheets.",
  },
  {
    q: "How many sheets for a 10 m by 4 m roof?",
    a: "With two slopes of 10 m by 4 m in corrugated sheet, you need 14 sheets across each slope, so 28 sheets, each 4 m long, plus a few spare.",
  },
  {
    q: "How do I measure a sloping roof?",
    a: "Measure along the slope, from the ridge down to the edge of the eaves, not across the floor plan. If you only have the plan, the slope is a little longer than half the building width, and more for a steep roof. Add the overhang at the eaves.",
  },
  {
    q: "Does it work for a hip roof?",
    a: "The calculator counts rectangular slopes. A hip roof has triangular ends that need cut sheets, so add about 10% for cutting, or send us the drawings and we count it properly.",
  },
  {
    q: "Which gauge should I buy?",
    a: "Gauge 28 is common for homes. Gauge 30 is thinner and cheaper, and gauge 26 is thicker for exposed or windy sites. Our iron sheets guide explains gauges and profiles.",
  },
  {
    q: "What does a roof cost per m²?",
    a: `In a recent Redbay bill of quantities, a complete roof of treated timber with gauge 28 pre-painted sheets, gutters and fascia came to about ${ksh(roofRatePerM2)} per m² of roof, supply and fix. The roofing cost guide shows the breakdown.`,
  },
  {
    q: "Does this include price?",
    a: "The count does not. Sheet prices change often with gauge, profile and finish. Send us the count and we quote the materials and labour together.",
  },
];

export default function RoofingCalculatorPage() {
  const appLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Roofing sheets calculator",
    url: `${site.url}${path}`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "KES" },
    provider: { "@id": `${site.url}/#organization` },
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <Nav />
      <main id="main">
        <JsonLd data={appLd} />
        <JsonLd data={faqLd} />
        <PageHero
          crumbs={[{ name: "Roofing sheets calculator", path }]}
          label="Calculator"
          title="How many iron sheets does your roof need?"
          intro="Enter your roof size and sheet profile for an instant count of iron sheets, then send it to us for a roofing quote."
        >
          <RoofingCalculator />
        </PageHero>

        <section className="border-t border-line py-24 md:py-28">
          <div className={`${wrap} grid gap-12 lg:grid-cols-2`}>
            <div>
              <SectionHead label="The method" title="How the count is worked out" center={false} />
              <ul className="mt-10 space-y-3">
                {included.map((x) => (
                  <li key={x} className="flex gap-3 text-lg leading-relaxed text-charcoal">
                    <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-red" aria-hidden="true" />
                    {x}
                  </li>
                ))}
              </ul>
              <Link
                href="/insights/types-of-iron-sheets-kenya/"
                className="mt-8 inline-flex items-center gap-1.5 text-lg font-medium text-charcoal-deep underline-offset-4 hover:underline"
              >
                Types of iron sheets explained <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/insights/roofing-cost-per-square-metre-kenya/"
                className="mt-3 flex items-center gap-1.5 text-lg font-medium text-charcoal-deep underline-offset-4 hover:underline"
              >
                Roofing cost per square metre <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="space-y-3">
              {faqs.map((f, i) => (
                <details key={f.q} className="group rounded-2xl bg-mist p-6 open:pb-7" {...(i === 0 ? { open: true } : {})}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold tracking-tight [&::-webkit-details-marker]:hidden">
                    <h3>{f.q}</h3>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-charcoal-deep text-white transition-transform group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-[15px] leading-relaxed text-slate">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>


        <section id="by-bedrooms" className="bg-mist py-24 md:py-28">
          <div className={wrap}>
            <SectionHead
              label="Quick answer"
              title="How many iron sheets for a 1, 2, 3 or 4 bedroom house?"
              text={`For a bungalow with a simple two-slope roof. Use the calculator above with your real roof size for an exact count.`}
            />
            <div className="mx-auto mt-12 max-w-3xl overflow-x-auto rounded-3xl border border-line bg-white">
              <table className="w-full text-left text-[15px]">
                <thead className="border-b border-line text-sm text-slate">
                  <tr>
                    <th scope="col" className="px-5 py-4 font-medium">House</th>
                    <th scope="col" className="hidden px-5 py-4 font-medium sm:table-cell">Roof area</th>
                    <th scope="col" className="px-5 py-4 font-medium">Corrugated sheets, {SHEET_M} m</th>
                    <th scope="col" className="px-5 py-4 font-medium">Or box profile</th>
                  </tr>
                </thead>
                <tbody>
                  {bungalows.map((b) => (
                    <tr key={b.beds} className="border-b border-line last:border-0">
                      <th scope="row" className="px-5 py-4 font-semibold text-charcoal-deep">
                        {b.beds} bedroom{b.beds > 1 ? "s" : ""}
                        <span className="block whitespace-nowrap text-sm font-normal text-slate">about {b.area} m²</span>
                      </th>
                      <td className="hidden whitespace-nowrap px-5 py-4 sm:table-cell">about {b.roof} m²</td>
                      <td className="px-5 py-4 font-semibold">about {b.sheets3m}</td>
                      <td className="whitespace-nowrap px-5 py-4 font-semibold">about {b.boxMetres} m</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mx-auto mt-6 max-w-3xl text-[15px] leading-relaxed text-slate">
              The roof is taken as about {ROOF_FACTOR} times the floor area, for a 20 to 25° slope and a 600 mm overhang, with 5% spare. A hip roof, a steeper pitch or a bigger overhang needs more. A maisonette only needs a roof over its ground floor, so it needs fewer sheets than a bungalow with the same number of bedrooms.
            </p>
          </div>
        </section>

        <div className="pb-12">
          <div className={wrap}>
            <ShareButtons path="/roofing-sheets-calculator/" title="Roofing sheets calculator: how many iron sheets does your roof need?" />
          </div>
        </div>

        <CtaPanel
          title="Ready for a roofing quote?"
          text="Send us the roof size, the site location and a few photos. We count the sheets and give you one fixed price for materials and labour."
          message="Hello Redbay Group, I would like a quote for roofing. My site is in:"
          button="Get a roofing quote on WhatsApp"
        />
      </main>
      <Footer />
    </>
  );
}
