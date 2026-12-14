"use client";

import Link from "@/components/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { companies, site } from "@/lib/site";

const wrap = "mx-auto w-full max-w-[1240px] px-5 md:px-10";

function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <span className="block h-4 w-4 rounded-[4px] bg-red" aria-hidden="true" />
      <span className="text-lg font-semibold tracking-tight text-charcoal-deep">
        Redbay <span className="font-normal text-slate">Group</span>
      </span>
    </span>
  );
}

type Item = { href: string; name: string; line: string };
type Group = { id: string; label: string; href: string; match: string[]; items: Item[] };

// The menu, grouped by what a visitor came for. Designs and Projects are the busiest pages,
// so they stay as direct links; the rest sit in two dropdowns.
const build: Group = {
  id: "build-menu",
  label: "Services",
  href: "/services/",
  match: ["/services", "/companies", "/developers", "/bill-of-quantities-service", "/site-supervision", "/building-inspection"],
  items: [
    ...companies.filter((c) => c.slug !== "essentials").map((c) => ({ href: `/companies/${c.slug}/`, name: c.name.replace("Redbay ", ""), line: c.line })),
    { href: "/services/", name: "Specialised services", line: "Drawings, BoQs, roofing, waterproofing, supervision." },
    { href: "/developers/", name: "For developers", line: "Rental blocks, hostels and gated plots." },
  ],
};
const tools: Group = {
  id: "tools-menu",
  label: "Guides",
  href: "/insights/",
  match: ["/insights", "-calculator", "/contractor-checklist", "/hybrid-solar-wind-systems"],
  items: [
    { href: "/perimeter-wall-calculator/", name: "Perimeter wall calculator", line: "Wall cost from your boundary length." },
    { href: "/house-cost-calculator/", name: "House cost calculator", line: "A guide price from your floor area." },
    { href: "/roofing-sheets-calculator/", name: "Roofing sheets calculator", line: "How many sheets your roof needs." },
    { href: "/building-materials-calculator/", name: "Building materials calculator", line: "Blocks, cement, sand and ballast." },
    { href: "/waterproofing-calculator/", name: "Waterproofing calculator", line: "Rolls, primer or kits, with the cost." },
    { href: "/solar-calculator/", name: "Solar calculator", line: "The system size for your bill." },
    { href: "/rental-block-calculator/", name: "Rental block calculator", line: "Cost, rent and payback for a rental block." },
    { href: "/contractor-checklist/", name: "Contractor checklist", line: "One page to check before you sign." },
    { href: "/insights/", name: "Knowledge Hub", line: "Plain-English building guides." },
  ],
};
const links = [
  { href: "/projects/", label: "Projects" },
  { href: "/designs/", label: "Designs" },
  { href: "/shop/", label: "Shop" },
  // Plain "Contact" too: someone looking for the phone number or email will not think to press "Get a quote"
  { href: "/contact/", label: "Contact" },
];
// About gets few visits, so on computers it sits in the footer; the phone menu still lists it
const phoneOnly = [{ href: "/about/", label: "About" }];
const localPhone = site.phone.replace(/^\+254\s?/, "0");

export function Nav() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState<string | null>(null);

  // Close menus when the page changes
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenuOpen(false);
    setDropOpen(null);
  }

  // Close menus on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropOpen(null);
        setMenuOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href: string) => pathname === href || pathname === href.replace(/\/$/, "") || pathname.startsWith(href);
  const inGroup = (g: Group) => g.match.some((m) => pathname.includes(m));
  const linkCls = (href: string) =>
    `hover:text-charcoal-deep ${isActive(href) ? "text-charcoal-deep font-medium" : ""}`;

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-white/90 backdrop-blur-md">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-charcoal-deep focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className={`${wrap} flex h-16 items-center justify-between`}>
        <Link href="/" aria-label="Redbay Group, home">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-8 text-[15px] text-slate lg:flex" aria-label="Main">
          <Dropdown group={build} open={dropOpen === build.id} setOpen={(v) => setDropOpen(v ? build.id : null)} active={inGroup(build)} />
          {links.slice(0, 2).map((l) => (
            <Link key={l.href} className={linkCls(l.href)} href={l.href}>
              {l.label}
            </Link>
          ))}
          <Dropdown group={tools} open={dropOpen === tools.id} setOpen={(v) => setDropOpen(v ? tools.id : null)} active={inGroup(tools)} wide />
          {links.slice(2).map((l) => (
            <Link key={l.href} className={linkCls(l.href)} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* The number, for people who just want to call. Shown on wide screens (computers), where it opens
              the contact page with every way to reach us; phones get the red call button instead. */}
          <Link
            href="/contact/"
            className="mr-3 hidden items-center gap-2 text-[15px] font-semibold text-charcoal-deep hover:text-red min-[1180px]:flex"
            aria-label={`Contact Redbay Group: ${site.phone}`}
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {localPhone}
          </Link>
          <a
            href={`tel:${site.phone.replace(/\s/g, "")}`}
            className="flex h-10 w-10 items-center justify-center rounded-md bg-red text-white sm:hidden"
            aria-label={`Call Redbay Group on ${site.phone}`}
          >
            <Phone className="h-[18px] w-[18px]" aria-hidden="true" />
          </a>
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link href="/contact/#quote">Get a quote</Link>
          </Button>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-md text-charcoal-deep hover:bg-mist lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-line bg-white lg:hidden"
          >
            <div className={`${wrap} max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain py-3 pb-24`}>
              <ul className="divide-y divide-line pb-2">
                {[...links.slice(0, 3), ...phoneOnly, ...links.slice(3)].map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} onClick={() => setMenuOpen(false)} className="block px-1 py-3 text-lg font-medium">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              {[build, tools].map((g) => (
                <div key={g.id} className="pb-3">
                  <p className="px-1 pb-2 pt-2 text-sm text-slate">{g.label}</p>
                  <ul className="grid grid-cols-2 gap-2">
                    {g.items.map((it) => (
                      <li key={it.href + it.name}>
                        <Link href={it.href} onClick={() => setMenuOpen(false)} className="flex h-full items-center rounded-xl bg-mist px-4 py-3 font-medium leading-snug">
                          {it.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <Button asChild className="mt-3 w-full">
                <Link href="/contact/#quote" onClick={() => setMenuOpen(false)}>Get a quote</Link>
              </Button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

// A menu heading that goes to its overview page, with a button beside it that opens the list.
// The list also opens on hover with a mouse.
function Dropdown({ group, open, setOpen, active, wide = false }: { group: Group; open: boolean; setOpen: (v: boolean) => void; active: boolean; wide?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [open, setOpen]);
  return (
    <div
      ref={ref}
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <span className={`flex items-center gap-0.5 ${active ? "font-medium text-charcoal-deep" : ""}`}>
        <Link href={group.href} className="py-2 hover:text-charcoal-deep">{group.label}</Link>
        <button
          type="button"
          className="flex h-8 w-6 items-center justify-center hover:text-charcoal-deep"
          aria-expanded={open}
          aria-controls={group.id}
          aria-label={`${open ? "Close" : "Open"} the ${group.label} menu`}
          onClick={() => setOpen(!open)}
        >
          <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden="true" />
        </button>
      </span>
      <AnimatePresence>
        {open && (
          <motion.div
            id={group.id}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className={`absolute left-1/2 top-full -translate-x-1/2 pt-2 ${wide ? "w-[620px]" : "w-[340px]"}`}
          >
            <div className={`rounded-2xl border border-line bg-white p-2 shadow-[0_12px_40px_rgba(28,29,31,0.12)] ${wide ? "grid grid-cols-2 gap-x-1" : ""}`}>
              {group.items.map((it) => (
                <Link key={it.href + it.name} href={it.href} className="block rounded-xl px-4 py-3 hover:bg-mist">
                  <span className="block font-medium text-charcoal-deep">{it.name}</span>
                  <span className="block text-sm text-slate">{it.line}</span>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
