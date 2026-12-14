"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { photoSrc } from "@/lib/site";

// Real stages of one Redbay job, shown one per item as the visitor scrolls
const stages = [
  { file: "setting-out", label: "Setting out" },
  { file: "foundation-excavation", label: "Foundation excavation" },
  { file: "walls-ring-beam", label: "Walls and ring beam" },
  { file: "roof-trusses", label: "Roof trusses" },
  { file: "finished-front", label: "Finished" },
];

function Photos({ stage }: { stage: number }) {
  const at = Math.min(stage, stages.length - 1);
  return (
    <figure>
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-white">
        {stages.map((s, i) => (
          // eslint-disable-next-line @next/next/no-img-element -- static export: images are pre-sized WebP
          <img
            key={s.file}
            src={photoSrc("kakamega-bungalow", s.file, 800)}
            alt={i === at ? `Family bungalow in Kakamega built by Redbay: ${s.label.toLowerCase()}` : ""}
            aria-hidden={i === at ? undefined : true}
            width={800}
            height={600}
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${i === at ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>
      <figcaption className="mt-3 text-sm text-slate">
        Redbay project, Kakamega: <span className="font-medium text-charcoal-deep">{stages[at]?.label}</span>
      </figcaption>
    </figure>
  );
}

type Item = { name: string; text: string };

export function BuildSteps({ items }: { items: Item[] }) {
  const [stage, setStage] = useState(0);
  return (
    <div className="mt-14 grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-16">
      {/* The photo stays pinned while the steps scroll past (top of screen on phones, left on desktop) */}
      <div className="sticky top-16 z-10 self-start bg-white pb-3 pt-2 lg:top-28 lg:col-span-6 lg:bg-transparent lg:p-0">
        <div className="mx-auto max-w-sm rounded-3xl bg-mist p-4 md:max-w-md md:p-6 lg:max-w-none lg:p-6">
          <Photos stage={stage} />
          <div className="mt-4 flex items-center gap-2" aria-hidden="true">
            {items.map((s, i) => (
              <span
                key={s.name}
                className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i <= stage ? "bg-charcoal-deep" : "bg-charcoal/15"}`}
              />
            ))}
          </div>
        </div>
      </div>
      <ul className="lg:col-span-6">
        {items.map((s, i) => (
          <motion.li
            key={s.name}
            onViewportEnter={() => setStage(i)}
            viewport={{ margin: "-40% 0px -55% 0px" }}
            className="flex gap-6 border-b border-line py-8 first:pt-0 last:border-b-0 lg:py-10"
          >
            <span
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors duration-500 ${
                i === stage ? "bg-red text-white" : "bg-charcoal-deep text-white"
              }`}
              aria-hidden="true"
            >
              <Check className="h-5 w-5" strokeWidth={2.2} />
            </span>
            <div>
              <h3 className="text-2xl font-semibold tracking-tight">{s.name}</h3>
              <p className="mt-3 max-w-md text-lg leading-relaxed text-slate">{s.text}</p>
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
