import Link from "@/components/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHead, wrap } from "@/components/chrome";
import { tiers } from "@/lib/house-cost";
import { WALL_RATE_RANGE, ksh } from "@/lib/wall";

type Tool = { href: string; name: string; text: string; figure?: string };
const tools: readonly Tool[] = [
  { href: "/house-cost-calculator/", name: "House cost calculator", text: "A quick published-guide estimate from your floor area.", figure: `From ${ksh(tiers[0].low)} per m²` },
  { href: "/perimeter-wall-calculator/", name: "Perimeter wall calculator", text: "Wall cost from your boundary length.", figure: `${WALL_RATE_RANGE} per metre` },
  { href: "/roofing-sheets-calculator/", name: "Roofing sheets calculator", text: "How many sheets your roof needs." },
  { href: "/waterproofing-calculator/", name: "Waterproofing calculator", text: "Rolls, primer or kits, with the cost." },
  { href: "/solar-calculator/", name: "Solar calculator", text: "The system size for your bill or appliances." },
  { href: "/building-materials-calculator/", name: "Building materials calculator", text: "Blocks, cement, sand and ballast." },
  { href: "/contractor-checklist/", name: "Contractor checklist", text: "One page to check before you sign." },
  { href: "/hybrid-solar-wind-systems/", name: "Does wind make sense at your site?", text: "A five-question solar and wind check." },
];

export function FreeTools({ heading = "Free tools to plan your project" }: { heading?: string }) {
  return (
    <section id="tools" className="scroll-mt-16 border-t border-line py-14 md:py-24">
      <div className={wrap}>
        <SectionHead label="Free tools" title={heading} text="Quick answers before you speak to anyone. Each one ends with an easy way to ask us for the real figures." />
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 md:mt-12 md:gap-4 lg:grid-cols-3">
          {tools.map((t) => (
            <li key={t.href} className="h-full">
              <Link href={t.href} className="group flex h-full flex-row items-center justify-between gap-4 rounded-2xl bg-mist p-4 transition-colors hover:bg-[#ebebe9] md:flex-col md:items-stretch md:rounded-3xl md:p-7">
                <span>
                  <span className="block text-base font-semibold leading-snug tracking-tight md:text-lg">{t.name}</span>
                  {t.figure && <span className="mt-0.5 block text-sm font-semibold text-red md:mt-1 md:text-[15px]">{t.figure}</span>}
                  <span className="mt-1 block text-sm leading-snug text-slate md:mt-2 md:text-[15px] md:leading-relaxed">{t.text}</span>
                </span>
                <span className="mt-4 hidden items-center gap-1.5 text-sm font-medium text-charcoal-deep md:inline-flex">
                  Try it <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white md:hidden" aria-hidden="true">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
