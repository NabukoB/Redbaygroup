import Link from "@/components/link";
import { ArrowUpRight } from "lucide-react";
import { CtaPanel, Footer, Nav, PageHero, SectionHead, wrap } from "@/components/chrome";
import { JsonLd } from "@/components/json-ld";
import { ShareButtons } from "@/components/share-buttons";
import { WaterproofingCalculator } from "@/components/waterproofing-calculator";
import { INSTALL_APP, ROLLS_PER_GAS, INSTALL_CEMENTITIOUS, KIT_COVER_M2, ROLL_COVER_M2 } from "@/lib/waterproofing-calc";
import { ksh } from "@/lib/wall";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const path = "/waterproofing-calculator/";

export const metadata = pageMeta({
  title: "Waterproofing Calculator Kenya: Rolls, Kits and Cost",
  description:
    "Enter the area of your roof, bathroom or tank and get the APP membrane rolls, primer or cementitious kits you need, with materials and installation priced.",
  path,
  image: "waterproofing-calculator",
});

const included = [
  `APP membrane rolls are 1 m by 10 m. After the side and end overlaps, we count about ${ROLL_COVER_M2} m² of cover per roll`,
  `Gas to torch the membrane: one 13 kg cylinder lays about ${ROLLS_PER_GAS} rolls`,
  "Bitumen primer at about 0.3 litres per m², so one 20 litre drum primes about 65 m²",
  `Cementitious waterproofing goes on in two coats, about 3.5 kg per m², so one 25 kg kit covers about ${KIT_COVER_M2} m²`,
  `Installation at ${ksh(INSTALL_APP)} per m² for APP membrane and ${ksh(INSTALL_CEMENTITIOUS)} per m² for cementitious coating`,
  "Repairs to cracks, screeds to fall and protection layers are priced after a site visit",
];

const faqs = [
  {
    q: "Which waterproofing should I choose?",
    a: "Use APP torch-on membrane for flat roofs, terraces, roof slabs and foundations. Take 5 mm if it stays exposed to sun and foot traffic, and 3.5 mm if it will be covered by screed, tiles or soil. Use cementitious coating for bathrooms, showers, balconies under tiles, water tanks and basement walls.",
  },
  {
    q: "How many APP rolls for a 50 m² roof?",
    a: `About ${Math.ceil(50 / ROLL_COVER_M2)} rolls. Each roll is 10 m², but the overlaps between rolls use some of it, so we count ${ROLL_COVER_M2} m² per roll. Add the upstands around the edges: the edge length times about 0.15 m.`,
  },
  {
    q: "How many cementitious kits for a bathroom?",
    a: `Measure the floor and the walls up to shower height. A small bathroom with a 4 m² floor and 8 m² of shower walls is 12 m², so about ${Math.ceil(12 / KIT_COVER_M2)} kits for two coats.`,
  },
  {
    q: "Do I need primer under APP membrane?",
    a: "Yes. The primer seals the dust on the slab so the torched membrane sticks. Skipping it is one of the most common reasons a membrane lifts and leaks.",
  },
  {
    q: "Is the estimate a quote?",
    a: "No. Send us the size and a few photos and we give a free quote. After a site visit we confirm the exact price, including any crack repairs or screed needed before waterproofing.",
  },
];

export default function WaterproofingCalculatorPage() {
  const appLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Waterproofing calculator",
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
          crumbs={[{ name: "Waterproofing calculator", path }]}
          label="Calculator"
          title="How much waterproofing do you need?"
          intro="Pick what you are waterproofing and enter the area. You get the rolls, primer or kits you need and an estimate for materials and installation, then a free quote on WhatsApp."
        >
          <WaterproofingCalculator />
        </PageHero>

        <section className="border-t border-line py-24 md:py-28">
          <div className={`${wrap} grid gap-12 lg:grid-cols-2`}>
            <div>
              <SectionHead label="The method" title="How the estimate is worked out" center={false} />
              <ul className="mt-10 space-y-3">
                {included.map((x) => (
                  <li key={x} className="flex gap-3 text-lg leading-relaxed text-charcoal">
                    <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-red" aria-hidden="true" />
                    {x}
                  </li>
                ))}
              </ul>
              <Link href="/shop/?c=waterproofing" className="mt-8 inline-flex items-center gap-1.5 text-lg font-medium text-charcoal-deep underline-offset-4 hover:underline">
                Buy waterproofing materials <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/services/waterproofing/" className="mt-3 flex items-center gap-1.5 text-lg font-medium text-charcoal-deep underline-offset-4 hover:underline">
                Our waterproofing service <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/insights/choosing-a-waterproofing-method/" className="mt-3 flex items-center gap-1.5 text-lg font-medium text-charcoal-deep underline-offset-4 hover:underline">
                Choosing a waterproofing method <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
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
            <ShareButtons path={path} title="Waterproofing calculator: how many rolls or kits do you need?" />
          </div>
        </div>

        <CtaPanel
          title="Want a free waterproofing quote?"
          text="Send us the size, a few photos and where the site is. We confirm the exact price after a free site visit, with materials and labour shown separately."
          message="Hello Redbay Group, I would like a free waterproofing quote. My site is in:"
          button="Get a free quote on WhatsApp"
        />
      </main>
      <Footer />
    </>
  );
}
