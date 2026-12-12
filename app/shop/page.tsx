import { Breadcrumbs, CtaPanel, Footer, Nav, wrap } from "@/components/chrome";
import { JsonLd } from "@/components/json-ld";
import { Shop } from "@/components/shop";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import Link from "@/components/link";
import { products } from "@/lib/products";
import { ksh } from "@/lib/wall";

// Two small tanks against one big one, from the current prices
const prices = (litres: number) => products.filter((p) => p.litres === litres).map((p) => p.price);
const small = prices(5000);
const big = prices(10000);
const pair = { size: "5,000", big: "10,000", lowTwo: 2 * Math.min(...small), highTwo: 2 * Math.max(...small), lowOne: Math.min(...big), highOne: Math.max(...big) };

const path = "/shop/";
// Guide rate to put up chain link, per metre, excluding the mesh: treated poles, concrete, tension and barbed wire, labour, transport (Rumuruti quote, Nov 2026, ×1.25)
const FENCE_FIX = 1090;

export const metadata = pageMeta({
  title: "Redbay Essentials: Water Tanks and Building Materials",
  description:
    "Shop Redbay Essentials: water tanks, roofing sheets and chain link fencing at Redbay prices, delivered free to your site in Kenya.",
  path,
});

export default function ShopPage() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Product",
        name: p.name,
        brand: { "@type": "Brand", name: p.brand },
        offers: {
          "@type": "Offer",
          price: p.price,
          priceCurrency: "KES",
          availability: "https://schema.org/InStock",
          url: `${site.url}${path}`,
          ...(p.unit === "metre" || p.unit === "roll" ? { priceSpecification: { "@type": "UnitPriceSpecification", price: p.price, priceCurrency: "KES", unitText: p.unit === "roll" ? "16 m roll" : "metre" } } : {}),
        },
      },
    })),
  };
  return (
    <>
      <Nav />
      <main id="main">
        <JsonLd data={ld} />
        <section className="pt-6 md:pt-10">
          <div className={wrap}>
            <Breadcrumbs items={[{ name: "Redbay Essentials", path }]} />
            <div className="mt-4 flex flex-wrap items-end justify-between gap-2">
              <h1 className="heading text-[clamp(1.8rem,3.6vw,2.8rem)]">Redbay Essentials Shop</h1>
              <p className="text-sm text-slate">Building materials, supplied and delivered free to your site. Order on WhatsApp.</p>
            </div>
          </div>
        </section>
        <section className="pb-20 pt-6 md:pb-28">
          <div className={wrap}>
            <Shop />
          </div>
        </section>
        <section className="border-t border-line py-20 md:py-24" aria-labelledby="guide">
          <div className={wrap}>
            <h2 id="guide" className="heading text-[clamp(1.6rem,3vw,2.4rem)]">Buying a water tank: a quick guide</h2>
            <div className="mt-10 grid gap-8 md:grid-cols-2">
              <div>
                <h3 className="text-lg font-semibold tracking-tight">Which size?</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate">
                  Work from how much water your household uses in a day and how many days you want to last without supply. A 5,000 litre tank suits a small household or a top-up tank, and 10,000 litres suits most family homes. Our <Link href="/insights/water-tank-size-for-a-home-kenya/" className="font-medium text-charcoal-deep underline underline-offset-4">water tank size guide</Link> works through it.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold tracking-tight">One big tank or two small ones?</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate">
                  At our prices, two {pair.size} litre tanks cost {ksh(pair.lowTwo)} to {ksh(pair.highTwo)}, against {ksh(pair.lowOne)} to {ksh(pair.highOne)} for one {pair.big} litre tank. Two tanks need more space, a base for each and pipework to join them, so count those before you choose.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold tracking-tight">Build a proper base</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate">
                  Water weighs a kilogram a litre, so a full 10,000 litre tank weighs about 10 tonnes. Set it on a level concrete or block base wider than the tank. A tank on uneven ground can crack or tip. We can build the base for you.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold tracking-tight">How many roofing sheets?</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate">
                  Sheets are sold per metre and cut to your length. Our <Link href="/roofing-sheets-calculator/" className="font-medium text-charcoal-deep underline underline-offset-4">roofing sheets calculator</Link> works out the number of sheets and the total metres from your roof size. Order a little extra for cutting. Want it fixed too? <Link href="/services/roofing/#roof-quote" className="font-medium text-charcoal-deep underline underline-offset-4">Send your roof plan</Link> for a materials and labour quote.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold tracking-tight">Gauge 30 or gauge 28?</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate">
                  The lower the number, the thicker the sheet. Gauge 28 is stronger and lasts longer, and gauge 30 costs less. Our <Link href="/insights/types-of-iron-sheets-kenya/" className="font-medium text-charcoal-deep underline underline-offset-4">iron sheets guide</Link> explains gauges and profiles.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold tracking-tight">Which chain link?</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate">
                  Each roll is 16 metres long, so divide your boundary length by 16 and round up. 12.5 gauge suits most home fences. 11 gauge is thicker wire for schools, farms and sites that take knocks. The 50 mm mesh is tighter and harder to climb than 65 mm. Want it put up? Our team sets treated poles every 3 metres in concrete footings, runs tension wire, fixes the mesh and adds barbed wire, from about {ksh(FENCE_FIX)} a metre on top of the mesh (firm soil, gate extra). Tick it below and we quote your site. For a solid boundary, see our <Link href="/perimeter-wall-calculator/" className="font-medium text-charcoal-deep underline underline-offset-4">perimeter wall calculator</Link>.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold tracking-tight">Which waterproofing?</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate">
                  APP torch-on membrane suits flat roofs, terraces, roof slabs and foundations: 5 mm where it stays exposed, 3.5 mm where screed, tiles or soil cover it. Prime the slab first. Cementitious coating suits bathrooms, showers, balconies under tiles, water tanks and basement walls, in two coats. Our <Link href="/waterproofing-calculator/" className="font-medium text-charcoal-deep underline underline-offset-4">waterproofing calculator</Link> works out the rolls, drums or kits for your area, with installation priced.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold tracking-tight">Delivery and ordering</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate">
                  Delivery to your site is free. Add what you want to your order above and send it on WhatsApp with your location. We reply to confirm stock and the delivery day. No VAT is added.
                </p>
              </div>
            </div>
          </div>
        </section>

        <CtaPanel title="Need something else?" text="Tell us what you need for your build and we will quote it." button="Ask on WhatsApp" message="Hello Redbay Essentials, I need a quote for: " />
      </main>
      <Footer />
    </>
  );
}
