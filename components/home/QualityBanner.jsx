import { ShieldCheck, ArrowRight } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/common/Button";

export function QualityBanner() {
  return (
    <section className="relative overflow-hidden border-b border-[#C6CFDA]/12 bg-gradient-to-r from-[#0D131D] via-[#141D29] to-[#0D131D]">
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-1.5 bg-[#398BFF]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-[#398BFF]/[0.12] blur-[90px]"
        aria-hidden="true"
      />
      <Container className="relative py-12 lg:py-14">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4 sm:items-center">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-[#398BFF]/40 bg-[#398BFF]/10 text-[#7DB9FF]">
              <ShieldCheck className="h-7 w-7" strokeWidth={1.7} aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7DB9FF]">
                Quality Commitment
              </p>
              <h2 className="display-title mt-1 text-2xl text-[#F5F7FA] sm:text-3xl">
                Quality First. Always.
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#A0AAB8]">
                {COMPANY_INFO.qualityMotto} Every phase — from raw resin intake
                to final protective dispatch — undergoes dedicated inspection.
              </p>
            </div>
          </div>

          <Button
            href="/manufacturing"
            variant="primary"
            size="md"
            className="shrink-0 self-start lg:self-auto"
          >
            <span>Our Quality Standards</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </Container>
    </section>
  );
}
