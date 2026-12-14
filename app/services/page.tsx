import Link from "@/components/link";
import { ArrowUpRight } from "lucide-react";
import { CtaPanel, Footer, Nav, PageHero, wrap } from "@/components/chrome";
import { pageMeta } from "@/lib/seo";
import { services } from "@/lib/services";
import { companies } from "@/lib/site";

export const metadata = pageMeta({
  title: "Specialised Building & Construction Services in Kenya",
  description:
    "Architectural and structural drawings, itemised bills of quantities (BoQs), site supervision, waterproofing, roofing, and project management across Kenya.",
  path: "/services/",
});

const boq = {
  href: "/bill-of-quantities-service/",
  name: "Cost estimation and planning (BoQs)",
  text: "An itemised bill of quantities measured from your drawings, so you know the real cost before you build.",
};

const extra = [
  {
    href: "/site-supervision/",
    name: "Site supervision",
    text: "Building with your own fundi or contractor? We check the work, materials and payments at each stage and send you photo reports.",
  },
  {
    href: "/building-inspection/",
    name: "Building inspection and defects report",
    text: "Cracks, leaks or buying a house? A written report of what is wrong, what to fix first and rough repair costs.",
  },
];

// The divisions and the developer offer, so this page is the overview of everything we build
const builds = [
  ...companies.filter((c) => c.slug !== "essentials").map((c) => ({ href: `/companies/${c.slug}/`, name: c.name, text: c.line, cta: "See the division" })),
  { href: "/developers/", name: "For developers", text: "Rental blocks, hostels and gated plots, priced first.", cta: "See how we work" },
  { href: "/shop/", name: "Building materials", text: "Water tanks, roofing sheets, fencing and waterproofing, delivered free.", cta: "Open the shop" },
];

export default function ServicesPage() {
  const all = services.map((s) => ({ href: `/services/${s.slug}/`, name: s.name, text: s.intro }));
  // Drawings first, then cost estimation, then the rest
  const cards = [...all.slice(0, 1), boq, ...extra, ...all.slice(1)];
  return (
    <>
      <Nav />
      <main id="main">
        <PageHero
          crumbs={[{ name: "Services", path: "/services/" }]}
          label="Services"
          title="Specialised Construction Services in Kenya"
          intro="Complete builds through our divisions, and specialised work for new and existing buildings."
        />
        <section className="pb-16">
          <div className={wrap}>
            <h2 className="heading text-[28px] md:text-[32px]">Complete builds</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {builds.map((c) => (
                <li key={c.href} className="h-full">
                  <Link href={c.href} className="group flex h-full flex-col justify-between rounded-3xl bg-charcoal-deep p-7 text-white transition-colors hover:bg-charcoal">
                    <span>
                      <span className="block text-xl font-semibold tracking-tight">{c.name}</span>
                      <span className="mt-2 block text-[15px] leading-relaxed text-white/65">{c.text}</span>
                    </span>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-white/80">
                      {c.cta} <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="pb-24">
          <div className={wrap}>
            <h2 className="heading text-[28px] md:text-[32px]">Specialised services</h2>
            <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {cards.map((c) => (
                <li key={c.href} className="h-full">
                  <Link href={c.href} className="group flex h-full flex-col justify-between rounded-3xl bg-mist p-8 transition-colors hover:bg-[#ebebe9]">
                    <span>
                      <span className="block h-1.5 w-8 rounded-full bg-red" aria-hidden="true" />
                      <span className="mt-6 block text-2xl font-semibold tracking-tight">{c.name}</span>
                      <span className="mt-3 block text-[15px] leading-relaxed text-slate">{c.text}</span>
                    </span>
                    <span className="mt-8 inline-flex items-center gap-1.5 font-medium text-charcoal-deep">
                      Learn more <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <CtaPanel message="Hello Redbay Group, I would like a quote for: " button="Get a quote on WhatsApp" />
      </main>
      <Footer />
    </>
  );
}
