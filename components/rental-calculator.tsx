"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { tiers, type TierId } from "@/lib/house-cost";
import { DEFAULT_COMMON_SHARE, MAX_UNITS, rentalEstimate, unitTypes } from "@/lib/rental-block";
import { ksh } from "@/lib/wall";

const field = "mt-2 h-12 w-full rounded-2xl bg-white px-4 text-lg font-semibold text-charcoal-deep outline-none focus-visible:ring-2 focus-visible:ring-red";

export function RentalCalculator() {
  const [units, setUnits] = useState("12");
  const [unitArea, setUnitArea] = useState("45");
  const [common, setCommon] = useState(String(DEFAULT_COMMON_SHARE));
  const [tier, setTier] = useState<TierId>("standard");
  const [rent, setRent] = useState("");
  const [occupancy, setOccupancy] = useState("90");
  const [place, setPlace] = useState("");
  const e = rentalEstimate({ units, unitArea, commonShare: common, tier, rent, occupancy });
  const range = (a: number, b: number) => (a === b ? ksh(Math.round(a)) : `${ksh(Math.round(a))} to ${ksh(Math.round(b))}`);
  const million = (n: number) => (Math.round(n / 10_000) / 100).toLocaleString("en-KE", { maximumFractionDigits: 2 });
  const millions = (a: number, b: number) => (a === b ? `KSh ${million(a)} million` : `KSh ${million(a)} to ${million(b)} million`);
  const years = (a: number, b: number) => {
    const f = (n: number) => (Math.round(n * 10) / 10).toLocaleString("en-KE", { maximumFractionDigits: 1 });
    return Math.abs(a - b) < 0.05 ? `${f(a)} years` : `${f(a)} to ${f(b)} years`;
  };
  const hasRent = e.annualRent > 0;
  const message = `[Rental calculator] Hello Redbay Group, I used your rental block planner: ${e.units} units of about ${e.unitArea} m² (${tiers.find((t) => t.id === tier)!.label.toLowerCase()} finish), about ${e.builtArea} m² built, guide cost ${range(e.totalLow, e.totalHigh)}.${hasRent ? ` Rent I expect: KSh ${Number(rent).toLocaleString("en-KE")} per unit per month at ${occupancy}% occupancy.` : ""} I would like a BoQ and a proper quote. My plot is in: ${place}`;

  return (
    <div className="rounded-3xl bg-charcoal-deep p-6 text-white md:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="rb-units" className="text-sm font-medium text-white/70">Number of units</label>
          <input id="rb-units" type="number" inputMode="numeric" min={1} max={MAX_UNITS} value={units} onChange={(x) => setUnits(x.target.value)} className={field} />
        </div>
        <div>
          <label htmlFor="rb-area" className="text-sm font-medium text-white/70">Average unit size (m²)</label>
          <input id="rb-area" type="number" inputMode="decimal" min={1} value={unitArea} onChange={(x) => setUnitArea(x.target.value)} className={field} />
        </div>
      </div>

      <p className="mt-5 text-sm text-white/60">Common unit sizes</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {unitTypes.map((u) => (
          <button key={u.label} type="button" onClick={() => setUnitArea(String(u.m2))} className={`rounded-full px-4 py-2 text-sm transition-colors ${Number(unitArea) === u.m2 ? "bg-white text-charcoal-deep" : "bg-white/10 hover:bg-white/20"}`}>
            {u.label}
          </button>
        ))}
      </div>

      <p className="mt-6 text-sm text-white/60">Finish level</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {tiers.map((t) => (
          <button key={t.id} type="button" onClick={() => setTier(t.id)} className={`rounded-full px-4 py-2 text-sm transition-colors ${tier === t.id ? "bg-white text-charcoal-deep" : "bg-white/10 hover:bg-white/20"}`}>
            {t.label} · {t.low === t.high ? ksh(t.low) : `${ksh(t.low)} to ${ksh(t.high)}`} per m²
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="rb-common" className="text-sm font-medium text-white/70">Stairs and corridors (% extra)</label>
          <input id="rb-common" type="number" inputMode="decimal" min={0} max={50} value={common} onChange={(x) => setCommon(x.target.value)} className={field} />
        </div>
        <div>
          <label htmlFor="rb-rent" className="text-sm font-medium text-white/70">Rent per unit per month (KSh)</label>
          <input id="rb-rent" type="number" inputMode="numeric" min={0} placeholder="Optional" value={rent} onChange={(x) => setRent(x.target.value)} className={field} />
        </div>
        <div>
          <label htmlFor="rb-occ" className="text-sm font-medium text-white/70">Units let on average (%)</label>
          <input id="rb-occ" type="number" inputMode="numeric" min={0} max={100} value={occupancy} onChange={(x) => setOccupancy(x.target.value)} className={field} />
        </div>
      </div>

      <div className="mt-8 border-t border-white/10 pt-8" aria-live="polite">
        <p className="text-sm text-white/60">Redbay guide cost to build, land not included</p>
        <p className="mt-1 text-[clamp(1.9rem,6vw,3rem)] font-semibold leading-tight tracking-tight">{e.units > 0 && e.unitArea > 0 ? millions(e.totalLow, e.totalHigh) : "Enter your units"}</p>
        {e.units > 0 && e.unitArea > 0 && (
          <>
            <p className="mt-3 text-[15px] leading-relaxed text-white/70">
              About {e.builtArea.toLocaleString("en-KE")} m² built, or {range(e.perUnitLow, e.perUnitHigh)} per unit.
            </p>
            {hasRent && (
              <p className="mt-3 text-[15px] leading-relaxed text-white/70">
                Rent you expect: about {ksh(Math.round(e.annualRent))} a year. Build cost divided by that rent is about {years(e.paybackLow, e.paybackHigh)}. This ignores land, loan interest, management, repairs and tax, so treat it as a rough first look.
              </p>
            )}
            <p className="mt-3 text-[15px] leading-relaxed text-white/60">
              {e.builtArea.toLocaleString("en-KE")} m² × {range(e.low, e.high)} per m², the Redbay guide rate for the building (the same as our house cost calculator). The extra for stairs and corridors, the rent and the share of units let are your own inputs. This is a guide, not a quote.
            </p>
          </>
        )}
      </div>

      <label htmlFor="rb-place" className="mt-8 block text-sm font-medium text-white/70">Where is the plot? (optional)</label>
      <input id="rb-place" type="text" value={place} onChange={(x) => setPlace(x.target.value)} placeholder="For example Kitengela" className={`${field} max-w-md`} />

      <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex h-14 w-full items-center justify-center rounded-full bg-red px-8 text-base font-semibold text-white transition-colors hover:bg-red/90 sm:w-auto">
        Get a BoQ and quote on WhatsApp
      </a>
      <p className="mt-4 text-sm leading-relaxed text-white/50">
        Your real cost depends on your drawings, finishes, soil, site access and the year. A bill of quantities from your drawings gives the firm figure, with labour and materials listed separately.
      </p>
    </div>
  );
}
