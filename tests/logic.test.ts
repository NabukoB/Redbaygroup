// Small pieces of logic: visitor sources, the wall calculator, the quote form and helpers.
import { describe, expect, it } from "vitest";
import { buildQuote, type QuoteAnswers } from "@/lib/quote";
import { buildVisit } from "@/lib/site-visit";
import { neighbours } from "@/lib/utils";
import { detectSource, isSource } from "@/lib/visit-source";
import { MAX_METRES, PRECAST_LORRY, PRECAST_RATE, WALL_RATE_HIGH, WALL_RATE_LOW, ksh, plots, precastEstimate, wallEstimate } from "@/lib/wall";
import { sheetEstimate } from "@/lib/roofing-calc";
import { houseEstimate } from "@/lib/house-cost";

const browser = "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/130.0 Mobile Safari/537.36";
const visit = (o: Partial<Parameters<typeof detectSource>[0]>) =>
  detectSource({ search: "", userAgent: browser, referrer: "", host: "redbaygroup.co.ke", ...o });

describe("where a visit came from", () => {
  it.each([
    ["Facebook link click", { search: "?fbclid=abc" }, "facebook"],
    ["Facebook app's own browser", { userAgent: browser + " [FBAN/EMA;FBAV/400.0;]" }, "facebook"],
    ["Facebook mobile site", { referrer: "https://m.facebook.com/" }, "facebook"],
    ["Facebook link shim", { referrer: "https://l.facebook.com/l.php?u=x" }, "facebook"],
    ["Instagram app", { userAgent: browser + " Instagram 300.0" }, "instagram"],
    ["Google search", { referrer: "https://www.google.com/" }, "google"],
    ["Google Kenya", { referrer: "https://www.google.co.ke/" }, "google"],
    ["Google Ads click", { search: "?gclid=1" }, "google"],
    ["Bing", { referrer: "https://www.bing.com/search?q=x" }, "other-search"],
    ["tagged WhatsApp link", { search: "?src=wa" }, "whatsapp"],
    ["tag is not case sensitive", { search: "?src=WA" }, "whatsapp"],
    ["utm_source tag", { search: "?utm_source=facebook" }, "facebook"],
    ["tag wins over referrer", { search: "?src=wa", referrer: "https://www.google.com/" }, "whatsapp"],
    ["TikTok", { referrer: "https://www.tiktok.com/" }, "tiktok"],
    ["X short links", { referrer: "https://t.co/abc" }, "x"],
    ["LinkedIn", { referrer: "https://www.linkedin.com/" }, "linkedin"],
    ["another website", { referrer: "https://example.org/page" }, "other-site"],
    ["typed in or WhatsApp chat (no referrer)", {}, "direct"],
    ["moving between our own pages", { referrer: "https://redbaygroup.co.ke/projects/" }, "direct"],
    ["our own site with www", { referrer: "https://www.redbaygroup.co.ke/" }, "direct"],
    ["a broken referrer", { referrer: "not a url" }, "direct"],
    ["unknown tag is ignored", { search: "?src=nonsense", referrer: "https://www.google.com/" }, "google"],
  ] as const)("%s", (_name, input, expected) => {
    expect(visit(input)).toBe(expected);
  });

  it("does not mistake look-alike sites for Facebook or Google", () => {
    expect(visit({ referrer: "https://notfacebook.com/" })).toBe("other-site");
    expect(visit({ referrer: "https://google.example.com/" })).toBe("other-site");
  });

  it("prices a precast wall at KSh 8,600 a metre, with transport counted in lorries", () => {
    expect([PRECAST_RATE, PRECAST_LORRY]).toEqual([8600, 16500]);
    expect(precastEstimate("88")).toMatchObject({ metres: 88, price: 756_800, lorries: 2, transport: 33_000 });
    expect(precastEstimate("45")).toMatchObject({ lorries: 1 });
    expect(precastEstimate("")).toMatchObject({ price: 0, lorries: 0, transport: 0 });
  });

  it("only trusts stored values that are real sources", () => {
    expect(isSource("facebook")).toBe(true);
    expect(isSource("hacker")).toBe(false);
    expect(isSource(null)).toBe(false);
  });
});

describe("perimeter wall calculator", () => {
  it("charges the published rate per metre", () => {
    expect([WALL_RATE_LOW, WALL_RATE_HIGH]).toEqual([12500, 14500]);
    expect(wallEstimate("250")).toMatchObject({ low: 3_125_000, high: 3_625_000 });
    expect(wallEstimate("100")).toMatchObject({ low: 1_250_000, high: 1_450_000 });
  });

  it("handles blanks, nonsense and negatives as zero", () => {
    for (const typed of ["", "abc", "-50"]) expect(wallEstimate(typed)).toMatchObject({ metres: 0, low: 0, high: 0 });
  });

  it("accepts decimals", () => {
    expect(wallEstimate("12.5")).toMatchObject({ low: 156_250, high: 181_250 });
  });

  it("caps very long walls and says so", () => {
    expect(wallEstimate("20000")).toEqual({ metres: MAX_METRES, low: MAX_METRES * WALL_RATE_LOW, high: MAX_METRES * WALL_RATE_HIGH, tooLong: true });
    expect(wallEstimate("10000").tooLong).toBe(false);
  });

  it("plot sizes match their real perimeters (within 1 m)", () => {
    const ft = 0.3048;
    const real = [2 * (50 + 100) * ft, 4 * 100 * ft, 2 * (100 + 200) * ft, 4 * Math.sqrt(43560) * ft];
    plots.forEach((p, i) => expect(Math.abs(p.m - real[i]!)).toBeLessThanOrEqual(1));
  });

  it("formats shillings with commas", () => {
    expect(ksh(3_500_000)).toBe("KSh 3,500,000");
  });
});

describe("quote form message", () => {
  const base: QuoteAnswers = { type: "", location: "", drawings: "", budget: "", start: "", details: "", name: "" };

  it("needs the project type and the site location", () => {
    expect(buildQuote(base).ok).toBe(false);
    expect(buildQuote({ ...base, type: "New home" }).ok).toBe(false);
    expect(buildQuote({ ...base, location: "Kitengela" }).ok).toBe(false);
    expect(buildQuote({ ...base, type: "New home", location: "   " }).ok).toBe(false);
  });

  it("fills gaps with 'Not said' and leaves out empty extras", () => {
    const r = buildQuote({ ...base, type: "Perimeter wall", location: "Kikuyu" });
    expect(r).toEqual({
      ok: true,
      message: "Hello Redbay Group, I would like a quote.\n\nProject: Perimeter wall\nSite location: Kikuyu\nDrawings: Not said\nBudget: Not said\nStart: Not said",
    });
  });

  it("includes details and name when given, trimmed", () => {
    const r = buildQuote({ ...base, type: "New home", location: " Nanyuki ", details: " 4 bedrooms ", name: " Jane " });
    expect(r.ok && r.message).toContain("Site location: Nanyuki\n");
    expect(r.ok && r.message.endsWith("Details: 4 bedrooms\nName: Jane")).toBe(true);
  });
});

describe("'more' links helper", () => {
  const list = ["a", "b", "c", "d"];
  it("takes the next items, wrapping round", () => {
    expect(neighbours(list, 2, 3)).toEqual(["d", "a", "b"]);
  });
  it("never includes the current item, even when the list is short", () => {
    expect(neighbours(["a", "b"], 0, 3)).toEqual(["b"]);
    expect(neighbours(["a"], 0, 3)).toEqual([]);
  });
});

describe("roofing sheets calculator", () => {
  it("rounds up the sheets across and doubles them for two slopes", () => {
    expect(sheetEstimate("10", "4", "corrugated", 2)).toMatchObject({ perSide: 14, sheets: 28, area: 80 });
    expect(sheetEstimate("10", "4", "box", 1)).toMatchObject({ perSide: 10, sheets: 10 });
  });
  it("treats blanks and nonsense as nothing", () => {
    expect(sheetEstimate("", "4", "box", 2).sheets).toBe(0);
    expect(sheetEstimate("abc", "-3", "box", 2)).toMatchObject({ sheets: 0, spare: 0 });
  });
  it("caps huge roofs and says so", () => {
    expect(sheetEstimate("500", "4", "box", 1)).toMatchObject({ width: 200, tooBig: true });
  });
});

describe("house cost calculator", () => {
  it("multiplies area by the published rate", () => {
    expect(houseEstimate("120", "standard")).toMatchObject({ totalLow: 5_400_000, totalHigh: 6_000_000 });
    expect(houseEstimate("120", "luxury")).toMatchObject({ totalLow: 7_200_000, totalHigh: 11_400_000 });
    expect(houseEstimate("100", "basic")).toMatchObject({ totalLow: 4_200_000, totalHigh: 4_200_000 });
  });
  it("handles blanks and caps large areas", () => {
    expect(houseEstimate("", "standard").totalLow).toBe(0);
    expect(houseEstimate("9000", "luxury")).toMatchObject({ area: 2000, tooBig: true });
  });
});

import { hybridVerdict } from "@/lib/hybrid-check";

describe("hybrid check", () => {
  const base = { wind: "windy", surroundings: "open", mount: "mast", grid: "none", night: true } as const;
  it("sends sheltered or surrounded sites to solar", () => {
    expect(hybridVerdict({ ...base, wind: "sheltered" }).verdict).toBe("solar-only");
    expect(hybridVerdict({ ...base, surroundings: "surrounded" }).verdict).toBe("solar-only");
  });
  it("asks for wind readings when the wind is unknown", () => {
    expect(hybridVerdict({ ...base, wind: "unknown" }).verdict).toBe("measure-first");
  });
  it("recommends an assessment for an open, windy site, and warns about roofs", () => {
    expect(hybridVerdict(base).verdict).toBe("worth-assessing");
    expect(hybridVerdict({ ...base, mount: "roof" }).notes.join(" ")).toMatch(/roof/);
  });
});

import { blockEstimate, concreteEstimate } from "@/lib/materials-calc";

describe("materials calculator", () => {
  it("counts blocks from wall area less openings, with 5% spare", () => {
    expect(blockEstimate("40", "3", "6")).toEqual({ area: 114, net: 1425, blocks: 1497 });
    expect(blockEstimate("0", "3", "0").blocks).toBe(0);
    expect(blockEstimate("2", "2", "100").blocks).toBe(0);
  });
  it("works out cement, sand and ballast for a mix", () => {
    expect(concreteEstimate("5", "1:2:4")).toEqual({ volume: 5, bags: 34, sand: 2.31, ballast: 4.62 });
    expect(concreteEstimate("0", "1:2:4").bags).toBe(0);
  });
});

import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

describe("one source for the wall rate", () => {
  it("never types the rate into pages or guides", () => {
    const hits: string[] = [];
    const walk = (dir: string) => {
      for (const f of readdirSync(dir)) {
        const p = join(dir, f);
        if (statSync(p).isDirectory()) walk(p);
        else if (/\.(ts|tsx)$/.test(f) && !p.endsWith("lib/wall.ts") && readFileSync(p, "utf8").includes("14,500")) hits.push(p);
      }
    };
    for (const d of ["app", "lib", "components"]) walk(d);
    expect(hits).toEqual([]);
  });
});

describe("site visit form message", () => {
  it("needs a reason and a place", () => {
    expect(buildVisit({ purpose: "", location: "Kikuyu", date: "", time: "", notes: "", name: "" }).ok).toBe(false);
    expect(buildVisit({ purpose: "Site visit for a quote", location: " ", date: "", time: "", notes: "", name: "" }).ok).toBe(false);
  });
  it("writes the answers out for WhatsApp and for the enquiry", () => {
    const r = buildVisit({ purpose: "Building inspection or defects check", location: "Kitengela", date: "2026-12-05", time: "Morning", notes: "Cracks in the gable wall", name: "Wanjiru" });
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.message).toContain("Reason: Building inspection or defects check");
      expect(r.message).toContain("Site location: Kitengela");
      expect(r.message).toContain("Name: Wanjiru");
      expect(r.details).toBe("Preferred date: 2026-12-05\nPreferred time: Morning\nNotes: Cracks in the gable wall");
    }
  });
});

import { waterproofingEstimate } from "@/lib/waterproofing-calc";
describe("waterproofing calculator", () => {
  it("counts APP rolls, primer drums and gas for 40 m²", () => {
    const e = waterproofingEstimate("40", "app35");
    expect(e.lines.map((l) => [l.qty, l.total])).toEqual([[5, 30_000], [1, 4_400], [1, 3_150]]);
    expect([e.materials, e.labour, e.total]).toEqual([37_550, 12_000, 49_550]);
  });
  it("prices 5 mm membrane at the 5 mm roll price", () => {
    expect(waterproofingEstimate("85", "app5").lines[0]).toMatchObject({ qty: 10, total: 69_000 });
    expect(waterproofingEstimate("90", "app5").lines[2]).toMatchObject({ qty: 2, total: 6_300 });
  });
  it("counts cementitious kits and charges KSh 200 per m² to install", () => {
    const e = waterproofingEstimate("12", "cementitious");
    expect(e.lines).toHaveLength(1);
    expect(e.lines[0]).toMatchObject({ qty: 2, total: 12_500 });
    expect(e.labour).toBe(2_400);
  });
  it("treats blanks and nonsense as nothing", () => {
    for (const t of ["", "abc", "-5"]) expect(waterproofingEstimate(t, "app35")).toMatchObject({ area: 0, total: 0, lines: [] });
  });
});

import { packages, solarSize, unitsFromAppliances, unitsFromBill } from "@/lib/solar";
describe("solar calculator", () => {
  it("turns a KSh 6,000 bill into about 7 units a day and the 3 kW package", () => {
    const u = unitsFromBill("6000");
    expect(u.monthly).toBe(207);
    const s = solarSize(u.daily);
    expect(s.daily).toBe(6.9);
    expect(s.kw).toBe(1.5);
    expect(s.panels).toBe(3);
    expect(s.pkg?.kw).toBe(3);
  });
  it("picks 1 kW for a small bill and a custom design for a big one", () => {
    expect(solarSize(unitsFromBill("2000").daily).pkg?.kw).toBe(1);
    expect(solarSize(unitsFromBill("15000").daily).pkg?.kw).toBe(5);
    const big = solarSize(unitsFromBill("40000").daily);
    expect(big.pkg).toBeUndefined();
    expect(big.custom).toBe(true);
  });
  it("adds up appliances and ignores blanks", () => {
    // 6 bulbs (0.3) + TV (0.5) + fridge (about 1) = 1.8 units
    expect(unitsFromAppliances({ bulb: "6", tv: "1", fridge: "1", pump: "", iron: "x" })).toBeCloseTo(1.808, 3);
    expect(solarSize(0)).toMatchObject({ panels: 0, pkg: undefined, custom: false });
  });
  it("each package can supply what it promises on an average day", () => {
    for (const p of packages) expect(p.panels * 0.55 * 4.5).toBeGreaterThanOrEqual(p.upTo);
  });
});

import { cementFor, roofFor } from "@/lib/house-quantities";
describe("house quantities", () => {
  it("counts iron sheets for a 3 bedroom bungalow", () => {
    expect(roofFor(120)).toEqual({ roof: 156, sheets3m: 76, boxMetres: 162 });
    expect(roofFor(180, 2).sheets3m).toBeLessThan(roofFor(180).sheets3m);
  });
  it("comes to about 3 bags of cement per m² for the whole house", () => {
    expect(cementFor(120)).toMatchObject({ bags: 370, blocks: 2700 });
    expect(cementFor(180, 2).bags).toBe(540);
    for (const a of [50, 80, 120]) expect(cementFor(a).perM2).toBeCloseTo(3.09, 1);
  });
});

import { isComputer, messageOf, toWhatsAppWeb } from "@/lib/whatsapp-web";
describe("WhatsApp on computers", () => {
  it("sends computers to WhatsApp Web with the same number and message", () => {
    expect(toWhatsAppWeb("https://wa.me/254725546059?text=Hello%20Redbay%2C%20a%20quote")).toBe("https://web.whatsapp.com/send?phone=254725546059&text=Hello+Redbay%2C+a+quote");
    expect(toWhatsAppWeb("https://wa.me/254725546059")).toBe("https://web.whatsapp.com/send?phone=254725546059");
    expect(toWhatsAppWeb("tel:+254725546059")).toBe("tel:+254725546059");
  });
  it("reads the message out of a WhatsApp link for the computer box", () => {
    expect(messageOf("https://wa.me/254725546059?text=Hello%20Redbay%2C%20a%20quote")).toBe("Hello Redbay, a quote");
    expect(messageOf("https://wa.me/254725546059")).toBe("");
    expect(messageOf("tel:+254725546059")).toBe("");
  });
  it("only treats a computer as a computer", () => {
    expect(isComputer("Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/130.0", false)).toBe(true);
    expect(isComputer("Mozilla/5.0 (Linux; Android 14; Pixel 7) Mobile Safari", true)).toBe(false);
    expect(isComputer("Mozilla/5.0 (iPad; CPU OS 17_0)", true)).toBe(false);
  });
});
