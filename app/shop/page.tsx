import { CtaPanel, Footer, Nav, PageHero, wrap } from "@/components/chrome";
import { JsonLd } from "@/components/json-ld";
import { Shop } from "@/components/shop";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { products } from "@/lib/products";

const path = "/shop/";

export const metadata = pageMeta({
  title: "Water Tanks for Sale in Kenya: Kentank & Top Tank",
  description:
    "Buy 10,000-litre Kentank and Top Tank water storage tanks at transparent Redbay prices with free delivery to your site in Kenya.",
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
        <PageHero
          crumbs={[{ name: "Shop", path }]}
          label="Redbay Essentials"
          title="10,000L Water Storage Tanks Delivered Free in Kenya"
          intro="Pick your tank, add it to your order and send it on WhatsApp. Prices are Redbay's own. No VAT is added."
        />
        <section className="pb-20 md:pb-28">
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
