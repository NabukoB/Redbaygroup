"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { ksh } from "@/lib/wall";
import { MAX_AREA, systems, waterproofingEstimate, type SystemId } from "@/lib/waterproofing-calc";

// Area and system in, rolls / drums / kits and an estimate out, then a free quote on WhatsApp.
export function WaterproofingCalculator() {
  const [area, setArea] = useState("40");
  const [system, setSystem] = useState<SystemId>("app35");
  const e = waterproofingEstimate(area, system);
  const chosen = systems.find((s) => s.id === system)!;
  const message = `Hello Redbay Group, I used your waterproofing calculator: about ${e.area} m² with ${chosen.label}. Materials ${ksh(e.materials)} (${e.lines.map((l) => `${l.qty} ${l.unit}`).join(", ")}), installation ${ksh(e.labour)}, total ${ksh(e.total)}. Please send a free quote. My site is in: `;

  return (
    <div className="rounded-3xl bg-charcoal-deep p-6 text-white md:p-10">
      <p className="text-sm font-medium text-white/70">What are you waterproofing?</p>
      <div className="mt-3 grid gap-2 sm:grid-cols-3" role="group" aria-label="Waterproofing system">
        {systems.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSystem(s.id)}
            aria-pressed={system === s.id}
            className={`rounded-2xl p-4 text-left transition-colors ${system === s.id ? "bg-white text-charcoal-deep" : "bg-white/10 hover:bg-white/15"}`}
          >
            <span className="block font-semibold">{s.label}</span>
            <span className={`mt-1 block text-sm leading-snug ${system === s.id ? "text-slate" : "text-white/60"}`}>{s.use}</span>
          </button>
        ))}
      </div>

      <label htmlFor="wp-area" className="mt-8 block text-sm font-medium text-white/70">
        Area to waterproof (m²)
      </label>
      <div className="mt-3 flex items-center gap-3">
        <input
          id="wp-area"
          type="number"
          inputMode="decimal"
          min={1}
          max={MAX_AREA}
          value={area}
          onChange={(ev) => setArea(ev.target.value)}
          className="h-14 w-full max-w-[220px] rounded-2xl bg-white px-5 text-2xl font-semibold text-charcoal-deep outline-none focus-visible:ring-2 focus-visible:ring-red"
        />
        <span className="text-lg text-white/70">m²</span>
      </div>
      <p className="mt-2 text-sm text-white/55">Length × width of the roof, floor or walls. For upstands, add the edge length × 0.15 m.</p>
      {e.tooBig && <p className="mt-2 text-sm text-white/70">The calculator stops at {MAX_AREA.toLocaleString("en-KE")} m². Send us the drawings for a proper quote.</p>}

      <div className="mt-8 border-t border-white/10 pt-8" aria-live="polite">
        <p className="text-sm text-white/60">What you need</p>
        <ul className="mt-3 space-y-2">
          {e.lines.map((l) => (
            <li key={l.item} className="flex flex-wrap justify-between gap-x-4 text-[15px]">
              <span>
                <span className="font-semibold">{l.qty} {l.unit}</span> <span className="text-white/65">{l.item}, {ksh(l.each)} each</span>
              </span>
              <span className="font-semibold">{ksh(l.total)}</span>
            </li>
          ))}
          <li className="flex flex-wrap justify-between gap-x-4 text-[15px]">
            <span>
              <span className="font-semibold">Installation</span> <span className="text-white/65">{e.area} m² × {ksh(e.rate)} per m²</span>
            </span>
            <span className="font-semibold">{ksh(e.labour)}</span>
          </li>
        </ul>
        <p className="mt-6 text-sm text-white/60">Estimated total, supplied and installed</p>
        <p className="mt-1 text-[clamp(1.7rem,5.6vw,2.7rem)] font-semibold leading-tight tracking-tight">{ksh(e.total)}</p>
        <p className="mt-2 text-sm text-white/55">Materials {ksh(e.materials)} and installation {ksh(e.labour)}. No VAT is added.</p>
      </div>

      <a
        href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex h-14 w-full items-center justify-center rounded-full bg-red px-8 text-base font-semibold text-white transition-colors hover:bg-red/90 sm:w-auto"
      >
        Get a free quote on WhatsApp
      </a>
      <p className="mt-4 text-sm leading-relaxed text-white/50">
        A guide, not a quote. Cracks, old coatings, falls to drains and upstands change the price. We measure and confirm after seeing the site, for free.
      </p>
    </div>
  );
}
