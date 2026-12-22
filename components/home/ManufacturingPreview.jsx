"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { Container } from "@/components/common/Container";
import { cn } from "@/lib/utils";

export function ManufacturingPreview() {
  const [selected, setSelected] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const stages = COMPANY_INFO.manufacturingStages;
  const current = stages[selected];

  return (
    <section className="border-b border-[#C6CFDA]/10 bg-[#0D131D] py-20 lg:py-24">
      <Container>
        <div className="flex flex-col gap-4 border-b border-[#C6CFDA]/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#7DB9FF]">
              <span className="h-[2px] w-7 bg-[#398BFF]" aria-hidden="true" />
              <span>Manufacturing Process</span>
            </div>
            <h2 className="display-title text-3xl text-[#F5F7FA] sm:text-4xl lg:text-[2.85rem]">
              Six-Stage Production Workflow
            </h2>
          </div>
          <Link
            href="/manufacturing"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#7DB9FF] transition-colors hover:text-[#F5F7FA]"
          >
            <span>Explore Manufacturing &amp; QA</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* 6-Stage Selector */}
        <div className="mt-10 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {stages.map((stage, idx) => {
            const active = selected === idx;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setSelected(idx)}
                aria-pressed={active}
                className={cn(
                  "flex flex-col items-start border p-4 text-left transition-all duration-200",
                  active
                    ? "border-[#398BFF] bg-[#1A2635]"
                    : "border-[#C6CFDA]/10 bg-[#141D29]/80 hover:border-[#C6CFDA]/25 hover:bg-[#1A2635]/60"
                )}
              >
                <span
                  className={cn(
                    "font-mono text-xs font-semibold",
                    active ? "text-[#7DB9FF]" : "text-[#6E7B8D]"
                  )}
                >
                  {stage.step}
                </span>
                <span className="mt-1.5 font-display text-sm font-bold leading-snug text-[#F5F7FA]">
                  {stage.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Stage Split Showcase */}
        <div className="mt-6 overflow-hidden border border-[#C6CFDA]/12 bg-[#141D29]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.step}
              initial={prefersReducedMotion ? false : { opacity: 0.85, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0.8, y: -6 }}
              transition={{ duration: 0.22 }}
              className="grid lg:grid-cols-[0.92fr_1.08fr]"
            >
              <div className="relative aspect-[16/10] w-full bg-[#07090D] lg:aspect-auto lg:min-h-[300px]">
                <Image
                  src={current.image}
                  alt={`Illustrative visual representing ${current.title}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 46vw"
                  className="object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#141D29]/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#141D29]/80"
                  aria-hidden="true"
                />
              </div>

              <div className="flex flex-col justify-center p-7 sm:p-10">
                <div className="flex items-center gap-3">
                  <span className="bg-[#398BFF]/15 px-2.5 py-1 font-mono text-xs font-semibold text-[#7DB9FF]">
                    Stage {current.step}
                  </span>
                  <span className="text-xs text-[#A0AAB8]">
                    {current.statusNote}
                  </span>
                </div>

                <h3 className="display-title mt-4 text-2xl text-[#F5F7FA] sm:text-3xl">
                  {current.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#C6CFDA] sm:text-base">
                  {current.description}
                </p>

                <ul className="mt-6 grid gap-2.5 sm:grid-cols-3">
                  {current.checkpoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 border border-[#C6CFDA]/10 bg-[#0D131D] p-3 text-xs text-[#C6CFDA]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7DB9FF]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
