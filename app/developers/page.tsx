import Link from "@/components/link";
import { ArrowUpRight } from "lucide-react";
import { DeveloperForm } from "@/components/developer-form";
import { CtaPanel, Footer, Nav, PageHero, SectionHead, whatsappLink, wrap } from "@/components/chrome";
import { JsonLd } from "@/components/json-ld";
import { ShareButtons } from "@/components/share-buttons";
import { developerTypes } from "@/lib/developer-types";
import { ProjectCard } from "@/components/project-card";
import { pageMeta } from "@/lib/seo";
import { projects, site } from "@/lib/site";

const path = "/developers/";

export const metadata = pageMeta({
  title: "Contractor for Small Developers in Kenya",
  description:
    "Redbay prices, builds and manages rental blocks, hostels and schools for small and medium developers in Kenya. BoQ first, fixed price, staged payments.",
  path,
});

const offers = [
  {
    title: "Price it first",
    text: "Send your drawings and we prepare a bill of quantities: every item with quantities, labour and materials listed separately, and one fixed price. Use it to plan, to compare builders or to show a lender. The fee is KSh 150 per m² of floor area.",
    href: "/bill-of-quantities-service/",
    cta: "Get a BoQ",
  },
  {
    title: "Build it",
    text: "Redbay builds the development from foundation to finishes under one contract, with payments tied to finished stages.",
    href: "/get-a-quote/",
    cta: "Get a quote",
  },
  {
    title: "Manage it",
    text: "Already have a builder? Redbay runs the site, the schedule and the payments stage by stage, or checks the work as an independent inspector.",
    href: "/services/project-management/",
    cta: "Project management",
  },
];

const types = developerTypes.map((d) => ({ name: d.name, href: `/developers/${d.slug}/` }));

const steps = [
  { t: "Send the idea", d: "Drawings if you have them. If not, the number of units, the plot and your budget." },
  { t: "We price it", d: "A bill of quantities with one fixed price. No VAT is added, because Redbay is not VAT-registered." },
  { t: "Agree the stages", d: "The job is split into finished stages, and you pay as each one is completed and checked." },
  { t: "We build and report", d: "Redbay runs the site and the schedule, and you see the progress stage by stage." },
];

const tools = [
  { href: "/rental-block-calculator/", name: "Rental block calculator", text: "Guide build cost and rough payback from your units." },
  { href: "/house-cost-calculator/", name: "House cost calculator", text: "Guide cost for a single house from its floor area." },
  { href: "/building-materials-calculator/", name: "Building materials calculator", text: "Blocks, cement, sand and ballast for a job." },
  { href: "/contractor-checklist/", name: "Contractor checklist", text: "Ten questions to ask any contractor before you sign." },
  { href: "/capability-statement/", name: "Capability statement", text: "Registration, insurance, process and selected work." },
  { href: "/build-in-kenya-from-abroad/", name: "Building from abroad", text: "How we manage a build for owners who live overseas." },
];

const guides = [
  { href: "/insights/rental-block-cost-and-payback-kenya/", name: "Rental block cost and payback in Kenya" },
  { href: "/insights/planning-a-rental-block-units-and-services-kenya/", name: "Planning a rental block: units and services" },
  { href: "/insights/using-a-boq-to-plan-funding-kenya/", name: "Using a BoQ to plan funding" },
  { href: "/insights/what-to-send-a-contractor-to-price-a-development-kenya/", name: "What to send a contractor to price your development" },
  { href: "/insights/fixed-price-or-cost-plus-building-contract-kenya/", name: "Fixed price or cost-plus: choosing a building contract" },
  { href: "/insights/hostel-construction-cost-and-planning-kenya/", name: "Hostel construction cost and planning" },
  { href: "/insights/cost-of-building-a-house-per-square-metre-kenya/", name: "Cost of building per square metre in Kenya" },
  { href: "/insights/building-your-house-in-phases/", name: "Building in phases" },
  { href: "/insights/paying-your-contractor-stage-by-stage-kenya/", name: "Paying your contractor stage by stage" },
  { href: "/insights/how-to-check-a-building-contractor/", name: "How to check a building contractor" },
];

const faqs = [
  {
    q: "Can you build a project funded by a bank loan or mortgage?",
    a: "Yes. Banks release construction loans in stages against a priced BoQ, a fixed-price contract and an insured, NCA-registered contractor. Our phased BoQ matches those stages. See our page on building with a loan or mortgage.",
  },
  {
    q: "Do you work with small developers?",
    a: "Yes. Redbay is an NCA Category 7 contractor, and we build for individuals and small and medium developers as well as schools and institutions. Tell us the project and the plot and we will say plainly whether it suits us.",
  },
  {
    q: "Can I get a price before I commit to anything?",
    a: "Yes. Start with the rental block calculator for a guide figure, then send drawings for a bill of quantities. The BoQ gives a firm price you can use to plan or to compare other builders.",
  },
  {
    q: "How do payments work?",
    a: "We split the job into finished stages and you pay as each stage is completed and checked, not a large amount up front. We agree the stages and amounts in writing before work starts.",
  },
  {
    q: "I do not live in Kenya. Can you manage the build?",
    a: "Yes. We handle drawings, the BoQ, the build and inspections for owners who live abroad. See the page on building in Kenya from abroad.",
  },
];

export default function DevelopersPage() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const msg = whatsappLink("[Developers page] Hello Redbay Group, I am a developer planning a project and would like a BoQ and a quote. The project is: ");
  return (
    <>
      <Nav />
      <main id="main">
        <JsonLd data={faqLd} />
        <PageHero
          crumbs={[{ name: "For developers", path }]}
          label="For developers"
          title="We price, build and manage your development."
          intro="Rental blocks, hostels, schools and gated plots. You get a priced bill of quantities first, one fixed price, and payments tied to finished stages."
        >
          <div className="rounded-3xl bg-charcoal-deep p-8 text-white md:p-10">
            <p className="text-sm text-white/60">Start here</p>
            <p className="mt-2 text-2xl font-semibold leading-snug tracking-tight">Test your idea in two minutes.</p>
            <p className="mt-3 text-[15px] leading-relaxed text-white/70">Enter your units and unit size to see a guide build cost and a rough payback, then send it to us for a real quote.</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href="/rental-block-calculator/" className="inline-flex h-14 items-center justify-center rounded-full bg-red px-8 text-base font-semibold text-white transition-colors hover:bg-red/90">
                Open the rental block calculator
              </Link>
              <a href={msg} target="_blank" rel="noopener noreferrer" className="inline-flex h-14 items-center justify-center rounded-full bg-white/10 px-8 text-base font-semibold text-white transition-colors hover:bg-white/20">
                Message us on WhatsApp
              </a>
              <Link href="#project" className="inline-flex h-14 items-center justify-center rounded-full bg-white/10 px-8 text-base font-semibold text-white transition-colors hover:bg-white/20">
                Send project details
              </Link>
            </div>
          </div>
        </PageHero>

        <section className="border-t border-line py-20 md:py-28">
          <div className={wrap}>
            <SectionHead label="How we can help" title="Three ways to work with Redbay" />
            <ul className="mt-12 grid gap-4 md:grid-cols-3">
              {offers.map((o) => (
                <li key={o.title} className="flex flex-col rounded-3xl bg-mist p-7">
                  <h3 className="text-xl font-semibold tracking-tight">{o.title}</h3>
                  <p className="mt-3 flex-1 text-[15px] leading-relaxed text-slate">{o.text}</p>
                  <Link href={o.href} className="mt-6 inline-flex items-center gap-1.5 text-base font-medium text-charcoal-deep underline-offset-4 hover:underline">
                    {o.cta} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t border-line py-20 md:py-28">
          <div className={`${wrap} grid gap-14 lg:grid-cols-2`}>
            <div>
              <SectionHead label="What we build" title="Projects we take on" center={false} />
              <ul className="mt-10 space-y-3">
                {types.map((x) => (
                  <li key={x.href} className="flex gap-3 text-lg leading-relaxed text-charcoal">
                    <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-red" aria-hidden="true" />
                    <Link href={x.href} className="font-medium text-charcoal-deep underline-offset-4 hover:underline">{x.name}</Link>
                  </li>
                ))}
              </ul>
              <Link href="/projects/" className="mt-8 inline-flex items-center gap-1.5 text-lg font-medium text-charcoal-deep underline-offset-4 hover:underline">
                See finished projects <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div>
              <SectionHead label="How it works" title="From idea to handover" center={false} />
              <ol className="mt-10 space-y-5">
                {steps.map((s, i) => (
                  <li key={s.t} className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-charcoal-deep text-sm font-semibold text-white">{i + 1}</span>
                    <span>
                      <span className="block text-lg font-semibold tracking-tight">{s.t}</span>
                      <span className="mt-1 block text-[15px] leading-relaxed text-slate">{s.d}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="border-t border-line py-20 md:py-28">
          <div className={wrap}>
            <SectionHead label="Our work" title="Finished projects you can look at" text={`${site.nca} contractor, building in Kenya since ${site.founded}. A few of our finished jobs:`} />
            <ul className="mt-12 grid gap-5 md:grid-cols-3">
              {["kikuyu-house", "nanyuki-baraka-home", "merishaw-school"].map((s) => projects.find((p) => p.slug === s)).filter((p): p is NonNullable<typeof p> => Boolean(p)).map((p) => (
                <li key={p.slug}><ProjectCard p={p} /></li>
              ))}
            </ul>
            <Link href="/projects/" className="mt-8 inline-flex items-center gap-1.5 text-lg font-medium text-charcoal-deep underline-offset-4 hover:underline">
              See all projects <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section id="project" className="scroll-mt-20 border-t border-line py-20 md:py-28">
          <div className={wrap}>
            <SectionHead label="Your project" title="Tell us about your development" text="Two minutes. We reply with next steps and what we need to price it." />
            <div className="mx-auto mt-12 max-w-4xl">
              <DeveloperForm />
            </div>
          </div>
        </section>

        <section className="border-t border-line py-20 md:py-28">
          <div className={wrap}>
            <SectionHead label="Where we work" title="Developments across Nairobi and the counties around it" text="We are based in Ruaraka, Nairobi, and build across the areas below." />
            <ul className="mt-12 grid gap-4 md:grid-cols-2">
              {[
                { href: "/locations/nairobi/", name: "Nairobi, Kiambu and Machakos", towns: "Ruaraka, Karen, Kamulu, Ruai, Kikuyu, Lukenya, Tala, Athi River, Syokimau, Juja, Ruiru" },
                { href: "/locations/kajiado/", name: "Kajiado", towns: "Isinya, Kitengela, Kajiado town, Ongata Rongai, Kiserian" },
              ].map((a) => (
                <li key={a.href}>
                  <Link href={a.href} className="group flex h-full flex-col rounded-3xl bg-mist p-7 transition-colors hover:bg-[#ebebe9]">
                    <span className="text-lg font-semibold tracking-tight">{a.name}</span>
                    <span className="mt-2 text-[15px] leading-relaxed text-slate">{a.towns}</span>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-charcoal-deep">
                      See the area page <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-center text-[15px] text-slate">Building elsewhere in Kenya? <Link href="/locations/" className="font-medium text-charcoal-deep underline underline-offset-4">See all the areas we serve</Link>.</p>
          </div>
        </section>

        <section className="border-t border-line py-20 md:py-28">
          <div className={wrap}>
            <SectionHead label="Free tools" title="Plan before you spend" text="Each tool ends with an easy way to ask us for the real figures." />
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {tools.map((t) => (
                <li key={t.href}>
                  <Link href={t.href} className="group flex h-full flex-col rounded-3xl bg-mist p-7 transition-colors hover:bg-[#ebebe9]">
                    <span className="text-lg font-semibold tracking-tight">{t.name}</span>
                    <span className="mt-2 text-[15px] leading-relaxed text-slate">{t.text}</span>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-charcoal-deep">
                      Open <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="border-t border-line py-20 md:py-28">
          <div className={`${wrap} grid gap-14 lg:grid-cols-2`}>
            <div>
              <SectionHead label="Guides" title="Read before you build" center={false} />
              <ul className="mt-10 space-y-4">
                {guides.map((g) => (
                  <li key={g.href}>
                    <Link href={g.href} className="inline-flex items-center gap-1.5 text-lg font-medium text-charcoal-deep underline-offset-4 hover:underline">
                      {g.name} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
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
            <ShareButtons path={path} title="Redbay for developers in Kenya" />
          </div>
        </div>

        <CtaPanel
          title="Tell us about your development."
          text="Send your drawings, or just the number of units and the plot location. We reply with next steps and a price."
          message="[Developers page] Hello Redbay Group, I am a developer planning a project and would like a BoQ and a quote. The project is: "
        />
      </main>
      <Footer />
    </>
  );
}
