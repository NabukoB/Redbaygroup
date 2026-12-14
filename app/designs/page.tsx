import Link from "@/components/link";
import { CtaPanel, Footer, Nav, PageHero, wrap } from "@/components/chrome";
import { DesignFilter } from "@/components/design-filter";
import { designFacts, designPhotos, designPrice, designs, millions } from "@/lib/designs";
import { imgSrc } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "House Designs and 3D Plans for Homes in Kenya",
  description:
    "House designs we can build for you: modern maisonettes, flat-roof bungalows, villas and a stone cottage with a solar roof. Pick one and we will build it.",
  path: "/designs/",
});

// The newest design and the most asked-about one first, then the rest from the lowest guide price up
const newest = designs[0]!;
const cover = designPhotos(newest)[0];

const ordered = [...designs.slice(0, 2), ...designs.slice(2).sort((a, b) => designPrice(a) - designPrice(b))];

export default function DesignsPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <PageHero
          crumbs={[{ name: "Home designs", path: "/designs/" }]}
          label="Home designs"
          title="Home designs we can build for you."
          intro="Every home starts as a design. These are concept designs shown as 3D renders: most commissioned by our clients, some our own and some we use as inspiration. Prices are guides for the building at our standard rates (luxury rates for the villas). Like one? We adapt it to your plot and budget, then build it."
          asideDesktop
        >
          <Link href={`/designs/${newest.slug}/`} className="group block overflow-hidden rounded-[28px] bg-mist">
            <div className="relative aspect-[16/10] overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element -- static export: images are pre-sized WebP */}
              <img
                src={imgSrc(`/designs/${newest.slug}`, cover.file, 800)}
                srcSet={`${imgSrc(`/designs/${newest.slug}`, cover.file, 800)} 800w, ${imgSrc(`/designs/${newest.slug}`, cover.file, 1600)} 1600w`}
                sizes="(min-width: 1240px) 580px, 50vw"
                alt={cover.alt}
                width={800}
                height={500}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <span className="absolute left-4 top-4 rounded-full bg-red px-3 py-1 text-xs font-semibold text-white">Newest design</span>
            </div>
            <div className="flex items-end justify-between gap-4 p-5">
              <span>
                <span className="block text-sm text-slate">{designFacts(newest)}</span>
                <span className="heading mt-1 block text-xl">{newest.name}</span>
              </span>
              <span className="shrink-0 text-right leading-tight">
                <span className="block text-xs text-slate">Build from</span>
                <span className="text-lg font-semibold text-charcoal-deep">{millions(designPrice(newest))}</span>
              </span>
            </div>
          </Link>
        </PageHero>
        <section className="bg-mist py-20 md:py-24">
          <div className={wrap}>
            <DesignFilter designs={ordered} newSlug={designs[0]!.slug} />
            <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-slate">
              These images are 3D renders of designs, not photos of completed buildings. Every design is adapted to the
              plot and needs the usual approvals before construction starts.
            </p>
          </div>
        </section>
        <CtaPanel
          title="Have a design in mind?"
          text="Send us a design you like, or your own plans, and we will price it line by line."
          message="Hello Redbay Group, I would like to talk about building one of your home designs."
        />
      </main>
      <Footer />
    </>
  );
}
