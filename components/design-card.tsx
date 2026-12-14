import Link from "@/components/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { designFacts, designPhotos, designPrice, millions, type Design } from "@/lib/designs";
import { imgSrc, site } from "@/lib/site";

const whatsappLink = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

// A design as a card: picture, the facts a buyer decides on (bedrooms, storeys, size, guide price),
// and a WhatsApp button to ask about it without opening the page first.
export function DesignCard({ d, isNew = false }: { d: Design; isNew?: boolean }) {
  const base = `/designs/${d.slug}`;
  const cover = designPhotos(d)[0];
  const price = millions(designPrice(d));
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white">
      <Link href={`${base}/`} className="flex flex-1 flex-col" aria-label={`${d.name}: view design`}>
        <div className="relative aspect-[16/10] overflow-hidden bg-mist">
          {/* eslint-disable-next-line @next/next/no-img-element -- static export: images are pre-sized WebP */}
          <img
            src={imgSrc(base, cover.file, 800)}
            srcSet={`${imgSrc(base, cover.file, 800)} 800w, ${imgSrc(base, cover.file, 1600)} 1600w`}
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            alt={cover.alt}
            width={800}
            height={500}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
          {isNew && <span className="absolute left-3 top-3 rounded-full bg-red px-3 py-1 text-xs font-semibold text-white">New</span>}
          {d.photos.length > 1 && (
            <span className="absolute bottom-3 right-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-charcoal-deep backdrop-blur">
              {d.photos.length} photos
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col p-5 md:p-6">
          <p className="text-sm font-medium text-slate">{designFacts(d)}</p>
          <h3 className="heading mt-2 flex items-start justify-between gap-3 text-xl md:text-2xl">
            {d.name}
            <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-charcoal-deep transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </h3>
          <p className="mt-2 hidden text-[15px] leading-relaxed text-slate md:line-clamp-2">{d.summary}</p>
        </div>
      </Link>
      <div className="flex items-center justify-between gap-3 border-t border-line px-5 py-4 md:px-6">
        <p className="leading-tight">
          <span className="block text-xs text-slate">Build from</span>
          <span className="text-lg font-semibold text-charcoal-deep">{price}</span>
        </p>
        <a
          href={whatsappLink(`Hello Redbay Group, I am interested in the ${d.name} design (guide price from ${price}). Please tell me more.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center gap-2 rounded-full bg-[#25D366] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#1ebe5b]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Ask about it
        </a>
      </div>
    </div>
  );
}
