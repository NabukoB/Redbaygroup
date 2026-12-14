import type { Metadata } from "next";
import Link from "@/components/link";
import { ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { OtherCompanies, ProjectsFor, StepsSection } from "@/components/blocks";
import { CtaPanel, Footer, Nav, PageHero, SectionHead, wrap } from "@/components/chrome";
import { DivisionArt } from "@/components/division-art";
import { Gallery } from "@/components/gallery";
import { JsonLd } from "@/components/json-ld";
import { Reveal } from "@/components/reveal";
import { designs } from "@/lib/designs";
import { insights } from "@/lib/insights";
import { productTitle, products, productsUpdated } from "@/lib/products";
import { pageMeta } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { companies, energySteps, projects, site } from "@/lib/site";
import { packages } from "@/lib/solar";
import { ksh } from "@/lib/wall";

export const dynamicParams = false;

export function generateStaticParams() {
  return companies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/companies/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = companies.find((x) => x.slug === slug);
  if (!c) return {};
  return pageMeta({ title: c.seoTitle, description: c.seoDescription, path: `/companies/${c.slug}/` });
}

export default async function CompanyPage({ params }: PageProps<"/companies/[slug]">) {
  const { slug } = await params;
  const c = companies.find((x) => x.slug === slug);
  if (!c) notFound();
  // Guides that point to this company in their "See it in practice" list
  // Interior renders from our designs, shown on the Interiors page as inspiration
  const ideas = c.division === "Interiors" ? designs.filter((d) => d.interiorsFrom !== undefined) : [];
  const guides = insights.filter((g) => g.related?.some((r) => r.href === `/companies/${c.slug}/`));

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: c.name,
    serviceType: c.services.map((s) => s.name),
    description: c.seoDescription,
    url: `${site.url}/companies/${c.slug}/`,
    provider: { "@id": `${site.url}/#organization` },
    areaServed: { "@type": "Country", name: "Kenya" },
  };

  return (
    <>
      <Nav />
      <main id="main">
        <JsonLd data={serviceLd} />
        <PageHero
          crumbs={[{ name: c.name, path: `/companies/${c.slug}/` }]}
          label={c.name}
          title={c.line}
          intro={c.intro}
        >
          <DivisionArt division={c.division} />
        </PageHero>

        {c.division === "Essentials" && (
          <div className={`${wrap} -mt-6 mb-16`}>
            <div className="flex flex-col items-start justify-between gap-4 rounded-3xl bg-charcoal-deep p-6 text-white sm:flex-row sm:items-center md:p-8">
              <p className="text-lg font-semibold tracking-tight">
                Ready to order? <span className="font-normal text-white/70">All products, prices and free delivery are in the shop.</span>
              </p>
              <Button asChild>
                <Link href="/shop/">Open the shop</Link>
              </Button>
            </div>
          </div>
        )}

        <section className="border-t border-line py-24 md:py-28">
          <div className={wrap}>
            <SectionHead label="What we do" title={`${c.name} services`} text={c.text} />
            <ul className={`mt-14 grid gap-4 sm:grid-cols-2 ${c.services.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}>
              {c.services.map((s, i) => (
                <Reveal as="li" key={s.name} delay={(i % 3) * 0.05} className="h-full rounded-2xl border border-line p-7">
                    <span className="block h-1.5 w-8 rounded-full bg-red" aria-hidden="true" />
                    <h3 className="mt-6 text-xl font-semibold tracking-tight">{s.name}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-slate">{s.text}</p>
                  </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {c.division === "Essentials" ? (
          <section id="tanks" className="bg-mist py-24 md:py-28">
            <div className={wrap}>
              <SectionHead
                label="Shop"
                title="Water tanks, roofing sheets and fencing"
                text={`Redbay prices, ${productsUpdated}. No VAT is added. Delivery to your site is free.`}
              />
              <ul className="mx-auto mt-12 grid max-w-3xl gap-5 md:grid-cols-2">
                {products.filter((pr) => !pr.group).map((pr) => (
                  <li key={pr.slug} className="rounded-3xl border border-line bg-white p-7">
                    <span className="text-sm font-medium text-red">{pr.brand}</span>
                    <h3 className="mt-2 text-xl font-semibold tracking-tight">{productTitle(pr)}</h3>
                    <p className="mt-4 text-3xl font-semibold tracking-tight">{ksh(pr.price)}</p>
                  </li>
                ))}
                <li className="rounded-3xl border border-line bg-white p-7 md:col-span-2">
                  <span className="text-sm font-medium text-red">Roofing sheets</span>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight">Tile, box and corrugated profiles, cut to length</h3>
                  <p className="mt-4 text-3xl font-semibold tracking-tight">From {ksh(Math.min(...products.filter((x) => x.unit === "metre").map((x) => x.price)))} <span className="text-base font-medium text-slate">per metre</span></p>
                  <Link href="/shop/?c=roofing-sheets" className="mt-4 inline-flex font-medium text-charcoal-deep underline underline-offset-4">See all roofing sheets</Link>
                </li>
                <li className="rounded-3xl border border-line bg-white p-7 md:col-span-2">
                  <span className="text-sm font-medium text-red">Fencing</span>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight">Galvanised chain link and chicken mesh, 4 to 8 ft high</h3>
                  <p className="mt-4 text-3xl font-semibold tracking-tight">From {ksh(Math.min(...products.filter((x) => x.unit === "roll").map((x) => x.price)))} <span className="text-base font-medium text-slate">per 16 m roll</span></p>
                  <Link href="/shop/?c=fencing" className="mt-4 inline-flex font-medium text-charcoal-deep underline underline-offset-4">See all fencing</Link>
                </li>
              </ul>
              <div className="mt-10 text-center">
                <Button asChild>
                  <Link href="/shop/">Go to the shop</Link>
                </Button>
              </div>
            </div>
          </section>
        ) : c.division === "Energy" ? (
          <section id="packages" className="bg-mist py-24 md:py-28">
            <div className={wrap}>
              <SectionHead
                label="Solar packages"
                title="1, 3 and 5 kW solar systems"
                text="Each package is sized to how much power you use. We confirm the parts and send a free quote after checking your site."
              />
              <ul className="mx-auto mt-12 grid max-w-5xl gap-5 md:grid-cols-3">
                {packages.map((pk) => (
                  <li key={pk.kw} className="flex flex-col rounded-3xl border border-line bg-white p-7">
                    <span className="text-sm font-medium text-red">Up to about {pk.upTo} units a day</span>
                    <h3 className="mt-2 text-2xl font-semibold tracking-tight">{pk.name}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-slate">{pk.forWhom}</p>
                    <ul className="mt-5 space-y-1.5 text-[15px] text-charcoal">
                      <li>{pk.panels} solar panels of 550 W</li>
                      <li>{pk.inverter}</li>
                      <li>{pk.battery} kWh lithium battery</li>
                    </ul>
                    <p className="mt-5 text-sm font-medium text-charcoal-deep">Runs</p>
                    <ul className="mt-2 space-y-1.5 text-[15px] text-slate">
                      {pk.runs.map((r) => (
                        <li key={r} className="flex gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red" aria-hidden="true" />
                          {r}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto pt-7">
                    <a
                      href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hello Redbay Group, I would like a free quote for the ${pk.name} solar package. My site is in: `)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-12 w-full items-center justify-center rounded-full bg-charcoal-deep px-6 font-semibold text-white transition-colors hover:bg-red"
                    >
                      Get a quote
                    </a>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mx-auto mt-8 max-w-2xl text-center text-[15px] leading-relaxed text-slate">
                Not sure which one?{" "}
                <Link href="/solar-calculator/" className="font-medium text-charcoal-deep underline underline-offset-4 hover:text-red">
                  Work it out from your Kenya Power bill
                </Link>
                . Bigger systems for schools and businesses are designed to order.
              </p>
            </div>
          </section>
        ) : (
          <ProjectsFor
            division={c.division}
            title={{ Homes: "Homes we have built", Schools: "Schools we have built", Interiors: "Interior projects", Energy: "Energy projects" }[c.division]}
          />
        )}
        {ideas.length > 0 && (
          <section className="bg-mist py-24 md:py-28">
            <div className={wrap}>
              <SectionHead
                label="Inspiration"
                title="Interior ideas"
                text="Warm, modern finishes we can create in your home: gypsum ceilings with hidden lighting, timber doors, built-in wardrobes and fitted kitchens. These are 3D renders, not photos of completed work."
              />
              {ideas.map((d) => (
                <div key={d.slug} className="mt-12">
                  <Gallery base={`/designs/${d.slug}`} photos={d.photos.slice(d.interiorsFrom)} />
                  <p className="mt-6 text-center text-[15px] text-slate">
                    Interiors from the{" "}
                    <Link href={`/designs/${d.slug}/`} className="font-medium text-charcoal-deep underline underline-offset-4 hover:text-red">
                      {d.name}
                    </Link>{" "}
                    design.
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
        {guides.length > 0 && (
          <section className="py-24 md:py-28">
            <div className={wrap}>
              <SectionHead label="Guides" title="Read before you decide" />
              <ul className="mx-auto mt-12 grid max-w-4xl gap-3 md:grid-cols-2">
                {guides.map((g) => (
                  <li key={g.slug}>
                    <Link
                      href={`/insights/${g.slug}/`}
                      className="group flex h-full items-start justify-between gap-4 rounded-2xl border border-line p-6 transition-colors hover:bg-mist"
                    >
                      <span>
                        <span className="block text-lg font-semibold tracking-tight">{g.title}</span>
                        <span className="mt-1 block text-[15px] leading-relaxed text-slate">{g.description}</span>
                      </span>
                      <ArrowUpRight className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
        {c.slug === "schools" && (
          <section className="border-t border-line py-16">
            <div className={`${wrap} text-center`}>
              <Link href="/capability-statement/" className="inline-flex items-center gap-1.5 text-lg font-medium text-charcoal-deep underline underline-offset-4 hover:text-red">
                Procurement team? See our capability statement <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </section>
        )}
        {c.division === "Energy" && projects.some((p) => p.division === "Energy") && <ProjectsFor division="Energy" title="Energy projects" />}
        {c.slug === "energy" && (
          <section className="border-t border-line py-16">
            <div className={`${wrap} flex flex-col items-center gap-4 text-center`}>
              <Link href="/solar-calculator/" className="inline-flex items-center gap-1.5 text-lg font-medium text-charcoal-deep underline underline-offset-4 hover:text-red">
                What size solar system do you need? Try the solar calculator <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/hybrid-solar-wind-systems/" className="inline-flex items-center gap-1.5 text-lg font-medium text-charcoal-deep underline underline-offset-4 hover:text-red">
                Does wind make sense at your site? Try the hybrid system check <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </section>
        )}
        {c.division === "Energy" ? (
          <StepsSection title="How a solar job runs" text="You know the system size and the quote before any work starts." items={energySteps} />
        ) : (
          <StepsSection />
        )}
        <OtherCompanies current={c.slug} />
        <CtaPanel message={`Hello Redbay Group, I would like to talk about a ${c.division.toLowerCase()} project.`} />
      </main>
      <Footer />
    </>
  );
}
