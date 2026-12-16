"use client";

import { ClipboardList, Copy, ExternalLink, X } from "lucide-react";
import qrcode from "qrcode-generator";
import { useEffect, useMemo, useRef, useState } from "react";
import { site } from "@/lib/site";
import { WA_BOX_EVENT, messageOf, onComputer, toWhatsAppWeb } from "@/lib/whatsapp-web";

// On computers, every WhatsApp button opens this box instead of WhatsApp Web, which loses visitors
// who are not signed in. The QR code carries the same message, so scanning it opens the chat on their phone ready to send.
const LONG = 700; // longer links make a QR code too dense to scan from a screen
const plain = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hello Redbay Group, I would like to talk about my project.")}`;
const number = "0725 546 059";

const qrSvg = (text: string): string => {
  const q = qrcode(0, "L");
  q.addData(text);
  q.make();
  return q.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
};

export function WhatsAppBox() {
  const [href, setHref] = useState<string | null>(null);
  const [copied, setCopied] = useState<"" | "number" | "message">("");
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Runs after the page's own click handlers (which may add the message to the link), then stops the link opening
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a || a.dataset.waDirect !== undefined || !/^https:\/\/(wa\.me|web\.whatsapp\.com)\//.test(a.href) || !onComputer()) return;
      e.preventDefault();
      setCopied("");
      setHref(a.href);
    };
    const onOpen = (e: Event) => {
      setCopied("");
      setHref((e as CustomEvent<string>).detail);
    };
    document.addEventListener("click", onClick);
    window.addEventListener(WA_BOX_EVENT, onOpen);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener(WA_BOX_EVENT, onOpen);
    };
  }, []);

  useEffect(() => {
    if (!href) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setHref(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [href]);

  const waLink = href?.startsWith("https://web.whatsapp.com/") ? href.replace(/^https:\/\/web\.whatsapp\.com\/send\?phone=(\d+)&?/, "https://wa.me/$1?") : href;
  const message = waLink ? messageOf(waLink) : "";
  const tooLong = !!waLink && waLink.length > LONG;
  const svg = useMemo(() => (waLink ? qrSvg(tooLong ? plain : waLink) : ""), [waLink, tooLong]);

  if (!href || !waLink) return null;

  const copy = async (what: "number" | "message", text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(what);
    } catch {
      /* the number is on screen to type */
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-charcoal-deep/70 p-4" onClick={(e) => e.target === e.currentTarget && setHref(null)}>
      <div role="dialog" aria-modal="true" aria-labelledby="wa-box-title" className="relative max-h-full w-full max-w-[560px] overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl md:p-8">
        <button ref={closeRef} type="button" onClick={() => setHref(null)} aria-label="Close" className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full text-slate hover:bg-mist">
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
        <h2 id="wa-box-title" className="heading pr-10 text-[26px]">Chat with us on WhatsApp</h2>
        <div className="mt-5 flex items-start gap-6">
          <div className="w-[168px] shrink-0 rounded-2xl border border-line p-2 [&_svg]:h-auto [&_svg]:w-full" dangerouslySetInnerHTML={{ __html: svg }} />
          <div className="text-[15px] leading-relaxed text-slate">
            <p>
              <span className="block font-semibold text-charcoal-deep">Scan with your phone camera.</span>
              WhatsApp opens on your phone{message && !tooLong ? " with your message ready" : ""}. Just press send.
            </p>
            <p className="mt-3">
              Or message us on <span className="font-semibold text-charcoal-deep">{number}</span>
              <button type="button" onClick={() => copy("number", `+${site.whatsapp}`)} className="ml-2 inline-flex items-center gap-1 rounded-full bg-mist px-2.5 py-0.5 text-[13px] font-medium text-charcoal-deep hover:bg-line">
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                {copied === "number" ? "Copied" : "Copy"}
              </button>
            </p>
          </div>
        </div>
        {message && (
          <div className="mt-5 rounded-2xl bg-mist p-4">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[13px] font-semibold uppercase tracking-wide text-slate">Your message</span>
              <button type="button" onClick={() => copy("message", message)} className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[13px] font-medium text-charcoal-deep hover:bg-line">
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                {copied === "message" ? "Copied" : "Copy message"}
              </button>
            </div>
            <p className="mt-2 line-clamp-3 whitespace-pre-line text-[14px] leading-relaxed text-charcoal-deep">{message}</p>
            {tooLong && <p className="mt-2 text-[13px] text-slate">It is long, so copy it and paste it into the chat.</p>}
          </div>
        )}
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <a href={toWhatsAppWeb(waLink)} data-wa-direct target="_blank" rel="noopener noreferrer" onClick={() => setHref(null)} className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-wa px-5 text-[15px] font-semibold text-white hover:bg-[#166534]">
            <ExternalLink className="h-4.5 w-4.5" aria-hidden="true" />
            Open WhatsApp Web
          </a>
          <a href="/contact/#message" onClick={() => setHref(null)} className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-red px-5 text-[15px] font-semibold text-white hover:bg-[#b51015]">
            <ClipboardList className="h-4.5 w-4.5" aria-hidden="true" />
            Send by form instead
          </a>
        </div>
        <p className="mt-3 text-center text-[13px] text-slate">WhatsApp Web works if you are already signed in on this computer.</p>
      </div>
    </div>
  );
}
