import type { Metadata } from "next";
import Link from "@/components/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { DeveloperForm } from "@/components/developer-form";
import { CtaPanel, Footer, Nav, PageHero, SectionHead, wrap } from "@/components/chrome";
import { JsonLd } from "@/components/json-ld";
import { ProjectCard } from "@/components/project-card";
import { developerTypes } from "@/lib/developer-types";
import { insights } from "@/lib/insights";
import { pageMeta } from "@/lib/seo";
import { projects, site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return developerTypes.map((t) => ({ type: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/developers/[type]">): Promise<Metadata> {
  const { type } = await params;
  const t = developerTypes.find((x) => x.slug === type);
  if (!t) return {};
  return pageMeta({ title: t.seoTitle, description: t.seoDescription, path: `/developers/${t.slug}/` });
}

const li = "flex gap-3 text-lg leading-relaxed text-charcoal";
const dot = <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-red" aria-hidden="true" />;

const formTypes: Record<string, string> = {
  "rental-blocks": "Rental block or apartments",
  "hostels-and-student-housing": "Hostel or student housing",
  "schools-and-institutions": "School or institution",
  "gated-plots-and-site-works": "Gated plots or site works",
};

export default async function DeveloperTypePage({ params }: PageProps<"/developers/[type]">) {
  const { type } = await params;
  const t = developerTypes.find((x) => x.slug === type);
  if (!t) notFound();
  const path = `/developers/${t.slug}/`;
  const guides = t.guides.map((g) => insights.find((x) => x.slug === g)!).filter(Boolean);
  const work = t.projects.map((p) => projects.find((x) => x.slug === p)!).filter(Boolean);
  const others = developerTypes.filter((x) => x.slug !== t.slug);
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: t.name,
    serviceType: t.name,
    description: t.seoDescription,
    url: `${site.url}${path}`,
    provider: { "@id": `${site.url}/#organization` },
    areaServed: { "@type": "Country", name: "Kenya" },
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <Nav />
      <main id="main">
        <JsonLd data={serviceLd} />
        <JsonLd data={faqLd} />
        <PageHero crumbs={[{ name: "For developers", path: "/developers/" }, { name: t.name, path }]} label="For developers" title={t.title} intro={t.intro} />

        <section className="border-t border-line py-20 md:py-28">
          <div className={`${wrap} grid gap-14 lg:grid-cols-2`}>
            <div>
              <SectionHead label="Plan" title="Settle this before you build" center={false} />
              <ul className="mt-10 space-y-3">{t.plan.map((x) => <li key={x} className={li}>{dot}{x}</li>)}</ul>
            </div>
            <div>
              <SectionHead label="Redbay" title="What we do" center={false} />
              <ul className="mt-10 space-y-3">{t.we.map((x) => <li key={x} className={li}>{dot}{x}</li>)}</ul>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
                {t.tools.map((x) => (
                  <Link key={x.href} href={x.href} className="inline-flex items-center gap-1.5 text-lg font-medium text-charcoal-deep underline-offset-4 hover:underline">
                    {x.label} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {work.length > 0 && (
          <section className="border-t border-line py-20 md:py-28">
            <div className={wrap}>
              <SectionHead label="Our work" title="Related projects" />
              <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {work.map((p) => (
                  <li key={p.slug}><ProjectCard p={p} /></li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className="border-t border-line py-20 md:py-28">
          <div className={`${wrap} grid gap-14 lg:grid-cols-2`}>
            <div>
              <SectionHead label="Guides" title="Read before you build" center={false} />
              <ul className="mt-10 space-y-4">
                {guides.map((g) => (
                  <li key={g.slug}>
                    <Link href={`/insights/${g.slug}/`} className="inline-flex items-center gap-1.5 text-lg font-medium text-charcoal-deep underline-offset-4 hover:underline">
                      {g.title} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-10 text-sm font-medium text-slate">Other project types</p>
              <ul className="mt-3 space-y-2">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link href={`/developers/${o.slug}/`} className="text-lg text-charcoal-deep underline-offset-4 hover:underline">{o.name}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-3">
              {t.faqs.map((f, i) => (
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

        <section id="project" className="scroll-mt-20 pb-20 md:pb-28">
          <div className={wrap}>
            <SectionHead label="Your project" title={`Tell us about your ${t.name.toLowerCase()}`} text="Two minutes. We reply with next steps and what we need to price it." />
            <div className="mx-auto mt-12 max-w-4xl">
              <DeveloperForm defaultType={formTypes[t.slug] ?? ""} source={`Developers: ${t.name}`} />
            </div>
          </div>
        </section>

        <CtaPanel title={`Planning ${t.name.toLowerCase()}?`} text="Send your drawings, or the key numbers and the plot location. We reply with next steps and a price." message={`[Developers: ${t.name}] ${t.message}`} />
      </main>
      <Footer />
    </>
  );
}
