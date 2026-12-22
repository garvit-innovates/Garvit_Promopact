import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { AnimatedCounter } from "@/components/common/AnimatedCounter";
import { Button } from "@/components/common/Button";

export function AboutPreview() {
  return (
    <section
      id="company-intro"
      className="border-b border-[#C6CFDA]/10 bg-[#0D131D]"
    >
      {/* Company Introduction Split */}
      <Container className="py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Company Introduction"
              title="Dedicated Two-Wheeler Component Manufacturing Since 1988"
              description={COMPANY_INFO.summary}
            />
            <AnimatedSection delay={0.08} className="mt-7 flex flex-wrap gap-3">
              <Button href="/about" variant="primary" size="md">
                <span>About Poonam Industries</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/manufacturing" variant="secondary" size="md">
                <span>Manufacturing &amp; QA</span>
              </Button>
            </AnimatedSection>
          </div>

          <AnimatedSection delay={0.1}>
            <div className="group overflow-hidden border border-[#C6CFDA]/15 bg-[#141D29] shadow-luxury">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src="/images/about-factory.jpg"
                  alt="Illustrative engineering floor and precision mold tooling facility"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#C6CFDA]/10 bg-[#07090D] px-5 py-3">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7DB9FF]">
                  {COMPANY_INFO.region}
                </span>
                <span className="text-[11px] text-[#A0AAB8]">
                  Illustrative facility visual
                </span>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Clean Key Facts Strip */}
        <div className="mt-16 grid grid-cols-2 gap-y-8 divide-x-0 divide-[#C6CFDA]/12 border-t border-[#C6CFDA]/10 pt-12 sm:grid-cols-4 sm:divide-x">
          <div className="flex flex-col items-center px-4 text-center">
            <span className="font-display text-4xl font-extrabold leading-none text-[#7DB9FF] sm:text-5xl">
              <AnimatedCounter target={1988} />
            </span>
            <span className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-[#C6CFDA]">
              Origin Year
            </span>
          </div>

          <div className="flex flex-col items-center px-4 text-center">
            <span className="font-display text-4xl font-extrabold leading-none text-[#7DB9FF] sm:text-5xl">
              <AnimatedCounter target={6} pad={2} />
            </span>
            <span className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-[#C6CFDA]">
              Product Categories
            </span>
          </div>

          <div className="flex flex-col items-center px-4 text-center">
            <span className="font-display text-4xl font-extrabold leading-none text-[#7DB9FF] sm:text-5xl">
              PU
            </span>
            <span className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-[#C6CFDA]">
              Dedicated Paint Shop
            </span>
          </div>

          <div className="flex flex-col items-center px-4 text-center">
            <span className="font-display text-4xl font-extrabold leading-none text-[#7DB9FF] sm:text-5xl">
              B2B
            </span>
            <span className="mt-2 text-xs font-medium uppercase tracking-[0.14em] text-[#C6CFDA]">
              Domestic &amp; Export
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
