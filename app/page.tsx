import { FreeTools } from "@/components/free-tools";
import Link from "@/components/link";
import { ArrowUpRight, Droplets, House, School, Sofa, Sun, type LucideIcon } from "lucide-react";
import { BuildSteps } from "@/components/build-steps";
import { DesignCard } from "@/components/design-card";
import { Badge, CtaPanel, Footer, Nav, SectionHead, wrap } from "@/components/chrome";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { designs } from "@/lib/designs";
import { insights } from "@/lib/insights";
import { pageMeta } from "@/lib/seo";
import { approach, companies, companyHref, photoSrc, projects, site, type Division } from "@/lib/site";

const featuredProjects = ["karen-perimeter-wall", "nanyuki-perimeter-wall", "kericho-roofing", "kamulu-roofing-shell", "kikuyu-house", "diani-maisonette", "lukenya-four-bedroom", "nakuru-interiors"];
const featuredDesigns = ["colour-block-bungalow", "round-house", "stone-solar-cottage"];
const featuredGuides = ["perimeter-wall-cost-kenya", "septic-tank-or-biodigester", "how-to-read-a-bill-of-quantities", "perimeter-walls-what-to-know", "net-metering-kenya", "types-of-iron-sheets-kenya"];

export const metadata = pageMeta({
  title: "Redbay Group | Building Contractors for Homes and Schools in Kenya",
  description:
    "Redbay Group builds homes, schools and the infrastructure for better living and learning in Kenya. NCA Category 7 contractor in Ruaraka, Nairobi.",
  path: "/",
  absoluteTitle: true,
});

const icons: Record<Division, LucideIcon> = { Homes: House, Schools: School, Interiors: Sofa, Energy: Sun, Essentials: Droplets };

const heroWhatsApp = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hello Redbay, I would like a price for a project.")}`;

function Hero() {
  return (
    <section id="top" className="pt-10 md:pt-16 short:pt-6">
      <div className={`${wrap} text-center`}>
        <Reveal>
          <Badge>
            <span className="h-1.5 w-1.5 rounded-full bg-red" aria-hidden="true" />
            {site.nca} contractor, Nairobi
          </Badge>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="heading mx-auto mt-6 max-w-4xl text-[clamp(2.3rem,6vw,4.6rem)] short:mt-4 short:text-[3.1rem]">
            We build homes and schools across Kenya.
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-slate md:text-xl short:mt-3 short:text-lg">
            Get a price in minutes with our free calculators, or send us your plan on WhatsApp.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row short:mt-5">
            <Button asChild>
              <a href={heroWhatsApp} target="_blank" rel="noopener noreferrer">Get a price on WhatsApp</a>
            </Button>
            <Button asChild variant="charcoal">
              <Link href="/house-cost-calculator/">Try the house cost calculator</Link>
            </Button>
          </div>
        </Reveal>
        <Reveal delay={0.25}>
          <dl className="mx-auto mt-8 grid max-w-3xl grid-cols-3 divide-x divide-line rounded-2xl border border-line bg-white py-4 shadow-sm md:py-5 short:mt-5 short:py-3">
            {[
              [`Since ${site.founded}`, "Building in Kenya"],
              [site.nca.replace("Category ", ""), "Licensed contractor"],
              ["Insured", "All Risk cover"],
            ].map(([a, b]) => (
              <div key={a} className="px-1 min-[400px]:px-2 md:px-4">
                <dt className="heading whitespace-nowrap text-[15px] leading-tight min-[400px]:text-lg md:text-2xl">{a}</dt>
                <dd className="mt-1 text-xs leading-snug text-slate min-[400px]:text-[13px] md:text-sm">{b}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
      <div className="mx-auto mt-8 w-full max-w-[1400px] px-3 md:mt-10 md:px-6 short:mt-6">
        <div className="overflow-hidden rounded-[28px] bg-mist">
          {/* eslint-disable-next-line @next/next/no-img-element -- static export: images are pre-sized WebP */}
          <img
            src={photoSrc("nanyuki-baraka-home", "finished-front", 800)}
            srcSet={`${photoSrc("nanyuki-baraka-home", "finished-front", 800)} 800w, ${photoSrc("nanyuki-baraka-home", "finished-front", 1600)} 1600w`}
            sizes="(min-width: 1400px) 1400px, 100vw"
            alt="Finished two-storey maisonette built by Redbay in Baraka Estate, Nanyuki"
            width={1600}
            height={720}
            fetchPriority="high"
            decoding="async"
            className="aspect-[4/3] w-full object-cover md:aspect-[1600/720]"
          />
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="scroll-mt-16 border-t border-line py-14 md:py-24">
      <div className={`${wrap} grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16`}>
        <div>
          <SectionHead label="About us" title="Better places to live, learn and thrive." center={false} />
          <Reveal delay={0.1} className="mt-6 max-w-xl space-y-4 text-lg leading-relaxed text-slate">
            <p>
              Redbay Group is the brand of {site.legal}, an {site.nca} licensed contractor based in {site.location},
              building since {site.founded}.
            </p>
            <p>
              Through four divisions, we deliver residential construction, school infrastructure, interior
              solutions and renewable energy systems, and Redbay Essentials supplies building materials. We combine practical expertise, thoughtful design and quality
              execution to create lasting value.
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="hidden lg:block">
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element -- static export: images are pre-sized WebP */}
            <img
              src={photoSrc("merishaw-school", "courtyard-finished", 800)}
              srcSet={`${photoSrc("merishaw-school", "courtyard-finished", 800)} 800w, ${photoSrc("merishaw-school", "courtyard-finished", 1600)} 1600w`}
              sizes="(min-width: 1240px) 580px, 50vw"
              alt="Finished courtyard at Merishaw School, Isinya, built by Redbay"
              width={1600}
              height={900}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full rounded-[28px] bg-mist object-cover"
            />
            <figcaption className="mt-3 text-sm text-slate">Redbay project: Merishaw School, Isinya, Kajiado</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

function Companies() {
  return (
    <section id="companies" className="scroll-mt-16 border-t border-line py-14 md:py-24">
      <div className={wrap}>
        <SectionHead label="Our divisions" title="Specialised expertise. One group." />
        <ul className="mt-10 grid md:mt-14 grid gap-4 md:grid-cols-2">
          {companies.map((c, i) => {
            const Icon = icons[c.division];
            return (
              <Reveal as="li" key={c.name} delay={(i % 2) * 0.08} className={`h-full ${i === companies.length - 1 && companies.length % 2 === 1 ? "md:col-span-2" : ""}`}>
                  <Link
                    href={companyHref(c)}
                    className="group flex h-full flex-col rounded-3xl bg-mist p-8 transition-colors hover:bg-[#ebebe9] md:p-10"
                  >
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-charcoal-deep">
                      <Icon className="h-5 w-5 text-white" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <span className="flex items-center gap-1.5 text-sm text-slate">
                      {c.division}
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </div>
                  <h3 className="heading mt-10 text-[28px] md:text-[32px]">{c.name}</h3>
                  <p className="mt-2 text-lg font-semibold text-charcoal-deep">{c.line}</p>
                  <p className="mt-3 max-w-md text-[15px] leading-relaxed text-slate">{c.text}</p>
                  </Link>
                </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="scroll-mt-16 bg-mist py-14 md:py-32">
      <div className={wrap}>
        <SectionHead
          label="Our projects"
          title="Built with purpose. Designed to last."
          text="Explore our work across residential developments, educational facilities, interiors and renewable energy."
        />
        <ul className="mt-10 grid md:mt-14 grid gap-4 md:grid-cols-3">
          {projects.slice(0, 3).map((p, i) => (
            <Reveal as="li" key={`${p.name}-${p.place}`} delay={i * 0.06} className="h-full">
                <ProjectCard p={p} />
              </Reveal>
          ))}
        </ul>
        <Reveal className="mt-12 text-center">
          <Button asChild variant="charcoal">
            <Link href="/projects/">View projects</Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

function Designs() {
  return (
    <section id="designs" className="scroll-mt-16 py-14 md:py-32">
      <div className={wrap}>
        <SectionHead
          label="Home designs"
          title="Find a design you love. We will build it."
          text="Concept designs we can build for you, from a modern four-bedroom maisonette to a stone cottage with a solar roof."
        />
        <ul className="mt-10 grid md:mt-14 grid gap-4 md:grid-cols-3">
          {designs.slice(0, 3).map((d, i) => (
            <Reveal as="li" key={d.slug} delay={i * 0.06} className="h-full">
                <DesignCard d={d} isNew={i === 0} />
              </Reveal>
          ))}
        </ul>
        <Reveal className="mt-12 text-center">
          <Button asChild variant="charcoal">
            <Link href="/designs/">See all {designs.length} designs</Link>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}

function Explore() {
  const pj = featuredProjects.map((slug) => projects.find((p) => "slug" in p && p.slug === slug)).filter(Boolean) as (typeof projects)[number][];
  const ds = featuredDesigns.map((slug) => designs.find((d) => d.slug === slug)).filter(Boolean) as typeof designs;
  const gd = featuredGuides.map((slug) => insights.find((i) => i.slug === slug)).filter(Boolean) as typeof insights;
  const link = "text-charcoal underline-offset-4 hover:underline";
  return (
    <section id="explore" className="scroll-mt-16 border-t border-line py-20 md:py-24">
      <div className={wrap}>
        <SectionHead label="Explore more" title="Recent work, designs and guides." text="A closer look at what we have built, what we can build for you, and what to know before you start." />
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          <div>
            <h3 className="font-medium">Recent projects</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {pj.map((p) => (
                <li key={(p as { slug: string }).slug}>
                  <Link className={link} href={`/projects/${(p as { slug: string }).slug}/`}>{p.name}, {p.place}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-medium">Home designs</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {ds.map((d) => (
                <li key={d.slug}><Link className={link} href={`/designs/${d.slug}/`}>{d.name}</Link></li>
              ))}
            </ul>
            <p className="mt-4 text-sm"><Link className={link} href="/locations/">Where we build</Link> · <Link className={link} href="/contact/">Contact us</Link></p>
          </div>
          <div>
            <h3 className="font-medium">Popular guides</h3>
            <ul className="mt-4 space-y-2 text-sm">
              {gd.map((g) => (
                <li key={g.slug}><Link className={link} href={`/insights/${g.slug}/`}>{g.title}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Approach() {
  return (
    <section id="approach" className="scroll-mt-16 py-14 md:py-32">
      <div className={wrap}>
        <SectionHead
          label="Our approach"
          title="Quality in every detail."
          text="Good development starts with sound planning and is defined by the quality of its execution."
        />
        <BuildSteps items={approach} />
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <FreeTools />
        <About />
        <Companies />
        <Projects />
        <Designs />
        <Explore />
        <Approach />
        <CtaPanel />
      </main>
      <Footer />
    </>
  );
}
