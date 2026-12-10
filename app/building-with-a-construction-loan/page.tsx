import Link from "@/components/link";
import { ArrowUpRight, Download } from "lucide-react";
import { CtaPanel, Footer, Nav, PageHero, SectionHead, whatsappLink, wrap } from "@/components/chrome";
import { DeveloperForm } from "@/components/developer-form";
import { JsonLd } from "@/components/json-ld";
import { ShareButtons } from "@/components/share-buttons";
import { bankQuestions, loanChecklist } from "@/lib/loan-checklist";
import { pageMeta } from "@/lib/seo";
import { ProjectCard } from "@/components/project-card";
import { projects, site } from "@/lib/site";

const path = "/building-with-a-construction-loan/";
const pdf = "/downloads/construction-loan-checklist.pdf";

export const metadata = pageMeta({
  title: "Building With a Construction Loan or Mortgage in Kenya",
  description:
    "Building with a construction loan or mortgage in Kenya: what banks ask for, how stage payments work, and how Redbay gets your project bank-ready.",
  path,
});

// How the money usually comes out, and what Redbay has ready at each point
const stages = [
  { stage: "Before the loan", bank: "The bank checks your drawings, approvals, BoQ and contract", we: "Priced BoQ with phase totals, fixed-price contract, NCA certificate, insurance and our company profile" },
  { stage: "Foundation", bank: "Released after the bank's inspector or your architect checks the work", we: "Dated photos, the quantities built and a short progress note for the inspection" },
  { stage: "Walls and roof", bank: "Released after inspection of the walls, ring beam and roof", we: "The same report, so the visit is quick" },
  { stage: "Services", bank: "Plumbing and electrical rough-in, often with the floor slab", we: "Pipes and wiring checked and photographed before they are covered" },
  { stage: "Finishes", bank: "The last release, then handover and an occupancy certificate", we: "Snag list fixed, keys, warranties and the as-built details" },
];

const ready = [
  "A priced bill of quantities in 72 hours, split into the bank's stages, with labour and materials shown",
  "A fixed-price building contract",
  "Our NCA Category 7 certificate and contractor's all-risk insurance",
  "A short progress report with photos for every bank inspection",
];

const examples = [
  {
    bank: "KCB",
    href: "https://ke.kcbgroup.com/building-your-dream-home-how-a-kcb-residential-construction-mortgage-works",
    text: "Up to 90% of the construction cost when you already own the land. Asks for a signed priced BoQ, the NCA certificate, a formal contract, contractor's all-risk insurance with the bank's interest noted and a 10% performance bond. Money is released in stages after a bank-appointed quantity surveyor inspects.",
  },
  {
    bank: "Absa",
    href: "https://www.absabank.co.ke/personal/borrow/home-loan/construction-loan/",
    text: "Up to 100% of the construction cost if you own the plot. The BoQ must come from an independent qualified quantity surveyor, and contracts over KSh 10 million must be fixed price. Money is released in four parts, each against an architect's certificate.",
  },
];

const faqs = [
  {
    q: "Do you work with a particular bank?",
    a: "No. We work with whichever bank or SACCO funds your build. Tell us the lender early, because each one has its own list, and we confirm we can meet it before you sign.",
  },
  {
    q: "My bank wants the BoQ from an independent quantity surveyor. Can you still help?",
    a: "Yes. The independent QS prepares the bill the bank relies on, and we price the build against it. Our own BoQ is still useful as a check that nothing has been left out.",
  },
  {
    q: "Who pays the builder between stage releases?",
    a: "The bank releases money after each stage is inspected, so the contract must say how the work is paid in between. We agree this with you in writing before we start, so the site does not stop while you wait for the bank.",
  },
  {
    q: "Can the loan pay for the land too?",
    a: "Some banks lend for land and building together, often for a smaller share of the cost. Others need you to own the plot first. Ask your bank which applies to you.",
  },
  {
    q: "How long does the BoQ take?",
    a: "72 hours for a home and 5 days for a commercial building, once we have complete drawings. It costs KSh 150 per m² of floor area.",
  },
];

export default function ConstructionLoanPage() {
  const nanyuki = projects.find((p) => p.slug === "nanyuki-baraka-home");
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Building with a construction loan or mortgage",
    serviceType: "Bank-ready construction: BoQ, contract and staged building for loan-funded projects",
    url: `${site.url}${path}`,
    provider: { "@id": `${site.url}/#organization` },
    areaServed: { "@type": "Country", name: "Kenya" },
  };
  const askChecklist = whatsappLink("[Construction loan] Hello Redbay Group, please send me the bank-ready checklist. I am building in: ");

  return (
    <>
      <Nav />
      <main id="main">
        <JsonLd data={serviceLd} />
        <JsonLd data={faqLd} />
        <PageHero
          crumbs={[{ name: "Building with a loan or mortgage", path }]}
          label="Loans and mortgages"
          title="Building With a Construction Loan or Mortgage in Kenya"
          sub="We make your project bank-ready."
          intro="Banks and SACCOs lend for building in stages, and only against the right papers: approved drawings, a priced bill of quantities, a fixed-price contract and a registered, insured contractor. We prepare our part so the bank can approve and release money without delays."
        >
          <div className="rounded-3xl bg-charcoal-deep p-8 text-white md:p-10">
            <h2 className="text-xl font-semibold">What we prepare for your bank</h2>
            <ul className="mt-6 space-y-3">
              {ready.map((x) => (
                <li key={x} className="flex gap-3 text-[15px] leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red" aria-hidden="true" />
                  {x}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3">
              <a href="#project" className="inline-flex h-14 items-center justify-center rounded-full bg-red px-8 text-base font-semibold text-white transition-colors hover:bg-red/90">
                Tell us about your loan
              </a>
              <a href={askChecklist} target="_blank" rel="noopener noreferrer" className="inline-flex h-14 items-center justify-center rounded-full bg-white/10 px-8 text-base font-semibold text-white transition-colors hover:bg-white/20">
                Get the checklist on WhatsApp
              </a>
            </div>
          </div>
        </PageHero>

        <section className="border-t border-line py-24 md:py-28">
          <div className={`${wrap} grid gap-12 lg:grid-cols-2`}>
            <div>
              <SectionHead label="The checklist" title="What banks usually ask for" text="Each bank has its own list, so confirm it with yours. Tick off what you already have." center={false} />
              <div className="mt-10 space-y-8">
                {loanChecklist.map((g) => (
                  <div key={g.group}>
                    <h3 className="text-lg font-semibold tracking-tight">{g.group}</h3>
                    <ul className="mt-3 space-y-2">
                      {g.items.map((x) => (
                        <li key={x} className="flex gap-3 text-[15px] leading-relaxed text-charcoal">
                          <span className="mt-1 h-4 w-4 shrink-0 rounded border-2 border-charcoal-deep" aria-hidden="true" />
                          {x}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <a href={pdf} download className="mt-8 inline-flex items-center gap-2 text-lg font-medium text-charcoal-deep underline-offset-4 hover:underline">
                <Download className="h-5 w-5" aria-hidden="true" /> Download the checklist (PDF)
              </a>
            </div>
            <div className="h-fit rounded-3xl bg-charcoal-deep p-8 text-white md:p-10">
              <h2 className="text-xl font-semibold">Questions to ask your bank</h2>
              <ul className="mt-6 space-y-3">
                {bankQuestions.map((q) => (
                  <li key={q} className="flex gap-3 text-[15px] leading-relaxed">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red" aria-hidden="true" />
                    {q}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-white/10 pt-5 text-[15px] leading-relaxed text-white/70">
                Send us the answers with your drawings, and we tell you what is still missing before the bank does.
              </p>
            </div>
          </div>
        </section>

        <section className="border-t border-line py-24 md:py-28">
          <div className={wrap}>
            <SectionHead label="Stage payments" title="How the money comes out, and what we have ready" text="Banks release the loan in parts as the building goes up. Our bill of quantities is split into the same phases, so each release matches finished work." />
            <ol className="mx-auto mt-12 max-w-4xl space-y-4">
              {stages.map((s, i) => (
                <li key={s.stage} className="grid gap-3 rounded-2xl bg-mist p-6 md:grid-cols-[10rem_1fr_1fr] md:gap-6">
                  <p className="flex items-center gap-3 font-semibold">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-charcoal-deep text-sm text-white">{i + 1}</span>
                    {s.stage}
                  </p>
                  <p className="text-[15px] leading-relaxed text-slate"><span className="font-medium text-charcoal-deep">The bank: </span>{s.bank}</p>
                  <p className="text-[15px] leading-relaxed text-slate"><span className="font-medium text-charcoal-deep">Redbay: </span>{s.we}</p>
                </li>
              ))}
            </ol>
            <p className="mx-auto mt-6 max-w-4xl text-sm leading-relaxed text-slate">The number of stages and who inspects them differ between banks. This is the usual pattern.</p>
          </div>
        </section>

        <section className="border-t border-line py-24 md:py-28">
          <div className={wrap}>
            <SectionHead label="Examples" title="What two banks publish" text="From the banks' own websites, checked in December 2026. Terms change, so confirm them with the bank." />
            <div className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2">
              {examples.map((e) => (
                <div key={e.bank} className="rounded-2xl border border-line p-6">
                  <h3 className="text-lg font-semibold tracking-tight">{e.bank}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate">{e.text}</p>
                  <a href={e.href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-charcoal-deep underline-offset-4 hover:underline">
                    {e.bank} construction loan page <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-line py-24 md:py-28">
          <div className={`${wrap} grid items-center gap-12 lg:grid-cols-2`}>
            <div>
              <SectionHead label="We have done it" title="A mortgage-financed home we built" text="Our family maisonette in Baraka Estate, Nanyuki was financed with a mortgage. We built it from walling to the final coat of paint." center={false} />
              <Link href="/projects/nanyuki-baraka-home/" className="mt-8 inline-flex items-center gap-1.5 text-lg font-medium text-charcoal-deep underline-offset-4 hover:underline">
                See the Nanyuki project <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            {nanyuki && <ProjectCard p={nanyuki} />}
          </div>
        </section>

        <section id="project" className="scroll-mt-20 border-t border-line py-24 md:py-28">
          <div className={wrap}>
            <SectionHead label="Your build" title="Tell us about your loan and your house" text="Two minutes. We reply with what your bank will need from us and what is still missing." />
            <div className="mx-auto mt-12 max-w-4xl">
              <DeveloperForm variant="loan" source="Construction loan" />
            </div>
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
              <Link href="/bill-of-quantities-service/" className="inline-flex items-center gap-1.5 font-medium underline-offset-4 hover:underline">
                Bill of quantities service <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/insights/using-a-boq-to-plan-funding-kenya/" className="inline-flex items-center gap-1.5 font-medium underline-offset-4 hover:underline">
                Using a BoQ to plan funding <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/insights/paying-your-contractor-stage-by-stage-kenya/" className="inline-flex items-center gap-1.5 font-medium underline-offset-4 hover:underline">
                Paying your contractor stage by stage <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/build-in-kenya-from-abroad/" className="inline-flex items-center gap-1.5 font-medium underline-offset-4 hover:underline">
                Building from abroad <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <div className="pb-12 pt-12">
          <div className={wrap}>
            <ShareButtons path={path} title="Building with a construction loan or mortgage in Kenya: the bank-ready checklist" />
          </div>
        </div>

        <CtaPanel
          title="Got a loan or mortgage offer, or applying for one?"
          text="Send your drawings and tell us your bank. We prepare the BoQ in 72 hours and tell you what else the bank will need."
          message="[Construction loan] Hello Redbay Group, I am building with a construction loan. My bank is: "
          button="Talk to us on WhatsApp"
        />
      </main>
      <Footer />
    </>
  );
}
