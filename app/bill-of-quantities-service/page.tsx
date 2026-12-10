import Link from "@/components/link";
import { ArrowUpRight } from "lucide-react";
import { CtaPanel, Footer, Nav, PageHero, SectionHead, wrap } from "@/components/chrome";
import { JsonLd } from "@/components/json-ld";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { ksh } from "@/lib/wall";

// BoQ fee per m² of floor area, all floors (set by the director, December 2026)
const BOQ_RATE = 150;
const examples = [
  { what: "2 bedroom house", m2: 80 },
  { what: "3 bedroom bungalow", m2: 120 },
  { what: "4 bedroom maisonette", m2: 180 },
  { what: "12-unit rental block", m2: 620 },
];

const path = "/bill-of-quantities-service/";

export const metadata = pageMeta({
  title: "Bill of Quantities (BoQ) Service in Kenya",
  description:
    "An itemised BoQ from your drawings: KSh 150 per m² of floor area, ready in 72 hours for a home. Labour and materials split, so you know the real cost.",
  path,
});

const youGet = [
  "Every item measured from your drawings: site preparation, foundations, walling, roof, doors and windows, floor slab, external works and finishes",
  "A rate for every item, with labour and materials shown separately",
  "Totals for each building phase, with an estimated time in weeks, so you can build in phases as money allows",
  "A list of the main materials with quantities, in the sizes and units sold in Kenya",
  "A clear list of what is included and what is not",
  "A summary you can use to compare other builders' quotes line by line",
];

const steps = [
  { t: "Send your drawings", d: "Architectural drawings, and structural drawings if you have them, with the site location." },
  { t: "We confirm the fee", d: "We work out the floor area from the drawings and confirm the fee." },
  { t: "We measure and price", d: "Every item is measured from the drawings and priced at current rates for your area." },
  { t: "You get the BoQ", d: "Within 72 hours for a home, or 5 days for a commercial building: a PDF with a summary by phase and the full itemised bill. We go through it with you." },
];

const send = [
  "Architectural drawings: plans, elevations and sections",
  "Structural drawings, if you have them",
  "The site location",
  "The finishes you have in mind: basic, standard or high-end",
];

const faqs = [
  {
    q: "Why do I need a bill of quantities?",
    a: "A BoQ tells you what your building will really cost before you start, shows you where the money goes, and lets you compare builders fairly. Without one, cheap quotes often leave items out that come back later as extra costs.",
  },
  {
    q: "How much does a BoQ cost?",
    a: `${ksh(BOQ_RATE)} per m² of floor area, counting all floors. A 120 m² bungalow is ${ksh(120 * BOQ_RATE)} and a 180 m² maisonette ${ksh(180 * BOQ_RATE)}. We confirm the floor area from your drawings before we start.`,
  },
  {
    q: "Do I have to hire you to build?",
    a: "No. The BoQ is yours to use however you choose, including to get quotes from other builders. If you do build with us, it becomes the basis of our fixed quotation.",
  },
  {
    q: "How long does a BoQ take?",
    a: "72 hours for a home and 5 days for a commercial building, counted from when we have complete drawings and the fee is confirmed. Missing or unclear drawings add time, so send everything you have at once.",
  },
  {
    q: "Can I use the BoQ to plan funding or a loan?",
    a: "Yes. The phase totals show how much each stage needs, so you can line up money stage by stage or share it with a lender. Our guide on using a BoQ to plan funding explains how.",
  },
  {
    q: "What if my drawings change?",
    a: "Tell us early. We update the BoQ to match the new drawings, so the figures stay true to what will be built.",
  },
  {
    q: "Can you prepare a BoQ without drawings?",
    a: "We need drawings to measure accurately. If you do not have them yet, we can give you a rough budget from a description of the house and advise on getting drawings done.",
  },
];

export default function BoqServicePage() {
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Bill of quantities preparation",
    serviceType: "Bill of quantities (BoQ) preparation",
    description: "Itemised bills of quantities measured from building drawings, for homes, schools and commercial buildings in Kenya.",
    url: `${site.url}${path}`,
    provider: { "@id": `${site.url}/#organization` },
    areaServed: { "@type": "Country", name: "Kenya" },
    offers: {
      "@type": "Offer",
      priceCurrency: "KES",
      priceSpecification: { "@type": "UnitPriceSpecification", price: BOQ_RATE, priceCurrency: "KES", unitText: "m² of floor area" },
    },
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const message = "Hello Redbay Group, I would like a bill of quantities for my drawings. My site is in: ";

  return (
    <>
      <Nav />
      <main id="main">
        <JsonLd data={serviceLd} />
        <JsonLd data={faqLd} />
        <PageHero
          crumbs={[{ name: "Bill of quantities service", path }]}
          label="BoQ service"
          title="Know the real cost before you build."
          intro="Send us your drawings and we will prepare an itemised bill of quantities: every item measured and priced, so you can budget, build in phases and compare quotes with confidence."
        />

        <section className="border-t border-line py-24 md:py-28">
          <div className={`${wrap} grid gap-12 lg:grid-cols-2`}>
            <div>
              <SectionHead label="What you get" title="An itemised BoQ for your building" center={false} />
              <ul className="mt-10 space-y-3">
                {youGet.map((x) => (
                  <li key={x} className="flex gap-3 text-lg leading-relaxed text-charcoal">
                    <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-red" aria-hidden="true" />
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-charcoal-deep p-8 text-white md:p-10">
              <h2 className="text-xl font-semibold">What to send us</h2>
              <ul className="mt-6 space-y-3">
                {send.map((x) => (
                  <li key={x} className="flex gap-3 text-[15px] leading-relaxed">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red" aria-hidden="true" />
                    {x}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-white/10 pt-5 text-[15px] leading-relaxed text-white/70">
                The fee is {ksh(BOQ_RATE)} per m² of floor area, confirmed from your drawings before we start. Ready in 72 hours for a home, 5 days for a commercial building. The BoQ is yours to keep and use, whether or not you build with us.
              </p>
              <a
                href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex h-12 items-center rounded-full bg-red px-6 text-[15px] font-semibold text-white transition-colors hover:bg-red/90"
              >
                Send drawings on WhatsApp
              </a>
            </div>
          </div>
        </section>

        <section className="border-t border-line py-24 md:py-28">
          <div className={wrap}>
            <SectionHead label="Price" title={`${ksh(BOQ_RATE)} per m² of floor area`} text="Counting all floors. No VAT is added. A few examples:" />
            <ul className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {examples.map((e) => (
                <li key={e.what} className="rounded-2xl border border-line p-6">
                  <p className="text-sm text-slate">{e.what}, about {e.m2} m²</p>
                  <p className="mt-2 text-2xl font-semibold tracking-tight">{ksh(e.m2 * BOQ_RATE)}</p>
                </li>
              ))}
            </ul>
            <p className="mx-auto mt-6 max-w-3xl text-center text-[15px] leading-relaxed text-slate">
              For a building that costs millions, the BoQ is a small share of the budget, and it is the document that stops costs from being missed.
            </p>
          </div>
        </section>

        <section className="border-t border-line py-24 md:py-28">
          <div className={wrap}>
            <SectionHead label="How it works" title="From drawings to a priced BoQ" />
            <ol className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-4">
              {steps.map((s, i) => (
                <li key={s.t} className="rounded-2xl bg-mist p-6">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-charcoal-deep text-sm font-semibold text-white">{i + 1}</span>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight">{s.t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-mist py-24 md:py-28">
          <div className={wrap}>
            <SectionHead label="FAQ" title="Common questions" />
            <div className="mx-auto mt-12 max-w-3xl space-y-3">
              {faqs.map((f, i) => (
                <details key={f.q} className="group rounded-2xl bg-white p-6 open:pb-7" {...(i === 0 ? { open: true } : {})}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold tracking-tight [&::-webkit-details-marker]:hidden">
                    <h3>{f.q}</h3>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-charcoal-deep text-white transition-transform group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-slate">{f.a}</p>
                </details>
              ))}
            </div>
            <div className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-x-8 gap-y-3">
              <Link href="/insights/how-to-read-a-bill-of-quantities/" className="inline-flex items-center gap-1.5 font-medium underline-offset-4 hover:underline">
                How to read a BoQ <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/insights/does-your-quotation-include-everything/" className="inline-flex items-center gap-1.5 font-medium underline-offset-4 hover:underline">
                Does your quotation include everything? <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/insights/using-a-boq-to-plan-funding-kenya/" className="inline-flex items-center gap-1.5 font-medium underline-offset-4 hover:underline">
                Using a BoQ to plan funding <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/building-with-a-construction-loan/" className="inline-flex items-center gap-1.5 font-medium underline-offset-4 hover:underline">
                Building with a construction loan <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/insights/labour-cost-to-build-a-house-kenya/" className="inline-flex items-center gap-1.5 font-medium underline-offset-4 hover:underline">
                Labour cost of building a house <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <CtaPanel
          title="Get your bill of quantities."
          text={`Send your drawings and the site location on WhatsApp. ${ksh(BOQ_RATE)} per m² of floor area, ready in 72 hours for a home or 5 days for a commercial building.`}
          message={message}
          button="Send drawings on WhatsApp"
        />
      </main>
      <Footer />
    </>
  );
}
