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
import { guideCalc, helpFor, topicOf } from "@/lib/knowledge";
import { ArrowUpRight, Calculator } from "lucide-react";
import { neighbours } from "@/lib/utils";
import { pageMeta } from "@/lib/seo";
import { photoSrc, site } from "@/lib/site";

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
  const calc = guideCalc[p.slug];
  const anchor = (h: string) => h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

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
        <article className="pb-20 pt-10 md:pt-14 short:pt-6">
          <div className={wrap}>
            <Breadcrumbs items={[{ name: "Knowledge Hub", path: "/insights/" }, ...(topic ? [{ name: topic.name, path: `/insights/topics/${topic.slug}/` }] : []), { name: p.title, path: `/insights/${p.slug}/` }]} />
            {/* Wide screens get a side column: the WhatsApp box and the list of sections stay in view */}
            <div className={`mt-12 short:mt-6 min-[1180px]:grid min-[1180px]:grid-cols-[minmax(0,48rem)_16rem] min-[1180px]:justify-between min-[1180px]:gap-10`}>
            <div>
            <Reveal className="mx-auto max-w-3xl">
              <Badge>Guide</Badge>
              <h1 className="heading mt-5 text-[clamp(2.3rem,5vw,3.8rem)] short:mt-4 short:text-[2.6rem]">{p.title}</h1>
              <p className="mt-6 text-xl leading-relaxed text-slate short:mt-4 short:text-lg">{p.description}</p>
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
              {calc && (
                <Link href={calc.href} className="group mt-6 flex flex-col gap-4 rounded-2xl bg-charcoal-deep p-5 text-white transition-colors hover:bg-charcoal sm:flex-row sm:items-center sm:justify-between md:p-6">
                  <span>
                    <span className="flex items-center gap-2 text-lg font-semibold tracking-tight">
                      <Calculator className="h-5 w-5 shrink-0 text-white/80" aria-hidden="true" />
                      {calc.title}
                    </span>
                    <span className="mt-1 block text-[15px] leading-relaxed text-white/70">{calc.text}</span>
                  </span>
                  <span className="inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-full bg-red px-5 text-[15px] font-semibold text-white transition-colors group-hover:bg-red/90">
                    {calc.button} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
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
                  <aside className={`rounded-3xl bg-mist p-7 md:p-8 min-[1180px]:hidden`}>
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
                  <section id={anchor(s.heading)} className="scroll-mt-24">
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
                    {s.photos && (
                      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                        {s.photos.map((ph) => (
                          <li key={ph.project + ph.file}>
                            <Link href={`/projects/${ph.project}/`} className="group block">
                              <span className="block overflow-hidden rounded-2xl bg-mist">
                                {/* eslint-disable-next-line @next/next/no-img-element -- static export: images are pre-sized WebP */}
                                <img
                                  src={photoSrc(ph.project, ph.file, 800)}
                                  alt={ph.alt}
                                  width={800}
                                  height={600}
                                  loading="lazy"
                                  decoding="async"
                                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                                />
                              </span>
                              <span className="mt-2 block text-[15px] leading-snug text-slate group-hover:text-charcoal-deep">{ph.caption}</span>
                            </Link>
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
            <aside className={`hidden min-[1180px]:block`} aria-label="On this page">
              <div className="sticky top-24 flex max-h-[calc(100vh-12rem)] flex-col gap-4">
                <div className="rounded-3xl bg-charcoal-deep p-5 text-white">
                  <p className="text-lg font-semibold leading-snug tracking-tight">Planning a project like this?</p>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">Send your drawings or a few site photos. We reply with an itemised quote and one fixed price.</p>
                  <a
                    href={whatsappLink(`Hello Redbay Group, I read your guide "${p.title}" and would like advice on my project.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-full bg-red px-5 text-[15px] font-semibold text-white transition-colors hover:bg-red/90"
                  >
                    Quote on WhatsApp
                  </a>
                </div>
                <nav className="min-h-0 overflow-y-auto rounded-3xl border border-line p-5">
                  <p className="text-sm font-semibold text-charcoal-deep">On this page</p>
                  <ol className="mt-3 space-y-2.5 text-[15px] leading-snug text-slate">
                    {p.sections.map((s) => (
                      <li key={s.heading}>
                        <a className="hover:text-charcoal-deep" href={`#${anchor(s.heading)}`}>{s.heading}</a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </div>
            </aside>
            </div>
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
