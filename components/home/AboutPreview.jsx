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
    <>
      {/* Exact Summit-style 5-Column Bold Metrics Bar with Scroll Counters */}
      <section className="border-b border-white/[0.1] bg-[#0F1215]">
        <Container className="py-12 lg:py-14">
          <div className="grid grid-cols-2 gap-y-8 divide-x-0 divide-white/[0.12] sm:grid-cols-3 lg:grid-cols-5 lg:divide-x">
            <div className="flex flex-col items-center px-4 text-center">
              <span className="font-display text-5xl font-extrabold leading-none text-[#B2DC24] sm:text-[3.4rem]">
                <AnimatedCounter target={1988} />
              </span>
              <span className="mt-2 font-display text-xs font-bold uppercase tracking-[0.16em] text-[#F5F7F9]">
                Founded in Delhi
              </span>
            </div>

            <div className="flex flex-col items-center px-4 text-center">
              <span className="font-display text-5xl font-extrabold leading-none text-[#B2DC24] sm:text-[3.4rem]">
                <AnimatedCounter target={6} pad={2} />
              </span>
              <span className="mt-2 font-display text-xs font-bold uppercase tracking-[0.16em] text-[#F5F7F9]">
                Product Families
              </span>
            </div>

            <div className="flex flex-col items-center px-4 text-center">
              <span className="font-display text-5xl font-extrabold leading-none text-[#B2DC24] sm:text-[3.4rem]">
                <AnimatedCounter target={3} pad={2} />
              </span>
              <span className="mt-2 font-display text-xs font-bold uppercase tracking-[0.16em] text-[#F5F7F9]">
                Delhi Facilities
              </span>
            </div>

            <div className="flex flex-col items-center px-4 text-center">
              <span className="font-display text-5xl font-extrabold leading-none text-[#B2DC24] sm:text-[3.4rem]">
                PU
              </span>
              <span className="mt-2 font-display text-xs font-bold uppercase tracking-[0.16em] text-[#F5F7F9]">
                In-House Paint Shop
              </span>
            </div>

            <div className="col-span-2 flex flex-col items-center px-4 text-center sm:col-span-1">
              <span className="font-display text-5xl font-extrabold leading-none text-[#B2DC24] sm:text-[3.4rem]">
                <AnimatedCounter target={100} suffix="%" />
              </span>
              <span className="mt-2 font-display text-xs font-bold uppercase tracking-[0.16em] text-[#F5F7F9]">
                Quality Commitment
              </span>
            </div>
          </div>
          <p className="mt-5 text-center text-[11px] text-[#6E7782]">
            Monthly output capacity figures intentionally held as editable
            placeholders in <code className="text-[#9AA3AE]">data/company.js</code>{" "}
            until verified.
          </p>
        </Container>
      </section>

      {/* Company Introduction Split */}
      <section
        id="company-intro"
        className="border-b border-white/[0.1] bg-[#15191E] py-16 lg:py-20"
      >
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Company Profile"
                title="Built for aftermarket durability. Engineered in Delhi."
                description={COMPANY_INFO.summary}
              />
              <AnimatedSection delay={0.08} className="mt-6">
                <Button href="/about" variant="secondary" size="md">
                  <span>Read Full Company Profile</span>
                  <ArrowRight className="h-4 w-4 text-[#B2DC24]" aria-hidden="true" />
                </Button>
              </AnimatedSection>
            </div>

            <AnimatedSection delay={0.1}>
              <div className="group overflow-hidden border border-white/15 bg-[#1B2026] shadow-luxury">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src="/images/about-factory.jpg"
                    alt="Illustrative engineering floor and precision mold tooling facility"
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.1] bg-[#0F1215] px-5 py-3">
                  <span className="font-display text-sm font-extrabold uppercase tracking-[0.14em] text-[#B2DC24]">
                    Bawana &amp; Prahladpur · New Delhi
                  </span>
                  <span className="text-[11px] text-[#9AA3AE]">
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
