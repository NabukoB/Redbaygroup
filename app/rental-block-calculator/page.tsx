import Link from "@/components/link";
import { ArrowUpRight } from "lucide-react";
import { CtaPanel, Footer, Nav, PageHero, SectionHead, wrap } from "@/components/chrome";
import { JsonLd } from "@/components/json-ld";
import { ShareButtons } from "@/components/share-buttons";
import { RentalCalculator } from "@/components/rental-calculator";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const path = "/rental-block-calculator/";

export const metadata = pageMeta({
  title: "Rental Block Cost Calculator Kenya",
  description:
    "Estimate what a rental block or apartment building costs to build in Kenya from your units and unit size, and see a rough payback from your expected rent.",
  path,
});

const how = [
  "Build cost uses Redbay's guide rates per m² for the building, the same as our house cost calculator",
  "Floor area is units times unit size, plus an allowance for stairs, corridors and the entrance that you can change",
  "Payback is build cost divided by the rent you enter, with the share of units you expect to let",
  "Land, approvals, the perimeter wall, loan interest, management, repairs and tax are not included",
];

const faqs = [
  {
    q: "How much does it cost to build a rental block in Kenya?",
    a: "It depends on the number and size of units, the finish and your site. Enter your numbers in the planner for a guide figure at Redbay's rates per square metre. A bill of quantities from your drawings gives the firm cost.",
  },
  {
    q: "Is this a quote?",
    a: "No. It is a guide so you can test an idea before you spend on drawings. We give a firm price after pricing your drawings in a bill of quantities, with labour and materials listed separately.",
  },
  {
    q: "What does the payback number mean?",
    a: "It is the build cost divided by one year of the rent you expect. It leaves out land, loan interest, management, repairs and tax, so a real return will be lower. Use it to compare ideas, not as a promise.",
  },
];

export default function RentalBlockPage() {
  const appLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Rental block cost calculator",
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
          crumbs={[{ name: "Developers", path: "/developers/" }, { name: "Rental block calculator", path }]}
          label="Calculator"
          title="What does your rental block cost to build?"
          intro="Enter the number of units and their size for a guide build cost, then add the rent you expect for a rough payback. Send it to us for a bill of quantities and a real quote."
        >
          <RentalCalculator />
        </PageHero>

        <section className="border-t border-line py-24 md:py-28">
          <div className={`${wrap} grid gap-12 lg:grid-cols-2`}>
            <div>
              <SectionHead label="How it works" title="What the planner counts" center={false} />
              <ul className="mt-10 space-y-3">
                {how.map((x) => (
                  <li key={x} className="flex gap-3 text-lg leading-relaxed text-charcoal">
                    <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-red" aria-hidden="true" />
                    {x}
                  </li>
                ))}
              </ul>
              {[
                ["/developers/", "How Redbay works with developers"],
                ["/house-cost-calculator/", "House cost calculator"],
                ["/bill-of-quantities-service/", "Get a bill of quantities for your plan"],
                ["/services/project-management/", "Project management for your build"],
              ].map(([href, label], i) => (
                <Link key={href} href={href!} className={`${i === 0 ? "mt-8 inline-flex" : "mt-4 flex"} items-center gap-1.5 text-lg font-medium text-charcoal-deep underline-offset-4 hover:underline`}>
                  {label} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              ))}
            </div>
            <div className="space-y-3">
              {faqs.map((f, i) => (
                <details key={f.q} className="group rounded-2xl bg-mist p-6 open:pb-7" {...(i === 0 ? { open: true } : {})}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold tracking-tight [&::-webkit-details-marker]:hidden">
                    <h3>{f.q}</h3>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-charcoal-deep text-white transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <p className="mt-3 text-[15px] leading-relaxed text-slate">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <div className="pb-12">
          <div className={wrap}>
            <ShareButtons path={path} title="Rental block cost calculator for Kenya" />
          </div>
        </div>

        <CtaPanel
          title="Ready to price your development?"
          text="Send your drawings, or just the number of units and the plot location. We reply with a bill of quantities and one fixed price."
          message="[Rental calculator] Hello Redbay Group, I am planning a rental development and would like a BoQ and a quote. My plot is in: "
        />
      </main>
      <Footer />
    </>
  );
}
