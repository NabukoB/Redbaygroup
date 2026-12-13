// The cookie-free visit counter (public/hit.php) and the private stats page, run on real PHP.
import { execFileSync, spawn, type ChildProcess } from "node:child_process";
import { copyFileSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { ownVisitsIgnored } from "@/lib/own-visits";

const PORT = 3191;
const url = `http://127.0.0.1:${PORT}`;
const phone = "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/130.0 Mobile Safari/537.36";
const stats = "stats-f24e70f7609f2a78f327.php";
let dir = "";
let php: ChildProcess;

const hit = (fields: Record<string, string>, ua = phone, xff = "") =>
  fetch(`${url}/hit.php`, { method: "POST", headers: { "user-agent": ua, ...(xff ? { "x-forwarded-for": xff } : {}) }, body: new URLSearchParams(fields) });
const read = (file: string) => {
  const p = join(dir, "_stats", file);
  return existsSync(p) ? JSON.parse(readFileSync(p, "utf8")) : null;
};
// Sign in to the stats page and fetch it with the cookie
const signIn = async (password = "test-pass") => {
  const res = await fetch(`${url}/${stats}`, { method: "POST", body: new URLSearchParams({ pw: password }), redirect: "manual" });
  return (res.headers.get("set-cookie") ?? "").split(";")[0] ?? "";
};
const statsPage = async (query = "") => {
  const cookie: string = (await signIn()) ?? "";
  return fetch(`${url}/${stats}${query}`, { headers: { cookie } });
};
// Pretend a few seconds passed since the last page view, as for a real person reading before tapping
const later = () => {
  const p = join(dir, "_stats", ".hitlimits");
  const lim = JSON.parse(readFileSync(p, "utf8"));
  for (const k of Object.keys(lim.c)) lim.c[k][2] -= 10;
  writeFileSync(p, JSON.stringify(lim));
};
const today = () => Object.values(read("counts.json") ?? {})[0] as Record<string, Record<string, number>>;
const todaySources = () => Object.values(read("sources.json") ?? {})[0] as Record<string, { visit?: number; whatsapp?: number; pages?: Record<string, number> }>;

let passHash = "";
beforeAll(async () => {
  dir = mkdtempSync(join(tmpdir(), "counter-"));
  copyFileSync(join(process.cwd(), "public", "hit.php"), join(dir, "hit.php"));
  copyFileSync(join(process.cwd(), "public", "inquiry.php"), join(dir, "inquiry.php"));
  // The real password hash stays out of the tests: swap in a hash of a test password
  const testHash = execFileSync("php", ["-r", 'echo password_hash("test-pass", PASSWORD_BCRYPT);']).toString();
  passHash = testHash;
  copyFileSync(join(process.cwd(), "public", stats), join(dir, stats));
  php = spawn("php", ["-S", `127.0.0.1:${PORT}`, "-t", dir], { stdio: "ignore" });
  for (let i = 0; i < 50; i++) {
    try {
      await fetch(url + "/hit.php");
      return;
    } catch {
      await new Promise((r) => setTimeout(r, 100));
    }
  }
  throw new Error("PHP did not start");
});
afterAll(() => {
  php?.kill();
  rmSync(dir, { recursive: true, force: true });
});
// Fresh data for every test. The page reads its hash from _stats/.passhash on the server, so the test writes its own there.
beforeEach(() => {
  rmSync(join(dir, "_stats"), { recursive: true, force: true });
  mkdirSync(join(dir, "_stats"), { recursive: true });
  writeFileSync(join(dir, "_stats", ".passhash"), passHash);
});

describe("counter rejects bad requests", () => {
  it("only accepts POST", async () => {
    expect((await fetch(`${url}/hit.php`)).status).toBe(405);
  });
  it.each([
    ["unknown event", { e: "hack", p: "/" }],
    ["path without leading slash", { e: "view", p: "projects/" }],
    ["path with odd characters", { e: "view", p: "/<script>/" }],
    ["very long path", { e: "view", p: "/" + "a".repeat(200) }],
  ])("%s", async (_n, body) => {
    expect((await hit(body)).status).toBe(400);
    expect(read("counts.json")).toBeNull();
  });
  it("ignores bots without recording anything", async () => {
    expect((await hit({ e: "view", p: "/" }, "Googlebot/2.1")).status).toBe(204);
    expect(read("counts.json")).toBeNull();
  });
});

describe("counter records visits", () => {
  it("counts views and taps per page", async () => {
    await hit({ e: "view", p: "/" });
    await hit({ e: "view", p: "/" });
    later();
    await hit({ e: "whatsapp", p: "/" });
    await hit({ e: "call", p: "/contact/" });
    expect(today()).toEqual({ "/": { view: 2, whatsapp: 1 }, "/contact/": { call: 1 } });
  });

  it("records the source once per visit, plus the taps it led to", async () => {
    await hit({ e: "view", p: "/projects/tala-bungalow-shell/", s: "facebook", l: "1" }); // arrives
    await hit({ e: "view", p: "/projects/", s: "facebook" }); // second page, same visit
    later();
    await hit({ e: "whatsapp", p: "/projects/", s: "facebook" });
    expect(todaySources()).toEqual({ facebook: { visit: 1, whatsapp: 1, pages: { "/projects/tala-bungalow-shell/": 1 } } });
  });

  it("ignores made-up sources but still counts the page", async () => {
    await hit({ e: "view", p: "/", s: "evil", l: "1" });
    expect(read("sources.json")).toBeNull();
    expect(today()).toEqual({ "/": { view: 1 } });
  });
});

describe("counter ignores robots that inflate the numbers", () => {
  it("does not count a tap with no page view before it", async () => {
    await hit({ e: "whatsapp", p: "/" });
    expect(read("counts.json")).toBeNull();
  });

  it("does not count a tap made less than 2 seconds after the page opened", async () => {
    await hit({ e: "view", p: "/" });
    await hit({ e: "whatsapp", p: "/" });
    expect(today()).toEqual({ "/": { view: 1 } });
  });

  it("counts at most 2 taps a day from one connection", async () => {
    await hit({ e: "view", p: "/" });
    later();
    for (let i = 0; i < 10; i++) await hit({ e: "whatsapp", p: "/" });
    expect(today()["/"]).toEqual({ view: 1, whatsapp: 2 });
  });

  it("tells visitors apart behind the CDN by the address it passes on", async () => {
    for (const ip of ["41.90.1.1", "41.90.1.2", "41.90.1.3"]) await hit({ e: "view", p: "/" }, phone, `10.0.0.9, ${ip}`);
    later();
    for (const ip of ["41.90.1.1", "41.90.1.2", "41.90.1.3"]) await hit({ e: "whatsapp", p: "/" }, phone, `10.0.0.9, ${ip}`);
    expect(today()["/"]).toEqual({ view: 3, whatsapp: 3 });
    expect(Object.keys(JSON.parse(readFileSync(join(dir, "_stats", ".hitlimits"), "utf8")).c)).toHaveLength(3);
  });

  it("counts at most 100 page views a day from one connection", async () => {
    for (let i = 0; i < 105; i++) await hit({ e: "view", p: "/" });
    expect(today()["/"]).toEqual({ view: 100 });
  });

  it("keeps only a scrambled code of the connection, never the IP address", async () => {
    await hit({ e: "view", p: "/" });
    const raw = readFileSync(join(dir, "_stats", ".hitlimits"), "utf8");
    expect(raw).not.toContain("127.0.0.1");
    expect(Object.keys(JSON.parse(raw).c)[0]).toMatch(/^[0-9a-f]{16}$/);
  });
});

describe("private stats page", () => {
  it("shows totals and sources without PHP errors", async () => {
    await hit({ e: "view", p: "/about/", s: "google", l: "1" });
    later();
    await hit({ e: "whatsapp", p: "/about/", s: "google" });
    const html = await (await statsPage()).text();
    expect(html).not.toMatch(/Warning|Notice|Fatal|Deprecated/);
    expect(html).toContain("Where visitors came from");
    expect(html).toContain("<b>Google</b>");
    expect(html).toContain("Landed on: /about/ (1)");
  });

  it("works with no data yet", async () => {
    const html = await (await statsPage("?days=7")).text();
    expect(html).not.toMatch(/Warning|Notice|Fatal|Deprecated/);
    expect(html).toContain("No source data yet");
  });

  it("is hidden from search engines", async () => {
    const res = await fetch(`${url}/${stats}`);
    expect(res.headers.get("x-robots-tag")).toContain("noindex");
  });

  it("shows nothing without the password", async () => {
    await hit({ e: "view", p: "/about/", s: "google", l: "1" });
    const res = await fetch(`${url}/${stats}`);
    expect(res.status).toBe(401);
    const html = await res.text();
    expect(html).toContain("Sign in");
    expect(html).not.toContain("/about/");
    expect(html).not.toContain("Page views");
  });

  it("rejects a wrong password and a forged cookie", async () => {
    expect(await signIn("wrong")).toBe("");
    const res = await fetch(`${url}/${stats}`, { headers: { cookie: "rb_stats=9999999999.abc" } });
    expect(res.status).toBe(401);
  });

  it("locks out after five wrong tries, even for the right password", async () => {
    for (let i = 0; i < 5; i++) await signIn("wrong");
    expect(await signIn("test-pass")).toBe("");
  }, 30000);

  it("keeps only a scrambled code of the connection, never the IP address", async () => {
    await signIn("wrong");
    const raw = readFileSync(join(dir, "_stats", ".fails"), "utf8");
    expect(raw).not.toContain("127.0.0.1");
    expect(JSON.parse(raw)[0][1]).toMatch(/^[0-9a-f]{16}$/);
  });

  it("a stranger's wrong tries do not lock the owner out", async () => {
    const now = Math.floor(Date.now() / 1000);
    writeFileSync(join(dir, "_stats", ".fails"), JSON.stringify(Array.from({ length: 10 }, () => [now, "someoneelse00000"])));
    expect(await signIn("test-pass")).not.toBe("");
  });

  it("blocks everyone after 30 wrong tries from anywhere", async () => {
    const now = Math.floor(Date.now() / 1000);
    writeFileSync(join(dir, "_stats", ".fails"), JSON.stringify(Array.from({ length: 30 }, (_, i) => [now, `someone${String(i).padStart(9, "0")}`])));
    expect(await signIn("test-pass")).toBe("");
  });
});

describe("visitor paths", () => {
  it("records each visitor's pages in order, with taps, under a daily code", async () => {
    await hit({ e: "view", p: "/designs/", s: "google", l: "1" });
    await hit({ e: "view", p: "/designs/round-house/", s: "google" });
    await hit({ e: "view", p: "/about/", s: "google" });
    later();
    await hit({ e: "whatsapp", p: "/about/", s: "google" });
    await hit({ e: "view", p: "/", s: "direct", l: "1" }, "Mozilla/5.0 (Windows NT 10.0) Chrome/130.0"); // someone else
    const day = Object.values(read("paths.json") ?? {})[0] as Record<string, { s?: string; d: string; v: [string, string, string][] }>;
    const all = Object.entries(day);
    expect(all).toHaveLength(2);
    const [code, me] = all.find(([, v]) => v.v.length === 4)!;
    expect(code).toMatch(/^[0-9a-f]{8}$/);
    expect(me.s).toBe("google");
    expect(me.d).toBe("mobile");
    expect(me.v.map((x) => [x[1], x[2]])).toEqual([["/designs/", "view"], ["/designs/round-house/", "view"], ["/about/", "view"], ["/about/", "whatsapp"]]);
    expect(me.v[0]?.[0]).toMatch(/^\d\d:\d\d$/);
    expect(readFileSync(join(dir, "_stats", "paths.json"), "utf8")).not.toContain("127.0.0.1");
  });
  it("leaves out taps the robot limits refuse", async () => {
    await hit({ e: "view", p: "/", s: "direct", l: "1" });
    await hit({ e: "whatsapp", p: "/" }); // too fast: refused
    const day = Object.values(read("paths.json") ?? {})[0] as Record<string, { v: [string, string, string][] }>;
    expect(Object.values(day)[0]?.v.map((x) => x[2])).toEqual(["view"]);
  });
  it("shows visitors with 3 or more pages or a tap on the stats page", async () => {
    await hit({ e: "view", p: "/designs/", s: "facebook", l: "1" });
    await hit({ e: "view", p: "/designs/hillside-villa/", s: "facebook" });
    await hit({ e: "view", p: "/contact/", s: "facebook" });
    await hit({ e: "view", p: "/", s: "direct", l: "1" }, "Mozilla/5.0 (Windows NT 10.0) Chrome/130.0"); // one page only: hidden
    const html = await (await statsPage()).text();
    expect(html).not.toMatch(/Warning|Notice|Fatal|Deprecated/);
    expect(html).toContain("Visitor paths");
    expect(html).toContain("/designs/ → /designs/hillside-villa/ → /contact/");
    expect(html).toContain("the 1 visitors who opened 3 or more pages or tapped, out of 2");
  });
});

describe("counter records where visitors are and their device", () => {
  it("records the time zone and device once per arrival", async () => {
    await hit({ e: "view", p: "/", s: "direct", l: "1", z: "Europe/London" });
    await hit({ e: "view", p: "/projects/", s: "direct", z: "Europe/London" }); // later page: not counted
    await hit({ e: "view", p: "/", s: "direct", l: "1", z: "Africa/Nairobi" });
    const day = Object.values(read("place.json") ?? {})[0] as { tz: Record<string, number>; dev: Record<string, number> };
    expect(day.tz).toEqual({ "Europe/London": 1, "Africa/Nairobi": 1 });
    expect(day.dev).toEqual({ mobile: 2 });
  });
  it("stores nonsense time zones as Unknown", async () => {
    await hit({ e: "view", p: "/", s: "direct", l: "1", z: "<script>alert(1)</script>" });
    const day = Object.values(read("place.json") ?? {})[0] as { tz: Record<string, number> };
    expect(day.tz).toEqual({ Unknown: 1 });
  });
  it("shows visitors abroad on the stats page", async () => {
    await hit({ e: "view", p: "/", s: "direct", l: "1", z: "Europe/London" });
    await hit({ e: "view", p: "/", s: "direct", l: "1", z: "Africa/Nairobi" });
    const html = await (await statsPage()).text();
    expect(html).toContain("United Kingdom");
    expect(html).toMatch(/Visitors outside Kenya: <b>1<\/b> of 2/);
  });
});

describe("own-visits switch", () => {
  it("stops counting with ?notrack=1 and starts again with ?notrack=0", () => {
    expect(ownVisitsIgnored("?notrack=1", null)).toBe(true);
    expect(ownVisitsIgnored("?notrack=0", "1")).toBe(false);
  });
  it("keeps the remembered choice on later pages", () => {
    expect(ownVisitsIgnored("", "1")).toBe(true);
    expect(ownVisitsIgnored("?src=fb", "1")).toBe(true);
    expect(ownVisitsIgnored("", null)).toBe(false);
    expect(ownVisitsIgnored("?notrack=maybe", null)).toBe(false);
  });
});

describe("enquiry form", () => {
  const enquire = (extra: Record<string, string> = {}) =>
    fetch(`${url}/inquiry.php`, { method: "POST", body: new URLSearchParams({ type: "New home", location: "Kitengela", phone: "0712 345 678", page: "/get-a-quote/", ...extra }) });

  it("saves an enquiry without the IP address", async () => {
    const res = await enquire({ name: "Test" });
    expect((await res.json()).ok).toBe(true);
    const saved = read("inquiries.json") as { location: string }[];
    expect(saved[0]?.location).toBe("Kitengela");
    expect(JSON.stringify(saved)).not.toContain("127.0.0.1");
    expect(readFileSync(join(dir, "_stats", ".limits"), "utf8")).not.toContain("127.0.0.1");
  });

  it("allows 3 an hour from one connection, then refuses", async () => {
    for (let i = 0; i < 3; i++) expect((await enquire()).status).toBe(200);
    expect((await enquire()).status).toBe(429);
    expect((read("inquiries.json") as unknown[]).length).toBe(3);
  });

  it("other people's enquiries do not use up this connection's limit", async () => {
    const now = Math.floor(Date.now() / 1000);
    writeFileSync(join(dir, "_stats", ".limits"), JSON.stringify(Array.from({ length: 20 }, (_, i) => [now, `someone${String(i).padStart(9, "0")}`])));
    expect((await enquire()).status).toBe(200);
  });

  it("refuses everyone after 60 in an hour", async () => {
    const now = Math.floor(Date.now() / 1000);
    writeFileSync(join(dir, "_stats", ".limits"), JSON.stringify(Array.from({ length: 60 }, (_, i) => [now, `someone${String(i).padStart(9, "0")}`])));
    expect((await enquire()).status).toBe(429);
  });

  it("quietly drops bot submissions that fill the hidden field", async () => {
    expect((await enquire({ website: "spam" })).status).toBe(200);
    expect(read("inquiries.json")).toBeNull();
  });

  it("does not count incomplete enquiries against the limit", async () => {
    for (let i = 0; i < 4; i++) expect((await enquire({ location: "" })).status).toBe(400);
    expect((await enquire()).status).toBe(200);
  });
});
