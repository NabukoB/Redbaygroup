"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { MAX_BILL, PANEL_W, TARIFF, appliances, solarSize, unitsFromAppliances, unitsFromBill } from "@/lib/solar";

// A Kenya Power bill or a list of appliances in, a system size and the package that fits out, then a free quote.
export function SolarCalculator() {
  const [mode, setMode] = useState<"bill" | "appliances">("bill");
  const [bill, setBill] = useState("6000");
  const [counts, setCounts] = useState<Record<string, string>>(Object.fromEntries(appliances.map((a) => [a.id, String(a.start)])));
  const fromBill = unitsFromBill(bill);
  const daily = mode === "bill" ? fromBill.daily : unitsFromAppliances(counts);
  const s = solarSize(daily);
  const what = mode === "bill" ? `my Kenya Power bill is about KSh ${fromBill.bill.toLocaleString("en-KE")} a month` : "I listed my appliances";
  const fit = s.pkg ? `the ${s.pkg.name} package` : "a system larger than 5 kW";
  const message = `Hello Redbay Group, I used your solar calculator: ${what}, about ${s.daily} units a day. It suggests about ${s.kw} kW of panels, ${fit}. Please send a free quote. My site is in: `;

  return (
    <div className="rounded-3xl bg-charcoal-deep p-6 text-white md:p-10">
      <p className="text-sm font-medium text-white/70">How should we work out your use?</p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2" role="group" aria-label="How to work out your power use">
        {([
          ["bill", "From my Kenya Power bill", "Quickest if you are connected"],
          ["appliances", "From my appliances", "For off-grid homes and new builds"],
        ] as const).map(([id, label, use]) => (
          <button
            key={id}
            type="button"
            onClick={() => setMode(id)}
            aria-pressed={mode === id}
            className={`rounded-2xl p-4 text-left transition-colors ${mode === id ? "bg-white text-charcoal-deep" : "bg-white/10 hover:bg-white/15"}`}
          >
            <span className="block font-semibold">{label}</span>
            <span className={`mt-1 block text-sm leading-snug ${mode === id ? "text-slate" : "text-white/60"}`}>{use}</span>
          </button>
        ))}
      </div>

      {mode === "bill" ? (
        <>
          <label htmlFor="solar-bill" className="mt-8 block text-sm font-medium text-white/70">
            Your monthly Kenya Power bill (KSh)
          </label>
          <div className="mt-3 flex items-center gap-3">
            <span className="text-lg text-white/70">KSh</span>
            <input
              id="solar-bill"
              type="number"
              inputMode="numeric"
              min={1}
              max={MAX_BILL}
              value={bill}
              onChange={(ev) => setBill(ev.target.value)}
              className="h-14 w-full max-w-[220px] rounded-2xl bg-white px-5 text-2xl font-semibold text-charcoal-deep outline-none focus-visible:ring-2 focus-visible:ring-red"
            />
          </div>
          <p className="mt-2 text-sm text-white/55">
            Use an average month, or the token amount you buy in a month. We count about KSh {TARIFF} a unit, taxes included.
          </p>
          {fromBill.tooBig && <p className="mt-2 text-sm text-white/70">For bills this size, send us a few months of bills for a proper design.</p>}
        </>
      ) : (
        <fieldset className="mt-8">
          <legend className="text-sm font-medium text-white/70">How many of each do you have?</legend>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {appliances.map((a) => (
              <li key={a.id} className="flex items-center justify-between gap-3 rounded-2xl bg-white/10 px-4 py-2.5">
                <label htmlFor={`ap-${a.id}`} className="text-[15px] leading-snug">
                  {a.name}
                  <span className="block text-xs text-white/55">
                    {a.hours >= 24 ? "on all day" : a.hours < 1 ? `about ${Math.round(a.hours * 60)} min a day` : `about ${a.hours} h a day`}
                  </span>
                </label>
                <input
                  id={`ap-${a.id}`}
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={50}
                  value={counts[a.id] ?? ""}
                  onChange={(ev) => setCounts({ ...counts, [a.id]: ev.target.value })}
                  className="h-11 w-16 rounded-xl bg-white px-3 text-center text-lg font-semibold text-charcoal-deep outline-none focus-visible:ring-2 focus-visible:ring-red"
                />
              </li>
            ))}
          </ul>
        </fieldset>
      )}

      <div className="mt-8 border-t border-white/10 pt-8" aria-live="polite">
        <p className="text-sm text-white/60">Your power use</p>
        <p className="mt-1 text-lg">
          About <span className="font-semibold">{s.daily} units a day</span>
          {mode === "bill" && <span className="text-white/65"> ({fromBill.monthly.toLocaleString("en-KE")} a month)</span>}
        </p>
        <p className="mt-6 text-sm text-white/60">Solar system that covers it</p>
        {s.pkg ? (
          <p className="mt-1 text-[clamp(1.7rem,5.6vw,2.7rem)] font-semibold leading-tight tracking-tight">{s.pkg.name}</p>
        ) : s.custom ? (
          <p className="mt-1 text-[clamp(1.5rem,5vw,2.4rem)] font-semibold leading-tight tracking-tight">Larger than 5 kW: a custom design</p>
        ) : (
          <p className="mt-1 text-lg text-white/70">Enter your bill or appliances to see a size.</p>
        )}
        {s.daily > 0 && (
          <p className="mt-2 text-[15px] text-white/70">
            You need about {s.kw} kW of panels ({s.panels} panels of {PANEL_W} W).
            {s.pkg && ` The ${s.pkg.kw} kW package covers it: ${s.pkg.panels} panels, a ${s.pkg.inverter} and ${s.pkg.battery} kWh of lithium battery.`}
          </p>
        )}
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
        A guide to the size, not a design. Shade, roof direction, night-time use and how long you need backup change it. We check the site and confirm, for free.
      </p>
    </div>
  );
}
