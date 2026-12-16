"use client";

import { useRef, useState, type FormEvent } from "react";
import { send } from "@/components/tracker";
import { site } from "@/lib/site";
import { openWhatsApp } from "@/lib/whatsapp-web";

// Project form for developers. Two ways to send: open WhatsApp with the answers written out,
// or post them to inquiry.php, which emails the office and keeps a private copy.
// The page the form was sent from is recorded, so the office knows where the lead came from.
// Two versions of the same form: for developers, and for people building their own home
const variants = {
  developer: {
    types: ["Rental block or apartments", "Hostel or student housing", "School or institution", "Gated plots or site works", "Commercial building", "Something else"],
    budgets: ["Not sure yet", "Under KSh 10 million", "KSh 10–25 million", "KSh 25–50 million", "Over KSh 50 million"],
    typeLabel: "What are you developing? *",
    unitsLabel: "Number of units, rooms or floor area",
    unitsPlaceholder: "e.g. 12 units of 45 m²",
    detailsPlaceholder: "Services you want on site, finishes, funding stage, deadlines…",
    hello: "I am a developer and would like a BoQ and a quote.",
    prefix: "Developer",
    thanks: "Thank you. We have your project.",
  },
  home: {
    types: ["Bungalow", "Maisonette", "Extension or an extra floor", "Finishing a house already started", "Something else"],
    budgets: ["Not sure yet", "Under KSh 3 million", "KSh 3–6 million", "KSh 6–10 million", "KSh 10–20 million", "Over KSh 20 million"],
    typeLabel: "What are you building? *",
    unitsLabel: "Bedrooms and floor area",
    unitsPlaceholder: "e.g. 3 bedrooms, about 120 m²",
    detailsPlaceholder: "Finishes you like, a design you saw on our site, anything about the plot…",
    hello: "I am planning a house and would like a BoQ and a quote.",
    prefix: "Home",
    thanks: "Thank you. We have your details.",
  },
  loan: {
    types: ["Bungalow", "Maisonette", "Rental units", "Extension or an extra floor", "Something else"],
    budgets: ["Not sure yet", "Under KSh 5 million", "KSh 5–10 million", "KSh 10–20 million", "Over KSh 20 million"],
    typeLabel: "What are you building? *",
    unitsLabel: "Bedrooms, units or floor area",
    unitsPlaceholder: "e.g. 4 bedrooms, about 180 m²",
    detailsPlaceholder: "Your bank, where the loan is (applying, approved), and anything about the plot…",
    hello: "I am building with a construction loan and need a contractor.",
    prefix: "Loan",
    thanks: "Thank you. We have your details.",
  },
  roof: {
    types: ["New roof", "Re-roofing (replace an old roof)", "Roof repair", "Sheets only, no fixing"],
    budgets: ["Not sure yet", "Under KSh 300,000", "KSh 300,000–700,000", "KSh 700,000–1.5 million", "Over KSh 1.5 million"],
    typeLabel: "What do you need? *",
    unitsLabel: "House or roof size",
    unitsPlaceholder: "e.g. 3 bedroom bungalow, or about 150 m² of roof",
    detailsPlaceholder: "Sheet profile and gauge you like, timber or steel trusses, gutters, ceiling…",
    hello: "I would like a quote for roofing materials and labour. I will send my roof plan in this chat.",
    prefix: "Roof",
    thanks: "Thank you. Now send the roof plan or photos on WhatsApp so we can price it.",
    drawingsLabel: "Do you have a roof plan?",
    drawingsOpts: ["Yes, a roof plan or house drawings", "Only photos of the house", "No plan yet"],
  },
} as const;
const starts = ["As soon as possible", "Within 3 months", "In 3–6 months", "Later than 6 months", "Just planning"];
const drawingsOpts = ["Yes, approved drawings", "Yes, but not yet approved", "No drawings yet"];

const field = "mt-2 h-12 w-full rounded-xl border border-line bg-white px-4 text-[15px] text-charcoal-deep outline-none focus-visible:ring-2 focus-visible:ring-red";
const label = "block text-sm font-medium text-charcoal-deep";

export function DeveloperForm({ defaultType = "", source = "Developers page", variant = "developer" }: { defaultType?: string; source?: string; variant?: keyof typeof variants }) {
  const v = variants[variant];
  const dLabel = "drawingsLabel" in v ? v.drawingsLabel : "Do you have drawings?";
  const dOpts: readonly string[] = "drawingsOpts" in v ? v.drawingsOpts : drawingsOpts;
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const mode = useRef<"whatsapp" | "enquiry">("whatsapp");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    if (!get("type") || !get("location")) {
      setError("Please choose the project type and add the site location.");
      return;
    }
    const units = get("units");
    const details = [units && `${variant === "developer" ? "Units or size" : "Bedrooms and size"}: ${units}`, get("details")].filter(Boolean).join(". ");
    setError("");

    if (mode.current === "whatsapp") {
      const lines = [
        `[${source}] Hello Redbay Group, ${v.hello}`,
        `Project: ${get("type")}`,
        units && `${variant === "developer" ? "Units or size" : "Bedrooms and size"}: ${units}`,
        `Site: ${get("location")}`,
        get("drawings") && `${variant === "roof" ? "Roof plan" : "Drawings"}: ${get("drawings")}`,
        get("budget") && `Budget: ${get("budget")}`,
        get("start") && `Start: ${get("start")}`,
        get("details") && `Details: ${get("details")}`,
        get("name") && `Name: ${get("name")}`,
      ].filter(Boolean);
      if (location.hostname === "redbaygroup.co.ke") send("whatsapp", location.pathname);
      openWhatsApp(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`);
      return;
    }

    const phone = get("phone");
    const email = get("email");
    if (!/^[+0-9 ()-]{7,30}$/.test(phone) && !/^\S+@\S+\.\S+$/.test(email)) {
      setError("Please add a phone number or email so we can reply.");
      return;
    }
    setBusy(true);
    try {
      f.set("details", details);
      f.set("type", `${v.prefix}: ${get("type")}`);
      f.set("page", location.pathname);
      const r = await fetch("/inquiry.php", { method: "POST", body: f });
      const j = (await r.json()) as { ok?: boolean };
      if (!j.ok) throw new Error("failed");
      setSent(true);
      if (location.hostname === "redbaygroup.co.ke") send("form", location.pathname);
    } catch {
      setError("We could not send that. Please use the WhatsApp button, or call us.");
    } finally {
      setBusy(false);
    }
  };

  if (sent) {
    return (
      <div role="status" className="rounded-3xl bg-mist p-8 md:p-10">
        <h3 className="heading text-[28px]">{v.thanks}</h3>
        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-slate">We will reply on the phone number or email you gave us, usually within a working day.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl bg-mist p-6 md:p-10" noValidate>
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="d-type" className={label}>{v.typeLabel}</label>
          <select id="d-type" name="type" required defaultValue={defaultType} className={field}>
            <option value="" disabled>Choose one</option>
            {v.types.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="d-units" className={label}>{v.unitsLabel}</label>
          <input id="d-units" name="units" placeholder={v.unitsPlaceholder} className={field} />
        </div>
        <div>
          <label htmlFor="d-location" className={label}>Where is the plot? *</label>
          <input id="d-location" name="location" required placeholder="Town or area, e.g. Kitengela" className={field} />
        </div>
        <div>
          <label htmlFor="d-drawings" className={label}>{dLabel}</label>
          <select id="d-drawings" name="drawings" defaultValue="" className={field}>
            <option value="">Choose one</option>
            {dOpts.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="d-budget" className={label}>Rough budget</label>
          <select id="d-budget" name="budget" defaultValue="" className={field}>
            <option value="">Choose one</option>
            {v.budgets.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="d-start" className={label}>When do you want to start?</label>
          <select id="d-start" name="start" defaultValue="" className={field}>
            <option value="">Choose one</option>
            {starts.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="d-name" className={label}>Your name</label>
          <input id="d-name" name="name" autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor="d-phone" className={label}>Phone (for the enquiry option)</label>
          <input id="d-phone" name="phone" type="tel" autoComplete="tel" placeholder="e.g. 0712 345 678" className={field} />
        </div>
        <div>
          <label htmlFor="d-email" className={label}>Email (optional)</label>
          <input id="d-email" name="email" type="email" autoComplete="email" className={field} />
        </div>
        <div className="hidden" aria-hidden="true">
          <label htmlFor="d-website">Leave this empty</label>
          <input id="d-website" name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <div className="md:col-span-2">
          <label htmlFor="d-details" className={label}>Anything else we should know?</label>
          <textarea id="d-details" name="details" rows={3} placeholder={v.detailsPlaceholder} className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-[15px] text-charcoal-deep outline-none focus-visible:ring-2 focus-visible:ring-red" />
        </div>
      </div>
      {error && <p role="alert" className="mt-5 text-[15px] font-medium text-red">{error}</p>}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button type="submit" onClick={() => (mode.current = "whatsapp")} className="inline-flex h-14 w-full items-center justify-center rounded-full bg-wa px-8 text-base font-semibold text-white transition-colors hover:bg-[#166534] sm:w-auto">Send on WhatsApp</button>
        <button type="submit" disabled={busy} onClick={() => (mode.current = "enquiry")} className="inline-flex h-14 w-full items-center justify-center rounded-full border border-charcoal-deep px-8 text-base font-semibold text-charcoal-deep transition-colors hover:bg-white disabled:opacity-60 sm:w-auto">{busy ? "Sending…" : "Send as an enquiry"}</button>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-slate">WhatsApp opens with your answers filled in, so you can {variant === "roof" ? "send the roof plan or photos" : "add drawings"}. Or send an enquiry here and we reply by phone or email. Enquiries are saved only so we can reply, and never sold.</p>
    </form>
  );
}
