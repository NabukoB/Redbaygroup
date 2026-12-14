import Link from "@/components/link";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/json-ld";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { breadcrumbLd } from "@/lib/seo";
import { companies, site } from "@/lib/site";
import { locations } from "@/lib/locations";

export { Nav } from "@/components/nav";

export const wrap = "mx-auto w-full max-w-[1240px] px-5 md:px-10";

// Project card rows: 3 across on desktop, 2 on tablet, 1 on phone.
// Cards wrap and the last row is centred, so there is never an empty slot.
export const cardRow = "flex flex-wrap justify-center gap-4";
export const cardItem = "h-full w-full md:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]";

export const whatsappLink = (text = "Hello Redbay Group, I would like to start a project.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

// Small charcoal-black pill used for section labels and tags
export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-charcoal-deep px-3.5 py-1.5 text-[13px] font-medium text-white">
      {children}
    </span>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <span className="block h-4 w-4 rounded-[4px] bg-red" aria-hidden="true" />
      <span className="text-lg font-semibold tracking-tight text-charcoal-deep">
        Redbay <span className="font-normal text-slate">Group</span>
      </span>
    </span>
  );
}

export function SectionHead({ label, title, text, center = true, as = "h2" }: { label: string; title: string; text?: string; center?: boolean; as?: "h1" | "h2" }) {
  const H = as;
  return (
    <Reveal className={center ? "mx-auto max-w-2xl text-center" : "max-w-xl"}>
      <Badge>{label}</Badge>
      <H className="heading mt-5 text-[clamp(2.1rem,4.4vw,3.4rem)]">{title}</H>
      {text && <p className="mt-5 text-lg leading-relaxed text-slate">{text}</p>}
    </Reveal>
  );
}

// Visible breadcrumb trail plus the matching structured data
export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      <JsonLd data={breadcrumbLd(all)} />
      <nav aria-label="Breadcrumb" className="text-sm text-slate">
        <ol className="flex flex-wrap items-center gap-1.5">
          {all.map((it, i) => (
            <li key={it.path} className="flex items-center gap-1.5">
              {i > 0 && <span aria-hidden="true">/</span>}
              {i < all.length - 1 ? (
                <Link className="inline-block py-2.5 hover:text-charcoal-deep" href={it.path}>{it.name}</Link>
              ) : (
                <span aria-current="page" className="text-charcoal-deep">{it.name}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

// Top of every inner page: breadcrumb, label, the page's one h1, and intro.
// `asideDesktop` hides the right-hand panel on phones, where it would only push the page down.
export function PageHero({ crumbs, label, title, sub, intro, children, asideDesktop = false }: { crumbs: { name: string; path: string }[]; label: string; title: string; sub?: string; intro: string; children?: ReactNode; asideDesktop?: boolean }) {
  return (
    <section className="pb-16 pt-10 md:pb-20 md:pt-14 short:pb-12 short:pt-6">
      <div className={wrap}>
        <Breadcrumbs items={crumbs} />
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-center short:mt-4">
          <Reveal className={children ? "lg:col-span-6" : "lg:col-span-8"}>
            <Badge>{label}</Badge>
            <h1 className="heading mt-5 text-[clamp(2.5rem,5.4vw,4.4rem)] short:mt-4 short:text-[2.9rem]">{title}</h1>
            {sub && <p className="mt-4 text-xl font-semibold tracking-tight text-charcoal-deep md:text-2xl short:mt-3 short:text-xl">{sub}</p>}
            <p className={`${sub ? "mt-4" : "mt-6"} max-w-xl text-lg leading-relaxed text-slate md:text-xl short:mt-3 short:text-lg`}>{intro}</p>
          </Reveal>
          {children && <Reveal delay={0.1} className={`lg:col-span-6 ${asideDesktop ? "hidden lg:block" : ""}`}>{children}</Reveal>}
        </div>
      </div>
    </section>
  );
}

// The black "start a project" panel used at the end of pages
export function CtaPanel({ title = "Send your plan. Get a fixed price.", text = "WhatsApp us your drawings or a few photos of the site. We reply with an itemised quote, line by line, and one fixed price.", message, button = "Start a project on WhatsApp" }: { title?: string; text?: string; message?: string; button?: string }) {
  return (
    <section className="pb-24 md:pb-32">
      <div className={wrap}>
        <Reveal>
          <div className="rounded-[28px] bg-charcoal-deep px-6 py-16 text-center text-white md:px-16 md:py-24">
            <h2 className="heading mx-auto max-w-3xl text-[clamp(2.3rem,5vw,4rem)]">{title}</h2>
            <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-white/65">{text}</p>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild>
                <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">{button}</a>
              </Button>
              <Button asChild variant="outlineLight">
                <a href={`tel:${site.phone.replace(/\s/g, "")}`}>Call {site.phone}</a>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const fl = "inline-block py-2.5 hover:text-charcoal-deep md:py-0";
const footerCompany = [
  ["/about/", "About"],
  ["/projects/", "Projects"],
  ["/designs/", "Home designs"],
  ["/services/", "Specialised services"],
  ["/insights/", "Knowledge Hub"],
  ["/developers/", "For developers"],
  ["/capability-statement/", "For institutions"],
  ["/build-in-kenya-from-abroad/", "Build from abroad"],
  ["/building-with-a-construction-loan/", "Building with a loan"],
  ["/bill-of-quantities-service/", "BoQ service"],
  ["/book-a-site-visit/", "Book a site visit"],
  ["/get-a-quote/", "Get a quote"],
  ["/contact/", "Contact"],
] as const;
const footerTools = [
  ["/house-cost-calculator/", "House cost"],
  ["/perimeter-wall-calculator/", "Perimeter wall"],
  ["/roofing-sheets-calculator/", "Roofing sheets"],
  ["/waterproofing-calculator/", "Waterproofing"],
  ["/solar-calculator/", "Solar size"],
  ["/building-materials-calculator/", "Building materials"],
  ["/rental-block-calculator/", "Rental block returns"],
  ["/hybrid-solar-wind-systems/", "Solar and wind check"],
  ["/contractor-checklist/", "Contractor checklist"],
] as const;

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className={`${wrap} grid gap-10 py-14 lg:grid-cols-12`}>
        <div className="lg:col-span-3">
          <Logo />
          <p className="mt-3 max-w-xs text-[15px] leading-relaxed text-slate">
            {site.tagline} Homes, schools, interiors and energy across Kenya.
          </p>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Divisions">
            {["Homes", "Schools", "Interiors", "Energy", "Essentials"].map((d) => (
              <li key={d}>
                <Badge>{d}</Badge>
              </li>
            ))}
          </ul>
        </div>
        <nav className="grid grid-cols-2 gap-x-6 gap-y-10 text-[15px] sm:grid-cols-3 lg:col-span-9 lg:grid-cols-[1fr_1.1fr_1fr_1fr_1.45fr]" aria-label="Footer">
          <div>
            <p className="font-semibold text-charcoal-deep">Divisions</p>
            <ul className="mt-3 text-slate md:space-y-2">
              {companies.map((c) => (
                <li key={c.slug}>
                  <Link className={fl} href={`/companies/${c.slug}/`}>{c.name.replace("Redbay ", "")}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-semibold text-charcoal-deep">Company</p>
            <ul className="mt-3 text-slate md:space-y-2">
              {footerCompany.map(([href, label]) => (
                <li key={href}><Link className={fl} href={href}>{label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-semibold text-charcoal-deep">Free calculators</p>
            <ul className="mt-3 text-slate md:space-y-2">
              {footerTools.map(([href, label]) => (
                <li key={href}><Link className={fl} href={href}>{label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-semibold text-charcoal-deep">Areas</p>
            <ul className="mt-3 text-slate md:space-y-2">
              {locations.map((l) => (
                <li key={l.slug}>
                  <Link className={fl} href={`/locations/${l.slug}/`}>{l.name}</Link>
                </li>
              ))}
              <li><Link className={fl} href="/locations/">All areas</Link></li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-charcoal-deep">Talk to us</p>
            <ul className="mt-3 text-slate md:space-y-2">
              <li><a className={fl} href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></li>
              <li><a className={fl} href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
              <li><a className={`${fl} break-all`} href={`mailto:${site.email}`}>{site.email}</a></li>
              <li>{site.address}</li>
              <li><a className={fl} href={site.googleProfile} target="_blank" rel="noopener noreferrer">Find us on Google</a></li>
              <li><a className={fl} href={site.googleProfile} target="_blank" rel="noopener noreferrer">Review us on Google</a></li>
              <li><a className={fl} href={site.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></li>
            </ul>
          </div>
        </nav>
      </div>
      <div className="border-t border-line">
        <p className={`${wrap} pb-24 pt-6 text-sm text-slate md:pb-6`}>
          <Link className="mr-3 underline underline-offset-4 hover:text-charcoal-deep" href="/privacy/">Privacy</Link>
          © {site.name}. {site.legal} is an {site.nca} licensed contractor registered with the National Construction Authority.
        </p>
      </div>
    </footer>
  );
}
