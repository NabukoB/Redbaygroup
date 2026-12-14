import Link from "@/components/link";
import { ArrowUpRight } from "lucide-react";
import { CtaPanel, Footer, Nav, PageHero, SectionHead, wrap } from "@/components/chrome";
import { JsonLd } from "@/components/json-ld";
import { ShareButtons } from "@/components/share-buttons";
import { HouseCalculator } from "@/components/house-calculator";
import { QuoteForm } from "@/components/quote-form";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const path = "/house-cost-calculator/";

export const metadata = pageMeta({
  title: "House Construction Cost Calculator Kenya",
  description:
    "Estimate what a house costs to build in Kenya per square metre. Redbay guide rates for basic, standard and luxury finishes, and the published IQSK figures.",
  path,
  image: "house-cost-calculator",
});

const included = [
  "Redbay guide rates per m² for the building: basic KSh 42,000, standard KSh 45,000 to 50,000, luxury KSh 60,000 to 95,000",
  "For comparison, the Institute of Quantity Surveyors of Kenya (IQSK) figures reported in October 2025: KSh 48,750 per m² for a standard bungalow and KSh 84,000 for a luxury maisonette in Nairobi and Central",
  "Costs are for the building only, not land, approvals or the perimeter wall",
  "Your own cost depends on drawings, finishes, soil and access",
];

const faqs = [
  {
    q: "How much does it cost to build a house in Kenya per square metre?",
    a: "Our guide rates are about KSh 42,000 per m² for a basic finish, KSh 45,000 to 50,000 for standard and KSh 60,000 to 95,000 for luxury, high-end work. Published IQSK figures for Nairobi and Central are about KSh 48,750 for a standard bungalow and KSh 84,000 for a luxury maisonette. The real figure for your house depends on your drawings and finishes.",
  },
  {
    q: "Is this a Redbay price?",
    a: "It is our guide rate, so you can plan a budget. It is not a quote. We give a firm price after pricing your drawings in a bill of quantities.",
  },
  {
    q: "How do I get an exact cost?",
    a: "Send us your drawings. We prepare a bill of quantities that lists every item with quantities and one fixed price.",
  },
];

export default function HouseCalculatorPage() {
  const appLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "House cost calculator",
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
          crumbs={[{ name: "House cost calculator", path }]}
          label="Calculator"
          title="What does it cost to build your house?"
          intro="Enter the floor area and pick a finish level for a guide estimate, then send it to us for a bill of quantities and a real quote."
        >
          <HouseCalculator />
        </PageHero>

        <section id="project" className="scroll-mt-20 border-t border-line py-24 md:py-28">
          <div className={wrap}>
            <SectionHead label="Next step" title="Ready for a real price?" text="Leave your name and number, or send it on WhatsApp. We reply with what we need to give you a firm price." />
            <div className="mx-auto mt-12 max-w-3xl">
              <QuoteForm simple defaultType="New home" fromCalculator="House calculator" />
            </div>
          </div>
        </section>

        <section className="border-t border-line py-24 md:py-28">
          <div className={`${wrap} grid gap-12 lg:grid-cols-2`}>
            <div>
              <SectionHead label="The figures" title="Where the numbers come from" center={false} />
              <ul className="mt-10 space-y-3">
                {included.map((x) => (
                  <li key={x} className="flex gap-3 text-lg leading-relaxed text-charcoal">
                    <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-red" aria-hidden="true" />
                    {x}
                  </li>
                ))}
              </ul>
              <Link
                href="/insights/cost-of-building-a-house-per-square-metre-kenya/"
                className="mt-8 inline-flex items-center gap-1.5 text-lg font-medium text-charcoal-deep underline-offset-4 hover:underline"
              >
                How building costs are worked out <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/insights/how-many-blocks-and-bags-of-cement-for-a-house/"
                className="mt-4 flex items-center gap-1.5 text-lg font-medium text-charcoal-deep underline-offset-4 hover:underline"
              >
                How many blocks and bags of cement a house needs <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/bill-of-quantities-service/"
                className="mt-4 flex items-center gap-1.5 text-lg font-medium text-charcoal-deep underline-offset-4 hover:underline"
              >
                Get a bill of quantities for your plan <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/build-in-kenya-from-abroad/"
                className="mt-4 flex items-center gap-1.5 text-lg font-medium text-charcoal-deep underline-offset-4 hover:underline"
              >
                Building from abroad? How we manage it <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/building-with-a-construction-loan/"
                className="mt-4 flex items-center gap-1.5 text-lg font-medium text-charcoal-deep underline-offset-4 hover:underline"
              >
                Building with a loan or mortgage? What the bank needs <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/book-a-site-visit/"
                className="mt-4 flex items-center gap-1.5 text-lg font-medium text-charcoal-deep underline-offset-4 hover:underline"
              >
                Book a site visit <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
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


        <div className="pb-12">
          <div className={wrap}>
            <ShareButtons path="/house-cost-calculator/" title="House cost calculator for Kenya" />
          </div>
        </div>

        <CtaPanel
          title="Want the real number?"
          text="Send us your drawings and the site location. We prepare a bill of quantities with labour and materials listed separately, and one fixed price."
          message="Hello Redbay Group, I would like a bill of quantities and quote for my house. My site is in:"
          button="Get a house quote on WhatsApp"
        />
      </main>
      <Footer />
    </>
  );
}
