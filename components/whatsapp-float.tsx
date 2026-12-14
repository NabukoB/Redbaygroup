"use client";

import { MessageCircle } from "lucide-react";
import { useEffect, useState, type MouseEvent } from "react";
import { site } from "@/lib/site";

const link = (text: string) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

// WhatsApp button. Always there on phones; on computers it waits until the visitor
// scrolls past the top of the page, where the header already has a quote button.
// The opening message names the page the visitor was reading, so every enquiry arrives with context.
export function WhatsAppFloat() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const check = () => setShow(window.innerWidth < 768 || window.scrollY > 480);
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    const page = document.title.split(" | ")[0];
    e.currentTarget.href = link(`Hello Redbay Group, I was reading "${page}" on your website and would like to talk about my project.`);
  };
  return (
    <a
      href={link("Hello Redbay Group, I would like to talk about my project.")}
      onClick={onClick}
      target="_blank"
      rel="noopener noreferrer"
      aria-hidden={show ? undefined : true}
      tabIndex={show ? undefined : -1}
      className={`fixed bottom-4 right-4 z-50 inline-flex h-14 items-center gap-2 rounded-full bg-charcoal-deep pl-4 pr-5 text-[15px] font-semibold text-white shadow-[0_10px_30px_-8px_rgba(0,0,0,0.45)] transition-[transform,opacity] duration-300 hover:-translate-y-0.5 ${show ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red md:bottom-6 md:right-6`}
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366]">
        <MessageCircle className="h-4.5 w-4.5 text-white" strokeWidth={2.2} aria-hidden="true" />
      </span>
      Get a quote
      <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
    </a>
  );
}
