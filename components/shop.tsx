"use client";

import { useEffect, useState } from "react";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TankPicture } from "@/components/division-art";
import { type Product, productTitle, products, productsUpdated } from "@/lib/products";
import { site } from "@/lib/site";
import { ksh } from "@/lib/wall";

const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))];
const addOns = ["Base for the tank", "Tank and tap installation", "Plumbing", "Roof fixing by our team", "Ridge caps and flashings", "Chain link fence put up by our team (treated poles in concrete, barbed wire)", "Waterproofing installed by our team"];
const slugify = (c: string) => c.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const perMetre = (p: Product) => p.unit === "metre";
const MAX_METRES = 5000;

export function Shop() {
  const [qty, setQty] = useState<Record<string, number>>({});
  const [extras, setExtras] = useState<string[]>([]);
  const [place, setPlace] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState<"default" | "low" | "high">("default");
  const [pick, setPick] = useState<Record<string, string>>({}); // chosen option (gauge) per card
  // A link such as /shop/?c=roofing-sheets opens on that category
  useEffect(() => {
    const c = new URLSearchParams(location.search).get("c");
    const match = categories.find((x) => slugify(x) === c);
    if (match) setCategory(match); // eslint-disable-line react-hooks/set-state-in-effect
  }, []);

  const shown = products
    .filter((p) => category === "All" || p.category === category)
    .sort((a, b) => (sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : 0));
  const lines = products.filter((p) => (qty[p.slug] ?? 0) > 0);
  // Tanks count one by one; a length of sheet counts as one item
  const count = lines.reduce((n, p) => n + (perMetre(p) ? 1 : (qty[p.slug] ?? 0)), 0);
  const total = lines.reduce((n, p) => n + (qty[p.slug] ?? 0) * p.price, 0);

  const limit = (p: Product) => (perMetre(p) ? MAX_METRES : 20);
  const change = (p: Product, d: number) =>
    setQty((q) => ({ ...q, [p.slug]: Math.max(0, Math.min(limit(p), (q[p.slug] ?? 0) + d)) }));
  const setTo = (p: Product, v: number) =>
    setQty((q) => ({ ...q, [p.slug]: Math.max(0, Math.min(limit(p), Math.round(v) || 0)) }));
  const qtyText = (p: Product, n: number) => (perMetre(p) ? `${n} m` : p.unit === "roll" ? `${n} ${n === 1 ? "roll" : "rolls"}` : `${n} x`);
  const toggle = (a: string) => setExtras((x) => (x.includes(a) ? x.filter((i) => i !== a) : [...x, a]));

  const message = [
    "Hello Redbay Essentials, I would like to order:",
    ...lines.map((p) => `- ${qtyText(p, qty[p.slug] ?? 0)} ${p.name} (${ksh(p.price)} ${p.unitLabel ?? (perMetre(p) ? "per metre" : "each")})`),
    `Order total: ${ksh(total)}. Delivery to site is free.`,
    extras.length ? `Please quote me for: ${extras.join(", ")}.` : "",
    `My site is in: ${place.trim()}`,
  ]
    .filter(Boolean)
    .join("\n");
  const href = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Product categories">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={`rounded-full px-4 py-2 text-sm font-medium ${category === c ? "bg-charcoal-deep text-white" : "bg-mist text-charcoal-deep"}`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden rounded-full bg-mist px-4 py-2 text-sm text-slate sm:inline">Free delivery to site</span>
          <label className="sr-only" htmlFor="sort">Sort products</label>
          <select id="sort" value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className="h-10 rounded-full border border-line bg-white px-4 text-sm">
            <option value="default">Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </div>
      </div>
      <p className="mt-4 text-sm text-slate">{shown.length} products. Redbay prices, {productsUpdated}. No VAT is added.</p>
      {categories.slice(1).filter((c) => category === "All" || category === c).map((c) => {
        const items = shown.filter((p) => p.category === c);
        if (items.length === 0) return null;
        return (
      <section key={c} id={slugify(c)} className="mt-8 scroll-mt-24" aria-labelledby={`cat-${c}`}>
        <h2 id={`cat-${c}`} className="text-2xl font-semibold tracking-tight">{c}</h2>
      <ul className="mt-4 grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
        {items
          .filter((p, k, all) => !p.group || all.findIndex((x) => x.group === p.group) === k)
          .map((first) => {
          const options = first.group ? items.filter((x) => x.group === first.group) : [first];
          const p = options.find((x) => x.slug === pick[first.group ?? ""]) ?? options[0]!;
          const n = qty[p.slug] ?? 0;
          const metres = perMetre(p);
          return (
            <li key={first.group ?? first.slug} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white md:rounded-3xl">
              {p.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.image} alt={`${productTitle(p)}, ${p.detail ?? ""}`} loading="lazy" className="aspect-square w-full bg-mist object-cover" />
              ) : (
                <div className="bg-mist p-3 md:p-5">
                  <TankPicture label={`${p.brand} ${p.litres.toLocaleString("en-KE")} litre water tank`} litres={p.litres} />
                </div>
              )}
              <div className="flex flex-1 flex-col p-4 md:p-6">
                <span className="text-sm font-medium text-red">{p.brand}</span>
                <h3 className="mt-1 text-base font-semibold tracking-tight md:text-lg">{productTitle(p)}</h3>
                {p.detail && <p className="mt-1 text-sm text-slate">{p.detail}</p>}
                {options.length > 1 && (
                  <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label={`Choose for ${productTitle(p)}`}>
                    {options.map((o) => (
                      <button
                        key={o.slug}
                        type="button"
                        onClick={() => setPick((x) => ({ ...x, [first.group ?? ""]: o.slug }))}
                        aria-pressed={o.slug === p.slug}
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${o.slug === p.slug ? "bg-charcoal-deep text-white" : "bg-mist text-charcoal-deep"}`}
                      >
                        {o.option}
                      </button>
                    ))}
                  </div>
                )}
                {options.length === 1 && p.option && <p className="mt-3 text-xs font-semibold text-charcoal-deep">{p.option}</p>}
                <p className="mt-2 text-xl font-semibold tracking-tight md:text-2xl">
                  {ksh(p.price)}
                  {(metres || p.unitLabel) && <span className="text-sm font-medium text-slate"> {p.unitLabel ?? "per metre"}</span>}
                </p>
                <p className="mt-1 text-sm text-slate">{metres ? "Cut to your length. Free delivery" : "Free delivery to site"}</p>
                <div className="mt-auto pt-4">
                  {n === 0 ? (
                    <Button onClick={() => (metres ? setTo(p, 10) : change(p, 1))} className="w-full">Add to order</Button>
                  ) : (
                    <div className="flex items-center justify-between rounded-full border border-line p-1">
                      <button type="button" onClick={() => change(p, -1)} aria-label={`Remove one ${metres ? "metre of " : ""}${p.name}`} className="flex h-11 w-11 items-center justify-center rounded-full bg-mist">
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      </button>
                      {metres ? (
                        <label className="flex items-center gap-1 font-semibold">
                          <input
                            type="number"
                            inputMode="numeric"
                            min={0}
                            max={MAX_METRES}
                            value={n}
                            onChange={(e) => setTo(p, Number(e.target.value))}
                            aria-label={`Metres of ${p.name}`}
                            className="w-16 rounded-lg border border-line px-1 py-1 text-center"
                          />
                          m
                        </label>
                      ) : (
                        <span className="font-semibold" aria-live="polite">{n}</span>
                      )}
                      <button type="button" onClick={() => change(p, 1)} aria-label={`Add one more ${metres ? "metre of " : ""}${p.name}`} className="flex h-11 w-11 items-center justify-center rounded-full bg-mist">
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      </section>
        );
      })}
      <p className="mt-8 rounded-2xl border border-dashed border-line p-5 text-[15px] leading-relaxed text-slate"><span className="font-semibold text-charcoal-deep">More categories are coming.</span> Need another size, brand or building material? Ask on WhatsApp and we will quote it.</p>

      <section className="mt-12 rounded-3xl bg-mist p-6 md:p-8" aria-labelledby="addons">
        <h2 id="addons" className="text-xl font-semibold tracking-tight">Need it installed? We quote these for your site</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          {addOns.map((a) => (
            <li key={a}>
              <label className="flex cursor-pointer items-center gap-3 rounded-2xl bg-white p-4 text-[15px]">
                <input type="checkbox" checked={extras.includes(a)} onChange={() => toggle(a)} className="h-5 w-5 accent-[#d9141a]" />
                {a}
              </label>
            </li>
          ))}
        </ul>
      </section>

      <section id="order" className="mt-6 scroll-mt-24 rounded-3xl bg-charcoal-deep p-6 text-white md:p-8" aria-labelledby="order-title">
        <h2 id="order-title" className="flex items-center gap-2 text-xl font-semibold tracking-tight">
          <ShoppingBag className="h-5 w-5" aria-hidden="true" /> Your order
        </h2>
        {lines.length === 0 ? (
          <p className="mt-3 text-white/70">Add a product above to start your order.</p>
        ) : (
          <>
            <ul className="mt-4 space-y-2">
              {lines.map((p) => (
                <li key={p.slug} className="flex justify-between gap-4 text-[15px]">
                  <span>{qtyText(p, qty[p.slug] ?? 0)} {p.name}</span>
                  <span className="whitespace-nowrap">{ksh((qty[p.slug] ?? 0) * p.price)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 flex justify-between border-t border-white/20 pt-4 text-lg font-semibold">
              <span>Order total</span>
              <span className="whitespace-nowrap">{ksh(total)}</span>
            </p>
            <p className="mt-1 text-sm text-white/60">Delivery to site is free. Installation items are quoted separately.</p>
          </>
        )}
        <label htmlFor="site-place" className="mt-6 block text-sm font-medium text-white/70">Where is your site?</label>
        <input
          id="site-place"
          value={place}
          onChange={(e) => setPlace(e.target.value)}
          placeholder="Town or estate"
          className="mt-2 h-12 w-full rounded-2xl bg-white px-4 text-charcoal-deep outline-none focus-visible:ring-2 focus-visible:ring-red"
        />
        {lines.length === 0 ? (
          <p className="mt-5 text-sm text-white/60">{count} items</p>
        ) : (
          <div className="mt-5">
            <Button asChild>
              <a href={href} target="_blank" rel="noopener noreferrer">Send order on WhatsApp</a>
            </Button>
            <p className="mt-3 text-sm text-white/60">No payment is taken on this site. We confirm your order and how to pay on WhatsApp.</p>
          </div>
        )}
      </section>
      {count > 0 && (
        <div className="fixed bottom-24 left-4 right-4 z-30 md:bottom-4 md:left-1/2 md:right-auto md:w-[28rem] md:-translate-x-1/2">
          <a href="#order" className="flex items-center justify-between gap-3 rounded-full bg-charcoal-deep px-5 py-3 text-white shadow-lg">
            <span className="flex items-center gap-2 text-sm font-medium"><ShoppingBag className="h-4 w-4" aria-hidden="true" /> {count} {count === 1 ? "item" : "items"}</span>
            <span className="text-sm font-semibold">{ksh(total)} · View order</span>
          </a>
        </div>
      )}
    </div>
  );
}
