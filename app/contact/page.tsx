import { ArrowUpRight, CalendarCheck, ClipboardList, Mail, MapPin, MessageCircle, Phone, SearchCheck, ThumbsUp } from "lucide-react";
import Link from "@/components/link";
import { Footer, Nav, PageHero, SectionHead, whatsappLink, wrap } from "@/components/chrome";
import { JsonLd } from "@/components/json-ld";
import { QuoteForm } from "@/components/quote-form";
import { Reveal } from "@/components/reveal";
import { pageMeta } from "@/lib/seo";
import { faqs, openingHours, site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Contact Us: Get a Fixed Construction Quote in Kenya",
  description: "Send your drawings, site location, and timeline for an itemised BoQ and fixed construction quote from Redbay Group in Ruaraka, Nairobi.",
  path: "/contact/",
});

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

// The other ways to start, which used to be scattered across separate pages in the menu
const starts = [
  { href: "/book-a-site-visit/", icon: CalendarCheck, name: "Book a site visit", text: "Tell us where the site is and what you need. We reply to agree the day and time." },
  { href: "/bill-of-quantities-service/", icon: ClipboardList, name: "Order a bill of quantities", text: "An itemised BoQ from your drawings at KSh 150 per m² of floor area, ready in 72 hours for a home." },
  { href: "/building-inspection/", icon: SearchCheck, name: "Get a building inspection", text: "Cracks, leaks or buying a house? A written report of what is wrong and what to fix first." },
];

export default function ContactPage() {
  const tel = `tel:${site.phone.replace(/\s/g, "")}`;
  const channels = [
    { icon: Phone, label: "Call us", value: site.phone, href: tel },
    {
      icon: Mail,
      label: "Email",
      // Let the address wrap after the @, never mid-word
      value: (
        <>
          {site.email.split("@")[0]}@<wbr />
          {site.email.split("@")[1]}
        </>
      ),
      href: `mailto:${site.email}`,
    },
    { icon: MapPin, label: "Find and review us on Google", value: site.location, href: site.googleProfile },
    { icon: ThumbsUp, label: "Facebook", value: "Follow our work", href: site.facebook },
  ];
  return (
    <>
      <Nav />
      <main id="main">
        <JsonLd data={faqLd} />
        <PageHero
          crumbs={[{ name: "Contact", path: "/contact/" }]}
          label="Contact"
          title="Get a Building Quote in Kenya"
          intro="Call, WhatsApp or email us. For a quote, send your drawings, the site location and a few photos on WhatsApp or through the form, and we come back with an itemised quote."
        >
          <div id="quote" className="scroll-mt-24 rounded-3xl bg-mist p-5 md:p-6 lg:mt-14">
            <h2 className="text-lg font-semibold tracking-tight text-charcoal-deep">Get a quote: pick one</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <a
                href={whatsappLink("Hello Redbay Group, I would like a quote. My project is: ")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-center rounded-2xl bg-wa px-5 py-4 text-white transition-colors hover:bg-[#166534]"
              >
                <span className="flex items-center gap-2.5 text-lg font-semibold">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  On WhatsApp
                </span>
                <span className="mt-1 text-sm text-white/80">Send your plan or site photos. The quickest way.</span>
              </a>
              <a href="#message" className="flex flex-col justify-center rounded-2xl bg-red px-5 py-4 text-white transition-colors hover:bg-[#b51015]">
                <span className="flex items-center gap-2.5 text-lg font-semibold">
                  <ClipboardList className="h-5 w-5" aria-hidden="true" />
                  Fill in the form
                </span>
                <span className="mt-1 text-sm text-white/80">Four quick details. We call you back.</span>
              </a>
            </div>
            <div className="mt-3 hidden items-center gap-4 rounded-2xl bg-white p-4 lg:flex">
              {/* eslint-disable-next-line @next/next/no-img-element -- a small static SVG */}
              <img src="/whatsapp-qr.svg" alt="QR code that opens a WhatsApp chat with Redbay Group" width={96} height={96} className="h-24 w-24 shrink-0" />
              <p className="text-[15px] leading-relaxed text-slate">
                <span className="block font-semibold text-charcoal-deep">On a computer?</span>
                Scan this with your phone camera to chat on WhatsApp, or use the green button to open WhatsApp Web.
              </p>
            </div>
          </div>
        </PageHero>

        <section className="pb-24">
          <div className={wrap}>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {channels.map((c, i) => {
                const inner = (
                  <span className="flex items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-charcoal-deep">
                      <c.icon className="h-5 w-5 text-white" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm text-slate">{c.label}</span>
                      <span className="block font-semibold tracking-tight">{c.value}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-slate" aria-hidden="true" />
                  </span>
                );
                return (
                  <Reveal as="li" key={c.label} delay={i * 0.05} className="h-full">
                      {c.href ? (
                        <a
                          href={c.href}
                          {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className="block h-full rounded-2xl bg-mist px-5 py-4 transition-colors hover:bg-[#ebebe9]"
                        >
                          {inner}
                        </a>
                      ) : (
                        <div className="h-full rounded-3xl bg-mist p-7">{inner}</div>
                      )}
                    </Reveal>
                );
              })}
            </ul>
            <h2 className="mt-12 text-xl font-semibold tracking-tight">Other ways to start</h2>
            <ul className="mt-4 grid gap-3 md:grid-cols-3">
              {starts.map((s) => (
                <li key={s.href} className="h-full">
                  <Link href={s.href} className="group flex h-full gap-4 rounded-2xl border border-line p-5 transition-colors hover:bg-mist">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red">
                      <s.icon className="h-5 w-5 text-white" strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2 font-semibold tracking-tight">
                        {s.name}
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-slate transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                      <span className="mt-1 block text-[15px] leading-relaxed text-slate">{s.text}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-3xl border border-line p-6 md:p-8">
              <h2 className="text-xl font-semibold tracking-tight">Opening hours</h2>
              <dl className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-4">
                {openingHours.map((h) => (
                  <div key={h.label}>
                    <dt className="text-sm text-slate">{h.label}</dt>
                    <dd className="font-medium">{h.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id="message" className="scroll-mt-24 bg-mist py-24 md:py-28">
          <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
            <div className="lg:col-span-5">
              <SectionHead
                label="Quote form"
                title="Get a quote by form."
                text="Four quick details and we call you back during working hours. Or send it on WhatsApp with your answers filled in."
                center={false}
              />
            </div>
            <div className="lg:col-span-7">
              <QuoteForm simple />
            </div>
          </div>
        </section>

        <section className="border-t border-line py-24 md:py-28">
          <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
            <div className="lg:col-span-5">
              <SectionHead
                label="Getting a quote"
                title="What to send us."
                text="The more we know, the faster and more accurate the quote."
                center={false}
              />
            </div>
            <Reveal delay={0.1} className="lg:col-span-7">
              <ol className="space-y-4">
                {[
                  ["Your drawings", "Architectural and structural drawings, if you have them."],
                  ["The site location", "A pin or the town and road, so we can plan a site visit."],
                  ["Photos of the site", "A few photos help us understand access and ground conditions."],
                  ["Your timeline", "When you would like to start, and any deadline you are working to."],
                ].map(([t, d], i) => (
                  <li key={t} className="flex gap-5 rounded-2xl border border-line p-6">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-charcoal-deep text-sm font-semibold text-white">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight">{t}</h3>
                      <p className="mt-1 text-[15px] leading-relaxed text-slate">{d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        <section className="bg-mist py-24 md:py-28">
          <div className={wrap}>
            <SectionHead label="FAQ" title="Common questions." />
            <div className="mx-auto mt-12 max-w-3xl space-y-3">
              {faqs.map((f, i) => (
                <Reveal key={f.q} delay={i * 0.03}>
                  <details className="group rounded-2xl bg-white p-6 open:pb-7" {...(i === 0 ? { open: true } : {})}>
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold tracking-tight [&::-webkit-details-marker]:hidden">
                      <h3>{f.q}</h3>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-charcoal-deep text-white transition-transform group-open:rotate-45" aria-hidden="true">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-slate">{f.a}</p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
