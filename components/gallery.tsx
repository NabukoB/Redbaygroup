"use client";

import { useEffect, useRef, useState, type PointerEvent as RPointerEvent, type WheelEvent as RWheelEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import { imgSrc, type ProjectPhoto } from "@/lib/site";

// Photo grid; tapping a photo opens it full screen with next/previous.
export function Gallery({ base, photos }: { base: string; photos: ProjectPhoto[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const n = photos.length;
  const current = open === null ? undefined : photos[open];

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        {photos.map((ph, i) => {
          // Widen the last photo so the grid never ends with an empty slot
          const last = i === n - 1 && i > 0;
          const sm = last && (n - 1) % 2 === 1 ? "col-span-2" : "";
          const mdLeft = (n - 3) % 3;
          let md = "";
          let aspect = "";
          if (n === 1) {
            md = "md:col-span-3";
            aspect = "md:aspect-[16/9]";
          } else if (n === 2 && last) {
            md = "md:col-span-1 md:row-span-2"; // sits beside the large first photo, full height
          } else if (last && n > 3) {
            md = mdLeft === 2 ? "md:col-span-2" : mdLeft === 1 ? "md:col-span-3" : "md:col-span-1";
            aspect = mdLeft === 2 ? "md:aspect-[8/3]" : mdLeft === 1 ? "md:aspect-[4/1]" : "";
          }
          return (
          <li key={ph.file} className={i === 0 ? `col-span-2 row-span-2 ${md}`.trim() : `${sm} ${md}`.trim()}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group block h-full w-full overflow-hidden rounded-2xl bg-mist"
            >
              <span className="sr-only">{`Open photo ${i + 1} of ${n}: `}</span>
              {/* eslint-disable-next-line @next/next/no-img-element -- static export: images are pre-sized WebP */}
              <img
                src={imgSrc(base, ph.file, i === 0 ? 1600 : 800)}
                srcSet={`${imgSrc(base, ph.file, 800)} 800w, ${imgSrc(base, ph.file, 1600)} 1600w`}
                sizes={i === 0 ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 50vw"}
                alt={ph.alt}
                width={800}
                height={600}
                loading={i < 3 ? "eager" : "lazy"}
                decoding="async"
                className={`aspect-[4/3] ${aspect} h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]`}
              />
            </button>
          </li>
          );
        })}
      </ul>

      <AnimatePresence>
        {open !== null && current && (
          <Viewer base={base} photos={photos} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />
        )}
      </AnimatePresence>
    </>
  );
}

const MAX = 4;
const ZOOM = 2.5;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

// Full-screen viewer: arrows, swipe on phones, a strip of small photos, and zoom
// (click or double-tap, pinch, or the mouse wheel), with drag to look around a zoomed photo.
function Viewer({ base, photos, index, onIndex, onClose }: { base: string; photos: ProjectPhoto[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const n = photos.length;
  const current = photos[index]!;
  const [view, setViewState] = useState({ s: 1, x: 0, y: 0 });
  // Gesture handlers read the latest zoom from a ref: several pointer events can arrive before React re-renders
  const live = useRef(view);
  const setView = (v: { s: number; x: number; y: number }) => {
    live.current = v;
    setViewState(v);
  };
  const [dragging, setDragging] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const pts = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef({ sx: 0, sy: 0, vx: 0, vy: 0, vs: 1, dist: 0, moved: false, pinched: false, lastTap: 0 });

  const show = (i: number) => {
    setView({ s: 1, x: 0, y: 0 });
    onIndex((i + n) % n);
  };

  // Keep a zoomed photo from being dragged off screen
  const fit = (s: number, x: number, y: number) => {
    const img = imgRef.current;
    if (!img || s <= 1) return { s: 1, x: 0, y: 0 };
    const mx = ((s - 1) * img.offsetWidth) / 2;
    const my = ((s - 1) * img.offsetHeight) / 2;
    return { s, x: clamp(x, -mx, mx), y: clamp(y, -my, my) };
  };

  // Zoom so the point under the cursor or finger stays where it is
  const zoomAt = (s: number, clientX: number, clientY: number) => {
    const img = imgRef.current;
    if (!img) return;
    const r = img.getBoundingClientRect();
    const px = clientX - (r.left + r.width / 2) + live.current.x;
    const py = clientY - (r.top + r.height / 2) + live.current.y;
    const k = s / live.current.s;
    setView(fit(s, px - (px - live.current.x) * k, py - (py - live.current.y) * k));
  };

  const toggleZoom = (clientX?: number, clientY?: number) => {
    if (live.current.s > 1) return setView({ s: 1, x: 0, y: 0 });
    const r = imgRef.current?.getBoundingClientRect();
    if (!r) return;
    zoomAt(ZOOM, clientX ?? r.left + r.width / 2, clientY ?? r.top + r.height / 2);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") show(index + 1);
      if (e.key === "ArrowLeft") show(index - 1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  // Keep the current small photo in view in the strip
  useEffect(() => {
    stripRef.current?.querySelector<HTMLElement>(`[data-i="${index}"]`)?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [index]);

  const down = (e: RPointerEvent<HTMLDivElement>) => {
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Some browsers refuse capture for synthetic or already-released pointers; gestures still work
    }
    pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const g = gesture.current;
    if (pts.current.size === 2) {
      const [a, b] = [...pts.current.values()];
      g.dist = Math.hypot(a!.x - b!.x, a!.y - b!.y);
      g.vs = live.current.s;
      g.pinched = true;
    } else if (pts.current.size === 1) {
      Object.assign(g, { sx: e.clientX, sy: e.clientY, vx: live.current.x, vy: live.current.y, moved: false, pinched: false });
      setDragging(true);
    }
  };

  const move = (e: RPointerEvent<HTMLDivElement>) => {
    if (!pts.current.has(e.pointerId)) return;
    pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const g = gesture.current;
    if (pts.current.size === 2) {
      const [a, b] = [...pts.current.values()];
      const s = clamp((g.vs * Math.hypot(a!.x - b!.x, a!.y - b!.y)) / g.dist, 1, MAX);
      zoomAt(s, (a!.x + b!.x) / 2, (a!.y + b!.y) / 2);
      return;
    }
    const dx = e.clientX - g.sx;
    const dy = e.clientY - g.sy;
    if (Math.abs(dx) > 6 || Math.abs(dy) > 6) g.moved = true;
    if (live.current.s > 1) setView(fit(live.current.s, g.vx + dx, g.vy + dy));
  };

  const up = (e: RPointerEvent<HTMLDivElement>) => {
    if (!pts.current.has(e.pointerId)) return;
    pts.current.delete(e.pointerId);
    const g = gesture.current;
    if (pts.current.size > 0) return;
    setDragging(false);
    if (g.pinched) {
      if (live.current.s < 1.05) setView({ s: 1, x: 0, y: 0 });
      return;
    }
    const dx = e.clientX - g.sx;
    const dy = e.clientY - g.sy;
    if (live.current.s === 1 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) return show(index + (dx < 0 ? 1 : -1));
    if (g.moved) return;
    // A mouse click zooms straight away; on a touch screen it takes a double tap
    if (e.pointerType === "mouse") return toggleZoom(e.clientX, e.clientY);
    const now = Date.now();
    if (now - g.lastTap < 300) {
      g.lastTap = 0;
      toggleZoom(e.clientX, e.clientY);
    } else g.lastTap = now;
  };

  const wheel = (e: RWheelEvent<HTMLDivElement>) => {
    const s = clamp(live.current.s * (e.deltaY < 0 ? 1.2 : 1 / 1.2), 1, MAX);
    if (s === 1) setView({ s: 1, x: 0, y: 0 });
    else zoomAt(s, e.clientX, e.clientY);
  };

  const zoomed = view.s > 1;
  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${n}`}
      className="fixed inset-0 z-[100] flex flex-col bg-charcoal-deep/95"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="flex items-center justify-between gap-3 p-4 text-white" onClick={(e) => e.stopPropagation()}>
        <span className="text-sm text-white/70">
          {index + 1} / {n}
        </span>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => toggleZoom()} className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20" aria-label={zoomed ? "Zoom out" : "Zoom in"}>
            {zoomed ? <ZoomOut className="h-5 w-5" /> : <ZoomIn className="h-5 w-5" />}
          </button>
          <button type="button" onClick={onClose} className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Close photo">
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-4" onClick={(e) => e.stopPropagation()}>
        <div
          className={`flex h-full w-full touch-none select-none items-center justify-center ${zoomed ? (dragging ? "cursor-grabbing" : "cursor-grab") : "cursor-zoom-in"}`}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          onWheel={wheel}
        >
          <AnimatePresence mode="wait">
            <motion.div key={index} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} className="flex h-full w-full items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element -- static export: images are pre-sized WebP */}
              <img
                ref={imgRef}
                src={imgSrc(base, current.file, 1600)}
                alt={current.alt}
                draggable={false}
                className={`max-h-full max-w-full rounded-xl object-contain ${dragging ? "" : "transition-transform duration-200"}`}
                style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.s})` }}
              />
            </motion.div>
          </AnimatePresence>
        </div>
        {!zoomed && (
          <>
            <button type="button" onClick={() => show(index - 1)} className="absolute left-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 md:left-6" aria-label="Previous photo">
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button type="button" onClick={() => show(index + 1)} className="absolute right-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 md:right-6" aria-label="Next photo">
              <ChevronRight className="h-6 w-6" />
            </button>
          </>
        )}
      </div>
      <div className="px-4 pb-4 pt-3" onClick={(e) => e.stopPropagation()}>
        <p className="text-center text-sm text-white/70">{current.alt}</p>
        <p className="mt-1 text-center text-xs text-white/45">
          <span className="hidden md:inline">Click the photo or scroll to zoom, then drag to look around.</span>
          <span className="md:hidden">Double-tap or pinch to zoom. Swipe for the next photo.</span>
        </p>
        {n > 1 && (
          <div ref={stripRef} className="mx-auto mt-2 flex max-w-4xl gap-2 overflow-x-auto p-1 [scrollbar-width:none]">
            {photos.map((ph, i) => (
              <button
                key={ph.file}
                type="button"
                data-i={i}
                onClick={() => show(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                className={`h-14 w-20 shrink-0 overflow-hidden rounded-lg transition-opacity md:h-16 md:w-24 ${i === index ? "opacity-100 ring-2 ring-white" : "opacity-50 hover:opacity-80"}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- static export: images are pre-sized WebP */}
                <img src={imgSrc(base, ph.file, 800)} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
