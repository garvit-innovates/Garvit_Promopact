import { ShieldCheck, ArrowRight } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/common/Button";

export function QualityBanner() {
  return (
    <section className="bg-gradient-to-r from-[#3285FF] via-[#459BFF] to-[#55B6FF] text-[#080B12]">
      <Container className="py-7">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4 sm:items-center">
            <ShieldCheck
              className="h-9 w-9 shrink-0 text-[#080B12]"
              strokeWidth={1.9}
              aria-hidden="true"
            />
            <div className="flex flex-col gap-1 lg:flex-row lg:items-center lg:gap-8">
              <h2 className="font-display text-3xl font-extrabold uppercase tracking-[0.04em] text-[#080B12] sm:text-4xl">
                Quality First. Always.
              </h2>
              <p className="max-w-xl text-sm font-medium leading-snug text-[#080B12]/90">
                &ldquo;{COMPANY_INFO.qualityMotto}&rdquo; — inspected at every
                stage from raw material intake to final protective packaging.
              </p>
            </div>
          </div>

          <Button
            href="/manufacturing"
            variant="dark"
            size="md"
            className="shrink-0 self-start lg:self-auto"
          >
            <span>Our Quality Process</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </Container>
    </section>
  );
}
