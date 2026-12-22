import Link from "next/link";
import {
  Layers,
  Cpu,
  Sparkles,
  ShieldCheck,
  ChevronsRight,
  ArrowRight,
} from "lucide-react";
import { Container } from "@/components/common/Container";

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Source",
    icon: Layers,
    text: "Quality-screened polymer resins and masterbatches from trusted vendors.",
  },
  {
    num: "02",
    title: "Mold",
    icon: Cpu,
    text: "Precision injection molding built around model-specific mounting geometry.",
  },
  {
    num: "03",
    title: "Finish",
    icon: Sparkles,
    text: "Dedicated PU paint shop coating for crisp gloss and surface consistency.",
  },
  {
    num: "04",
    title: "Deliver",
    icon: ShieldCheck,
    text: "Multi-stage visual inspection and protective packing for dispatch & export.",
  },
];

export function ManufacturingPreview() {
  return (
    <section className="border-b border-white/[0.08] bg-[#0E1420] py-20 lg:py-24">
      <Container>
        <div className="flex flex-col gap-4 border-b border-white/[0.1] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="display-title text-4xl text-[#F5F7FA] sm:text-5xl">
            Our Process
          </h2>
          <Link
            href="/manufacturing"
            className="inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-[0.16em] text-[#55B6FF] transition-colors hover:text-[#F5F7FA]"
          >
            <span>Full Manufacturing Workflow</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-4 lg:gap-4">
          {PROCESS_STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="relative flex items-start gap-5 lg:pr-8"
              >
                <Icon
                  className="mt-1 h-12 w-12 shrink-0 text-[#55B6FF]"
                  strokeWidth={1.4}
                  aria-hidden="true"
                />
                <div>
                  <span className="font-display text-4xl font-extrabold leading-none text-[#55B6FF]">
                    {step.num}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-extrabold uppercase tracking-[0.06em] text-[#F5F7FA]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#929EAE]">
                    {step.text}
                  </p>
                </div>

                {idx < PROCESS_STEPS.length - 1 && (
                  <ChevronsRight
                    className="absolute right-0 top-5 hidden h-6 w-6 text-white/25 lg:block"
                    aria-hidden="true"
                  />
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
