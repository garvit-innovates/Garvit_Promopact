"use client";

import { useReducedMotion } from "framer-motion";

const ITEMS = [
  "INJECTION MOLDING",
  "DEDICATED PU PAINT SHOP",
  "HEADLIGHT VISORS",
  "FRONT & REAR MUDGUARDS",
  "SIDE BODY PANELS",
  "REAR TAIL PANELS",
  "HEADLIGHT ASSEMBLIES",
  "TURN INDICATORS",
  "ESTABLISHED 1988",
  "NEW DELHI, INDIA",
  "DOMESTIC & EXPORT SUPPLY",
];

export function MarqueeStrip() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className="relative overflow-hidden border-y border-white/[0.1] bg-[#0B0D10] py-4 select-none"
      aria-label="Capabilities and product categories ticker"
    >
      <div
        className={
          prefersReducedMotion
            ? "flex flex-wrap justify-center gap-x-8 gap-y-2 px-6"
            : "marquee-track flex w-max items-center gap-10 hover:[animation-play-state:paused]"
        }
      >
        {(prefersReducedMotion ? ITEMS : [...ITEMS, ...ITEMS]).map(
          (label, index) => (
            <span
              key={`${label}-${index}`}
              className="inline-flex shrink-0 items-center gap-10 whitespace-nowrap font-display text-lg font-extrabold uppercase tracking-[0.18em] text-[#C8CFD8]/85"
            >
              <span>{label}</span>
              <span
                className="h-2 w-2 rotate-45 bg-[#B2DC24]"
                aria-hidden="true"
              />
            </span>
          )
        )}
      </div>
    </div>
  );
}
