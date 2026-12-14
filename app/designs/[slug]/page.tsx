import type { Metadata } from "next";
import Link from "@/components/link";
import { notFound } from "next/navigation";
import { Badge, Breadcrumbs, CtaPanel, Footer, Nav, wrap, whatsappLink } from "@/components/chrome";
import { DesignCard } from "@/components/design-card";
import { Gallery } from "@/components/gallery";
import { JsonLd } from "@/components/json-ld";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { designPhotos, designPrice, designs, millions } from "@/lib/designs";
import { pageMeta } from "@/lib/seo";
import { imgSrc, site } from "@/lib/site";
import { neighbours } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return designs.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/designs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const d = designs.find((x) => x.slug === slug);
  if (!d) return {};
  const meta = pageMeta({ title: `${d.name}: House Design`, description: d.summary, path: `/designs/${d.slug}/` });
  const cover = `${site.url}${imgSrc(`/designs/${d.slug}`, "1", 1600)}`;
  return {
    ...meta,
    openGraph: { ...meta.openGraph, images: [{ url: cover, alt: designPhotos(d)[0].alt }] },
    twitter: { ...meta.twitter, images: [cover] },
  };
}

export default async function DesignPage({ params }: PageProps<"/designs/[slug]">) {
  const { slug } = await params;
  const d = designs.find((x) => x.slug === slug);
  if (!d) notFound();
  const base = `/designs/${d.slug}`;
  // The next three designs after this one, wrapping round, so every design gets linked
  const others = neighbours(designs, designs.indexOf(d), 3);

  const designLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${d.name} (concept design)`,
    description: d.summary,
    genre: "Architectural concept design",
    url: `${site.url}${base}/`,
    publisher: { "@id": `${site.url}/#organization` },
    image: designPhotos(d).map((ph) => ({ "@type": "ImageObject", contentUrl: `${site.url}${imgSrc(base, ph.file, 1600)}`, caption: ph.alt })),
  };

  return (
    <>
      <Nav />
      <main id="main">
        <JsonLd data={designLd} />
        <section className="pb-14 pt-10 md:pt-14">
          <div className={wrap}>
            <Breadcrumbs items={[{ name: "Home designs", path: "/designs/" }, { name: d.name, path: `${base}/` }]} />
            <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
              <Reveal className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge>Concept design</Badge>
                  <span className="text-sm text-slate">{d.style}</span>
                </div>
                <h1 className="heading mt-5 text-[clamp(2.4rem,5vw,4rem)]">{d.name}</h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate md:text-xl">{d.summary}</p>
                <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm">
                  {[
                    ["Bedrooms", String(d.bedrooms)],
                    ["Storeys", d.storeys === 1 ? "1 (bungalow)" : String(d.storeys)],
                    ["Size", `About ${d.area} m²${d.areaEstimated ? " (estimate)" : ""}`],
                    ["Build from", `${millions(designPrice(d))}${d.finish === "luxury" ? ", luxury finish" : ", standard finish"}`],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-slate">{k}</dt>
                      <dd className="mt-0.5 font-semibold text-charcoal-deep">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button asChild>
                    <a href={whatsappLink(`Hello Redbay Group, I would like to buy the ${d.name} design. Please tell me what is included and the price.`)} target="_blank" rel="noopener noreferrer">
                      Buy this design on WhatsApp
                    </a>
                  </Button>
                  <Button asChild variant="outline">
                    <a href={whatsappLink(`Hello Redbay Group, I like the ${d.name.replace(/^The /, "")} design and would like to talk about building it.`)} target="_blank" rel="noopener noreferrer">
                      Build this home
                    </a>
                  </Button>
                  <Button asChild variant="outline">
                    <Link href="/designs/">All designs</Link>
                  </Button>
                </div>
              </Reveal>
              <Reveal delay={0.1} className="lg:col-span-5">
                <div className="rounded-3xl bg-charcoal-deep p-8 text-white">
                  <h2 className="text-sm font-medium text-white/60">Design features</h2>
                  <ul className="mt-4 space-y-3">
                    {d.features.map((f) => (
                      <li key={f} className="flex gap-3 text-[15px] leading-relaxed">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red" aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 border-t border-white/10 pt-4 text-sm leading-relaxed text-white/60">
                    {d.source === "inspiration"
                      ? "3D render of a design we use as inspiration, not a photo of a completed building. We build a version adapted to your plot and budget."
                      : d.source === "redbay"
                        ? "3D render and concept plan of a Redbay design, not a photo of a completed building. We adapt it to your plot and budget."
                        : "3D render of a client-commissioned design, not a photo of a completed building."}
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="pb-20">
          <div className={wrap}>
            <h2 className="sr-only">Views of the design</h2>
            <Gallery base={base} photos={designPhotos(d)} />
          </div>
        </section>

        {d.floors && (
          <section className="pb-16">
            <div className={wrap}>
              <h2 className="heading text-[clamp(1.8rem,3.5vw,2.6rem)]">The layout</h2>
              {d.size && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate">{d.size}. Room sizes are approximate.</p>}
              <div className="mt-8 grid gap-4 md:grid-cols-2">
                {d.floors.map((f) => (
                  <div key={f.heading} className="rounded-3xl bg-mist p-6 md:p-8">
                    <h3 className="text-lg font-semibold text-charcoal-deep">{f.heading}</h3>
                    <ul className="mt-4 space-y-3">
                      {f.rooms.map((r) => (
                        <li key={r} className="flex gap-3 text-[15px] leading-relaxed text-slate">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red" aria-hidden="true" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="pb-16">
          <div className={wrap}>
            <p className="max-w-3xl leading-relaxed text-slate">
              Building from a design? We can{" "}
              <Link href="/site-supervision/" className="font-medium text-charcoal-deep underline underline-offset-4">supervise the build</Link>
              , check finished stages with a{" "}
              <Link href="/building-inspection/" className="font-medium text-charcoal-deep underline underline-offset-4">building inspection</Link>
              , or{" "}
              <Link href="/book-a-site-visit/" className="font-medium text-charcoal-deep underline underline-offset-4">visit your plot</Link>
              {" "}before you start.
            </p>
          </div>
        </section>

        <section className="bg-mist py-20 md:py-24">
          <div className={wrap}>
            <h2 className="heading text-center text-[clamp(2rem,4vw,3rem)]">More designs</h2>
            <ul className="mt-12 grid gap-4 md:grid-cols-3">
              {others.map((o) => (
                <li key={o.slug} className="h-full">
                  <DesignCard d={o} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <CtaPanel
          title="Want a home like this?"
          text="We adapt the design to your plot and budget, then give you an itemised bill of quantities and a fixed quote."
          message={`Hello Redbay Group, I like the ${d.name.replace(/^The /, "")} design and would like to talk about building it.`}
        />
      </main>
      <Footer />
    </>
  );
}
