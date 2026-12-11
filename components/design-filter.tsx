"use client";

import { useState } from "react";
import { DesignCard } from "@/components/design-card";
import { designPrice, type Design } from "@/lib/designs";

// Filter buttons for the designs page: bedrooms, bungalow or storeyed, and budget.
const groups = {
  Bedrooms: [
    ["Any", () => true],
    ["2", (d: Design) => d.bedrooms === 2],
    ["3", (d: Design) => d.bedrooms === 3],
    ["4", (d: Design) => d.bedrooms === 4],
    ["5+", (d: Design) => d.bedrooms >= 5],
  ],
  Type: [
    ["Any", () => true],
    ["Bungalow", (d: Design) => d.storeys === 1],
    ["2 storeys or more", (d: Design) => d.storeys > 1],
  ],
  Budget: [
    ["Any", () => true],
    ["Under KSh 5m", (d: Design) => designPrice(d) < 5_000_000],
    ["KSh 5m to 10m", (d: Design) => designPrice(d) >= 5_000_000 && designPrice(d) <= 10_000_000],
    ["Over KSh 10m", (d: Design) => designPrice(d) > 10_000_000],
  ],
} as const satisfies Record<string, readonly (readonly [string, (d: Design) => boolean])[]>;
type Group = keyof typeof groups;

export function DesignFilter({ designs, newSlug }: { designs: Design[]; newSlug?: string }) {
  const [picked, setPicked] = useState<Record<Group, number>>({ Bedrooms: 0, Type: 0, Budget: 0 });
  const shown = designs.filter((d) => (Object.keys(groups) as Group[]).every((g) => groups[g][picked[g]]![1](d)));

  return (
    <div>
      <div className="space-y-3" role="group" aria-label="Filter designs">
        {(Object.keys(groups) as Group[]).map((g) => (
          <div key={g} className="flex items-center gap-3">
            <span className="w-20 shrink-0 text-sm font-medium text-slate">{g}</span>
            <div className="-mr-4 flex gap-2 overflow-x-auto pb-1 pr-4 md:mr-0 md:flex-wrap md:overflow-visible">
              {groups[g].map(([label], i) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setPicked((p) => ({ ...p, [g]: i }))}
                  aria-pressed={picked[g] === i}
                  className={`h-9 shrink-0 rounded-full px-4 text-sm font-medium transition-colors ${
                    picked[g] === i ? "bg-charcoal-deep text-white" : "bg-white text-charcoal hover:bg-line"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm text-slate" aria-live="polite">
        {shown.length} {shown.length === 1 ? "design" : "designs"}
      </p>
      <ul className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((d) => (
          <li key={d.slug} className="h-full">
            <DesignCard d={d} isNew={d.slug === newSlug} />
          </li>
        ))}
      </ul>
      {shown.length === 0 && (
        <p className="mx-auto mt-4 max-w-md rounded-2xl bg-white p-8 text-center text-slate">
          No design matches yet. Tell us what you need on WhatsApp and we will draw it for you.
        </p>
      )}
    </div>
  );
}
