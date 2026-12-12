"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { MAX_METRES, PRECAST_LORRY, PRECAST_RATE, WALL_RATE_RANGE, ksh, plots, precastEstimate, wallEstimate } from "@/lib/wall";



export function WallCalculator() {
  const [length, setLength] = useState("100");
  const [kind, setKind] = useState<"stone" | "precast">("stone");
  const { metres: m, low, high, tooLong } = wallEstimate(length);
  const pre = precastEstimate(length);
  const message =
    kind === "stone"
      ? `Hello Redbay Group, I used your perimeter wall calculator: about ${m} m of stone wall, estimate ${ksh(low)} to ${ksh(high)}. I would like an exact quote. My site is in: `
      : `Hello Redbay Group, I used your perimeter wall calculator: about ${m} m of precast wall, estimate ${ksh(pre.price)} plus transport. I would like an exact quote. My site is in: `;

  return (
    <div className="rounded-3xl bg-charcoal-deep p-6 text-white md:p-10">
      <div className="mb-6 inline-flex rounded-full bg-white/10 p-1" role="group" aria-label="Type of wall">
        {(["stone", "precast"] as const).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setKind(k)}
            aria-pressed={kind === k}
            className={`h-10 rounded-full px-5 text-sm font-semibold transition-colors ${kind === k ? "bg-white text-charcoal-deep" : "text-white/80 hover:text-white"}`}
          >
            {k === "stone" ? "Stone wall" : "Precast wall"}
          </button>
        ))}
      </div>
      <label htmlFor="wall-length" className="block text-sm font-medium text-white/70">
        Length of your boundary (metres)
      </label>
      <div className="mt-3 flex items-center gap-3">
        <input
          id="wall-length"
          type="number"
          inputMode="decimal"
          min={1}
          max={MAX_METRES}
          value={length}
          onChange={(e) => setLength(e.target.value)}
          className="h-14 w-full max-w-[220px] rounded-2xl bg-white px-5 text-2xl font-semibold text-charcoal-deep outline-none focus-visible:ring-2 focus-visible:ring-red"
        />
        <span className="text-lg text-white/70">metres</span>
      </div>
      {tooLong && (
        <p className="mt-2 text-sm text-white/70">That is a very long perimeter wall. The calculator stops at 10,000 m; send us the details for a proper quote.</p>
      )}

      <p className="mt-6 text-sm text-white/60">Not sure? Start from a common plot size:</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {plots.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => setLength(String(p.m))}
            className={`rounded-full px-4 py-2 text-sm transition-colors ${m === p.m ? "bg-white text-charcoal-deep" : "bg-white/10 hover:bg-white/20"}`}
          >
            {p.label} · {p.m} m
          </button>
        ))}
      </div>

      <div className="mt-8 border-t border-white/10 pt-8" aria-live="polite">
        {kind === "stone" ? (
          <>
            <p className="text-sm text-white/60">Estimated stone wall cost</p>
            <p className="mt-1 text-[clamp(1.7rem,5.6vw,2.7rem)] font-semibold leading-tight tracking-tight"><span className="whitespace-nowrap">{ksh(low)}</span> to <span className="whitespace-nowrap">{ksh(high)}</span></p>
            <p className="mt-3 text-[15px] leading-relaxed text-white/65">
              {m} m × {WALL_RATE_RANGE} per metre, depending on the specification, for a perimeter wall 2.4 m high on a 0.8 m deep foundation. No VAT is added. The gate is priced separately.
            </p>
          </>
        ) : (
          <>
            <p className="text-sm text-white/60">Estimated precast wall cost</p>
            <p className="mt-1 text-[clamp(1.7rem,5.6vw,2.7rem)] font-semibold leading-tight tracking-tight"><span className="whitespace-nowrap">{ksh(pre.price)}</span> <span className="text-lg font-medium text-white/70">+ transport</span></p>
            <p className="mt-3 text-[15px] leading-relaxed text-white/65">
              {m} m × {ksh(PRECAST_RATE)} a metre for a precast wall 2.4 m high, put up, with concrete posts in concrete footings. Transport is extra: about {pre.lorries} {pre.lorries === 1 ? "lorry" : "lorries"} at {ksh(PRECAST_LORRY)} each within Nairobi, more for far counties. No VAT is added. The gate and any razor wire are priced separately.
            </p>
          </>
        )}
      </div>

      <a
        href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex h-14 w-full items-center justify-center rounded-full bg-red px-8 text-base font-semibold text-white transition-colors hover:bg-red/90 sm:w-auto"
      >
        Get an exact quote on WhatsApp
      </a>
      <p className="mt-4 text-sm leading-relaxed text-white/50">
        This is a guide, not a quote. Soil, slope, access and finish can change the price. We confirm the exact rate after seeing the site.
      </p>
    </div>
  );
}
