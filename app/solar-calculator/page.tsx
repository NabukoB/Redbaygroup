import Link from "@/components/link";
import { ArrowUpRight } from "lucide-react";
import { CtaPanel, Footer, Nav, PageHero, SectionHead, wrap } from "@/components/chrome";
import { JsonLd } from "@/components/json-ld";
import { ShareButtons } from "@/components/share-buttons";
import { SolarCalculator } from "@/components/solar-calculator";
import { KWH_PER_KWP, PANEL_W, TARIFF, packages } from "@/lib/solar";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const path = "/solar-calculator/";

export const metadata = pageMeta({
  title: "Solar Calculator Kenya: What Size System Do You Need?",
  description:
    "Enter your Kenya Power bill or your appliances and see the solar system that covers it: 1 kW, 3 kW or 5 kW, with panels, inverter and battery. Free quote.",
  path,
  image: "solar-calculator",
});

const method = [
  `A Kenya Power unit (1 kWh) costs about KSh ${TARIFF} once fuel charges, levies and VAT are added, so your bill divided by ${TARIFF} gives your units for the month`,
  `One kW of solar panels gives about ${KWH_PER_KWP} units on an average Kenyan day, after heat, dust and wiring losses`,
  `Panels are counted at ${PANEL_W} W each, the common size for homes`,
  "The battery covers evening and night use, so homes that use most power after dark need a larger one",
  "Shade, the direction your roof faces and how many hours of backup you want change the final design",
];

const faqs = [
  {
    q: "What size solar system do I need for my home?",
    a: `Divide your monthly Kenya Power bill by about ${TARIFF} to get the units you use, then by 30 for a day. Each kW of panels gives about ${KWH_PER_KWP} units a day. A home with a KSh 6,000 bill uses about 7 units a day, which a 3 kW system covers with room to grow.`,
  },
  {
    q: "What can a 1 kW, 3 kW or 5 kW system run?",
    a: packages.map((p) => `${p.kw} kW: up to about ${p.upTo} units a day, enough for ${p.runs.slice(p.kw === 1 ? 0 : 1).join(", ").toLowerCase()}`).join(". ") + ".",
  },
  {
    q: "Can solar run an electric shower or cooker?",
    a: "Instant showers and electric cookers draw 3 to 9 kW each, which takes a much bigger system and battery. A solar water heater and an LPG or induction cooker on a planned circuit are usually cheaper ways to get the same result.",
  },
  {
    q: "Do I need batteries?",
    a: "Only if you want power at night or during blackouts. A grid-tied system without batteries is cheaper but switches off when Kenya Power goes off. Most homes choose a hybrid inverter with a lithium battery so the lights stay on.",
  },
  {
    q: "Who can install a solar system in Kenya?",
    a: "Kenyan rules require solar systems to be installed by a solar technician licensed by EPRA, the energy regulator, in class T1, T2 or T3. Ask any installer to show the licence before work starts.",
  },
];

export default function SolarCalculatorPage() {
  const appLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Solar size calculator",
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
          crumbs={[{ name: "Solar calculator", path }]}
          label="Calculator"
          title="What size solar system do you need?"
          intro="Enter your monthly Kenya Power bill, or the appliances you want to run. You get the system size and the package that covers it, then a free quote on WhatsApp."
        >
          <SolarCalculator />
        </PageHero>

        <section className="border-t border-line py-24 md:py-28">
          <div className={`${wrap} grid gap-12 lg:grid-cols-2`}>
            <div>
              <SectionHead label="The method" title="How the size is worked out" center={false} />
              <ul className="mt-10 space-y-3">
                {method.map((x) => (
                  <li key={x} className="flex gap-3 text-lg leading-relaxed text-charcoal">
                    <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-red" aria-hidden="true" />
                    {x}
                  </li>
                ))}
              </ul>
              <Link href="/companies/energy/#packages" className="mt-8 inline-flex items-center gap-1.5 text-lg font-medium text-charcoal-deep underline-offset-4 hover:underline">
                See the 1, 3 and 5 kW packages <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/insights/solar-power-for-homes-and-schools/" className="mt-3 flex items-center gap-1.5 text-lg font-medium text-charcoal-deep underline-offset-4 hover:underline">
                Solar power for homes and schools <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/hybrid-solar-wind-systems/" className="mt-3 flex items-center gap-1.5 text-lg font-medium text-charcoal-deep underline-offset-4 hover:underline">
                Does wind make sense at your site? <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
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
            <ShareButtons path={path} title="Solar calculator: what size system does your home need?" />
          </div>
        </div>

        <CtaPanel
          title="Want a free solar quote?"
          text="Send us your bill or appliance list, a photo of the roof and where the site is. We check the site and send a quote for the system that fits."
          message="Hello Redbay Group, I would like a free solar quote. My site is in:"
          button="Get a free quote on WhatsApp"
        />
      </main>
      <Footer />
    </>
  );
}
