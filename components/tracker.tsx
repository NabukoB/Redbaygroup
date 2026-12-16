"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { NOTRACK_KEY, ownVisitsIgnored } from "@/lib/own-visits";
import { detectSource, isSource, type Source } from "@/lib/visit-source";

// Counts page views and WhatsApp/phone taps on our own server (hit.php).
// No cookies, no IP addresses and no outside services: just a tally per page per day,
// plus where each visit came from (Facebook, Google, direct and so on).

// Remembered for this browser tab only, so later taps are credited to how the visit started.
let memo: Source | null = null;
const KEY = "rb_src";
const source = (): { src: Source; landing: boolean } => {
  if (memo) return { src: memo, landing: false };
  let saved: string | null = null;
  try {
    saved = sessionStorage.getItem(KEY);
  } catch {
    /* storage can be blocked */
  }
  if (isSource(saved)) {
    memo = saved;
    return { src: memo, landing: false };
  }
  memo = detectSource({ search: location.search, userAgent: navigator.userAgent, referrer: document.referrer, host: location.hostname });
  try {
    sessionStorage.setItem(KEY, memo);
  } catch {
    /* fine without it */
  }
  return { src: memo, landing: true };
};

// True when this browser has been switched off with ?notrack=1. Also remembers the choice.
const ignored = (): boolean => {
  let stored: string | null = null;
  try {
    stored = localStorage.getItem(NOTRACK_KEY);
  } catch {
    /* storage can be blocked */
  }
  const off = ownVisitsIgnored(location.search, stored);
  try {
    if (off) localStorage.setItem(NOTRACK_KEY, "1");
    else localStorage.removeItem(NOTRACK_KEY);
  } catch {
    /* fine without it */
  }
  return off;
};

export const send = (event: "view" | "whatsapp" | "call" | "calc" | "form", path: string) => {
  try {
    if (ignored()) return;
    const { src, landing } = source();
    const body = new URLSearchParams({ e: event, p: path, s: src });
    if (landing) {
      body.set("l", "1");
      try {
        body.set("z", Intl.DateTimeFormat().resolvedOptions().timeZone || ""); // a rough place (for example Europe/London), not an address
      } catch {
        /* optional */
      }
    }
    if (!navigator.sendBeacon?.("/hit.php", body)) fetch("/hit.php", { method: "POST", body, keepalive: true }).catch(() => {});
  } catch {
    /* counting must never break the page */
  }
};

export function Tracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (location.hostname === "redbaygroup.co.ke") send("view", pathname);
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a) return;
      const wa = a.href.startsWith("https://wa.me/");
      if (location.hostname === "redbaygroup.co.ke") {
        if (wa) send("whatsapp", location.pathname);
        else if (a.href.startsWith("tel:")) send("call", location.pathname);
      }
    };
    // A calculator counts as used the first time someone changes one of its boxes, once per page visit
    let used = "";
    const onInput = () => {
      const p = location.pathname;
      if (location.hostname !== "redbaygroup.co.ke" || !p.endsWith("-calculator/") || used === p) return;
      used = p;
      send("calc", p);
    };
    document.addEventListener("click", onClick, true);
    document.addEventListener("input", onInput, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("input", onInput, true);
    };
  }, []);

  return null;
}
