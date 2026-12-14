import type { Metadata } from "next";
import Link from "@/components/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import { Badge, Breadcrumbs, CtaPanel, Footer, Nav, whatsappLink, wrap } from "@/components/chrome";
import { GuideImage } from "@/components/guide-image";
import { JsonLd } from "@/components/json-ld";
import { ShareButtons } from "@/components/share-buttons";
import { Reveal } from "@/components/reveal";
import { insights } from "@/lib/insights";
import { helpFor, topicOf } from "@/lib/knowledge";
import { neighbours } from "@/lib/utils";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return insights.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = insights.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMeta({ title: p.title, description: p.description, path: `/insights/${p.slug}/`, type: "article", image: `g-${p.slug}` });
}

export default async function InsightPage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const p = insights.find((x) => x.slug === slug);
  if (!p) notFound();
  // The next four guides after this one, wrapping round, so every guide gets linked
  const others = neighbours(insights, insights.indexOf(p), 4);
  const topic = topicOf(p.slug);

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title,
    description: p.description,
    datePublished: p.date,
    dateModified: p.date,
    mainEntityOfPage: `${site.url}/insights/${p.slug}/`,
    image: `${site.url}/share/g-${p.slug}.png`,
    author: { "@id": `${site.url}/#organization` },
    publisher: { "@id": `${site.url}/#organization` },
    inLanguage: "en-KE",
  };

  return (
    <>
      <Nav />
      <main id="main">
        <JsonLd data={articleLd} />
        <article className="pb-20 pt-10 md:pt-14">
          <div className={wrap}>
            <Breadcrumbs items={[{ name: "Knowledge Hub", path: "/insights/" }, ...(topic ? [{ name: topic.name, path: `/insights/topics/${topic.slug}/` }] : []), { name: p.title, path: `/insights/${p.slug}/` }]} />
            <Reveal className="mx-auto mt-12 max-w-3xl">
              <Badge>Guide</Badge>
              <h1 className="heading mt-5 text-[clamp(2.3rem,5vw,3.8rem)]">{p.title}</h1>
              <p className="mt-6 text-xl leading-relaxed text-slate">{p.description}</p>
              {p.quick && (
                <p className="mt-6 rounded-2xl border border-line bg-mist p-5 text-[17px] leading-relaxed text-charcoal">
                  <strong className="font-semibold text-charcoal-deep">In short: </strong>
                  {p.quick}
                </p>
              )}
              {/cost|price|how-many|budget/.test(p.slug) && !/solar/.test(p.slug) && (
                <p className="mt-4 text-[17px] leading-relaxed text-charcoal">
                  Want this priced for your plot?{" "}
                  <a
                    href={whatsappLink(`Hello Redbay Group, I read your guide "${p.title}" and would like it priced for my plot. My site is in: `)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-red underline underline-offset-4 hover:text-red/80"
                  >
                    Send your plan or a few photos on WhatsApp for a free quote
                  </a>
                  .
                </p>
              )}
              <p className="mt-6 text-sm text-slate">
                By {site.name} · <time dateTime={p.date}>{new Date(p.date).toLocaleDateString("en-KE", { day: "numeric", month: "long", year: "numeric" })}</time>
              </p>
            </Reveal>
            <div className="mx-auto mt-10 max-w-3xl">
              <GuideImage slug={p.slug} size="hero" priority />
            </div>
            <div className="mx-auto mt-12 max-w-3xl space-y-12 border-t border-line pt-12">
              {p.sections.map((s, i) => (
                <Fragment key={s.heading}>
                {i === 2 && (
                  <aside className="rounded-3xl bg-mist p-7 md:p-8">
                    <p className="text-lg font-semibold tracking-tight text-charcoal-deep">Planning a project like this?</p>
                    <p className="mt-2 text-[15px] leading-relaxed text-slate">
                      Send us your drawings or a few photos of the site on WhatsApp. We reply with an itemised bill of quantities and one fixed price.
                    </p>
                    <a
                      href={whatsappLink(`Hello Redbay Group, I read your guide "${p.title}" and would like advice on my project.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex h-12 items-center rounded-full bg-red px-6 text-[15px] font-semibold text-white transition-colors hover:bg-red/90"
                    >
                      Get a fixed quote on WhatsApp
                    </a>
                  </aside>
                )}
                <Reveal>
                  <section>
                    <h2 className="heading text-[28px] md:text-[32px]">{s.heading}</h2>
                    {s.body.map((para) => (
                      <p key={para.slice(0, 24)} className="mt-4 text-lg leading-[1.75] text-slate">{para}</p>
                    ))}
                    {s.list && (
                      <ul className="mt-5 space-y-3">
                        {s.list.map((li) => (
                          <li key={li} className="flex gap-3 text-lg leading-relaxed text-charcoal">
                            <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-red" aria-hidden="true" />
                            {li}
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                </Reveal>
                </Fragment>
              ))}
            </div>
            <div className="mx-auto mt-12 max-w-3xl border-t border-line pt-8">
              <ShareButtons path={`/insights/${p.slug}/`} title={p.title} />
            </div>
            {p.related?.length ? (
              <aside className="mx-auto mt-16 max-w-3xl rounded-3xl bg-charcoal-deep p-8 text-white">
                <h2 className="text-lg font-semibold">See it in practice</h2>
                <ul className="mt-4 space-y-3">
                  {p.related.map((r) => (
                    <li key={r.href}>
                      <Link className="text-lg font-medium text-white underline-offset-4 hover:underline" href={r.href}>
                        {r.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </aside>
            ) : null}
            {topic && (
              <aside className={`mx-auto ${p.related?.length ? "mt-4" : "mt-16"} max-w-3xl rounded-3xl border border-line p-8`}>
                <h2 className="text-lg font-semibold">How Redbay can help</h2>
                <ul className="mt-4 space-y-3">
                  {helpFor(p.slug).map((h) => (
                    <li key={h.href}>
                      <Link className="text-lg font-medium text-charcoal-deep underline-offset-4 hover:underline" href={h.href}>{h.label}</Link>
                      <span className="block text-[15px] leading-relaxed text-slate">{h.text}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-sm text-slate">
                  More in <Link className="font-medium text-charcoal-deep underline-offset-4 hover:underline" href={`/insights/topics/${topic.slug}/`}>{topic.name}</Link>, or <Link className="font-medium text-charcoal-deep underline-offset-4 hover:underline" href="/insights/">browse the whole Knowledge Hub</Link>.
                </p>
              </aside>
            )}
            <aside className="mx-auto mt-4 max-w-3xl rounded-3xl bg-mist p-8">
              <h2 className="text-lg font-semibold">More guides</h2>
              <ul className="mt-4 space-y-3">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link className="text-lg font-medium text-charcoal-deep underline-offset-4 hover:underline" href={`/insights/${o.slug}/`}>
                      {o.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </article>
        <CtaPanel
          title="Want a builder who explains things?"
          text="Send us your plans and we will walk you through the quote, line by line."
        />
      </main>
      <Footer />
    </>
  );
}
