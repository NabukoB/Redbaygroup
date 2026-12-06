"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// A thin red bar at the top of the screen from the moment a link is tapped until the next page appears.
// Without it, a slow connection makes the site look frozen after a tap.
export function NavProgress() {
  const pathname = usePathname();
  // The page the visitor was on when they tapped; the bar shows until the path differs from it
  const [from, setFrom] = useState<string | null>(null);
  const pending = from !== null && from === pathname;

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return;
      setFrom(window.location.pathname);
      clearTimeout(timer);
      timer = setTimeout(() => setFrom(null), 15000);
    };
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      clearTimeout(timer);
    };
  }, []);

  if (!pending) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[80] h-[3px]" role="progressbar" aria-label="Loading page">
      <div className="nav-progress h-full bg-red" />
    </div>
  );
}
