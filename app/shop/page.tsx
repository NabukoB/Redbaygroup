import { Breadcrumbs, CtaPanel, Footer, Nav, wrap } from "@/components/chrome";
import { JsonLd } from "@/components/json-ld";
import { Shop } from "@/components/shop";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { products } from "@/lib/products";

const path = "/shop/";

export const metadata = pageMeta({
  title: "Redbay Essentials: Water Tanks and Building Materials",
  description:
    "Shop Redbay Essentials: Kentank and Top Tank water tanks in 5,000 and 10,000 litres at Redbay prices, with free delivery to your site in Kenya.",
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
        offers: { "@type": "Offer", price: p.price, priceCurrency: "KES", availability: "https://schema.org/InStock", url: `${site.url}${path}` },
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
        <CtaPanel title="Need something else?" text="Tell us what you need for your build and we will quote it." button="Ask on WhatsApp" message="Hello Redbay Essentials, I need a quote for: " />
      </main>
      <Footer />
    </>
  );
}
