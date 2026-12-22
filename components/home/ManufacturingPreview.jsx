"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Layers,
  Cpu,
  Sparkles,
  ShieldCheck,
  ChevronsRight,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Container } from "@/components/common/Container";
import { cn } from "@/lib/utils";

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Source",
    icon: Layers,
    short:
      "Quality-screened polymer resins and masterbatches from trusted vendors.",
    detail:
      "Raw material intake is checked against batch references before entering production, supporting reliable structural integrity across visors, mudguards, panels, and lighting housings.",
    checkpoints: [
      "Vetted raw material sourcing",
      "Masterbatch & colour consistency checks",
      "Controlled intake prior to molding",
    ],
  },
  {
    num: "02",
    title: "Mold",
    icon: Cpu,
    short:
      "Precision injection molding built around model-specific mounting geometry.",
    detail:
      "Dedicated tooling preparation and repeatable injection-molding cycles form clean contours, edge lines, and mounting points engineered for two-wheeler aftermarket fitment.",
    checkpoints: [
      "Model-specific mold alignment",
      "Repeatable injection molding cycles",
      "Parting-line & trim quality review",
    ],
  },
  {
    num: "03",
    title: "Finish",
    icon: Sparkles,
    short:
      "Dedicated PU paint shop coating for crisp gloss and surface consistency.",
    detail:
      "Molded body parts pass through surface preparation and polyurethane (PU) finishing designed for smooth sheen, uniform shade appeal, and lasting resistance to daily weather exposure.",
    checkpoints: [
      "In-house PU paint shop",
      "Uniform gloss & surface inspection",
      "Blemish & edge-finish screening",
    ],
  },
  {
    num: "04",
    title: "Deliver",
    icon: ShieldCheck,
    short:
      "Multi-stage visual inspection and protective packing for dispatch & export.",
    detail:
      "Dedicated quality professionals review finished components before protective packaging is applied for Indian wholesale distribution and international export orders.",
    checkpoints: [
      "Final stage-wise QA inspection",
      "Surface-protective freight packing",
      "Domestic & export enquiry support",
    ],
  },
];

export function ManufacturingPreview() {
  const [selected, setSelected] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const current = PROCESS_STEPS[selected];

  return (
    <section className="border-b border-white/[0.1] bg-[#15191E] py-20 lg:py-24">
      <Container>
        <div className="flex flex-col gap-4 border-b border-white/[0.1] pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="display-title text-4xl text-[#F5F7F9] sm:text-5xl">
              Our Process
            </h2>
            <p className="mt-2 text-xs uppercase tracking-[0.14em] text-[#9AA3AE]">
              Select any stage below to inspect workflow checkpoints
            </p>
          </div>
          <Link
            href="/manufacturing"
            className="inline-flex items-center gap-2 font-display text-sm font-extrabold uppercase tracking-[0.14em] text-[#B2DC24] transition-colors hover:text-[#F5F7F9]"
          >
            <span>Full Manufacturing &amp; QA</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Interactive 4-step strip */}
        <div className="mt-10 grid gap-5 lg:grid-cols-4 lg:gap-4">
          {PROCESS_STEPS.map((step, idx) => {
            const Icon = step.icon;
            const active = selected === idx;
            return (
              <div key={step.num} className="relative flex items-stretch lg:pr-6">
                <button
                  type="button"
                  onClick={() => setSelected(idx)}
                  aria-pressed={active}
                  className={cn(
                    "group flex w-full items-start gap-4 border p-5 text-left transition-all duration-200",
                    active
                      ? "border-[#B2DC24] bg-[#1B2026]"
                      : "border-white/[0.08] bg-[#0F1215]/70 hover:border-white/25 hover:bg-[#1B2026]/80"
                  )}
                >
                  <Icon
                    className={cn(
                      "mt-1 h-11 w-11 shrink-0 transition-colors",
                      active
                        ? "text-[#B2DC24]"
                        : "text-[#B2DC24]/75 group-hover:text-[#B2DC24]"
                    )}
                    strokeWidth={1.4}
                    aria-hidden="true"
                  />
                  <div>
                    <span className="font-display text-4xl font-extrabold leading-none text-[#B2DC24]">
                      {step.num}
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-extrabold uppercase tracking-[0.06em] text-[#F5F7F9]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#9AA3AE]">
                      {step.short}
                    </p>
                  </div>
                </button>

                {idx < PROCESS_STEPS.length - 1 && (
                  <ChevronsRight
                    className="pointer-events-none absolute -right-1 top-1/2 hidden h-6 w-6 -translate-y-1/2 text-[#B2DC24]/50 lg:block"
                    aria-hidden="true"
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Expandable active step detail bar */}
        <div className="mt-6 border border-white/[0.1] bg-[#0F1215] p-6 sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.num}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.24 }}
              className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center"
            >
              <div>
                <p className="font-display text-sm font-extrabold uppercase tracking-[0.2em] text-[#B2DC24]">
                  Stage {current.num} · {current.title}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-[#C8CFD8] sm:text-base">
                  {current.detail}
                </p>
              </div>
              <ul className="space-y-2.5 border-t border-white/[0.08] pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                {current.checkpoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2.5 text-xs font-medium text-[#F5F7F9] sm:text-sm"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#B2DC24]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
