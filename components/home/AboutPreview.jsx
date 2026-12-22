import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { Button } from "@/components/common/Button";

const METRICS = [
  { value: "1988", label: "Founded in Delhi" },
  { value: "06", label: "Core Product Lines" },
  { value: "03", label: "Delhi Industrial Units" },
  { value: "PU PAINT", label: "Dedicated Finish Shop" },
  { value: "B2B", label: "Domestic & Export" },
];

export function AboutPreview() {
  return (
    <>
      {/* Bold Architectural Metrics Bar */}
      <section className="border-b border-white/[0.1] bg-[#080B12]">
        <Container className="py-12 lg:py-14">
          <div className="grid grid-cols-2 gap-y-8 divide-x-0 divide-white/[0.1] sm:grid-cols-3 lg:grid-cols-5 lg:divide-x">
            {METRICS.map((metric) => (
              <div
                key={metric.label}
                className="flex flex-col items-center px-4 text-center"
              >
                <span className="font-display text-4xl font-extrabold uppercase tracking-[0.02em] text-[#55B6FF] sm:text-5xl">
                  {metric.value}
                </span>
                <span className="mt-2 font-display text-xs font-bold uppercase tracking-[0.16em] text-[#F5F7FA]">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-[11px] text-[#6B7788]">
            Monthly production volume &amp; capacity figures intentionally held as
            editable placeholders in <code className="text-[#929EAE]">data/company.js</code>{" "}
            until verified.
          </p>
        </Container>
      </section>

      {/* Company Introduction Split */}
      <section
        id="company-intro"
        className="border-b border-white/[0.08] bg-[#0E1420] py-20 lg:py-24"
      >
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Company Profile"
                title="Built for aftermarket durability. Engineered in Delhi."
                description={COMPANY_INFO.summary}
              />

              <AnimatedSection delay={0.08} className="mt-7 space-y-5">
                <p className="text-sm leading-relaxed text-[#C8D0DC] sm:text-base">
                  Focused exclusively on plastic painted two-wheeler body parts
                  and lighting assemblies, Poonam Industries pairs disciplined
                  injection molding with in-house PU finishing for distributors
                  and export partners.
                </p>
                <div className="pt-2">
                  <Button href="/about" variant="secondary" size="md">
                    <span>Read Full Company Profile</span>
                    <ArrowRight className="h-4 w-4 text-[#55B6FF]" aria-hidden="true" />
                  </Button>
                </div>
              </AnimatedSection>
            </div>

            <AnimatedSection delay={0.1}>
              <div className="group relative overflow-hidden border border-white/15 bg-[#131C29] shadow-luxury">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src="/images/about-factory.jpg"
                    alt="Illustrative engineering floor and precision mold tooling facility"
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#080B12]/90 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                </div>
                <div className="border-t border-white/[0.1] bg-[#080B12]/90 px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-display text-sm font-bold uppercase tracking-[0.14em] text-[#55B6FF]">
                    Bawana &amp; Prahladpur · New Delhi
                  </span>
                  <span className="text-[11px] text-[#929EAE]">
                    Illustrative facility visual
                  </span>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </Container>
      </section>
    </>
  );
}
