import Image from "next/image";
import {
  ArrowRight,
  Target,
  Eye,
  ShieldCheck,
  Info,
  MapPin,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { PageHero } from "@/components/common/PageHero";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { Button } from "@/components/common/Button";

export function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Poonam Industries"
        title="Decades of Focused Component Craftsmanship"
        description="Originating in 1988 in New Delhi as Sagar Scooter Syndicate, Poonam Industries evolved from an automotive parts distribution house into a dedicated manufacturer and exporter of plastic painted body components for motorcycles and scooters."
        backgroundImage="/images/bg-about-heritage.jpg"
        backgroundAlt="Illustrative dark architectural manufacturing facility interior"
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/products" variant="primary" size="md">
            <span>Explore Products</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button href="/manufacturing" variant="secondary" size="md">
            <span>Manufacturing &amp; Quality</span>
          </Button>
        </div>
      </PageHero>

      <section className="bg-[#07090D] py-20 lg:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Company Background"
                title="From Sagar Scooter Syndicate (1988) to Poonam Industries"
                description="Our journey reflects steady specialization in plastic body parts that serve everyday commuter two-wheelers across India and export markets."
              />
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#A0AAB8] sm:text-base">
                <p>
                  Originally established in{" "}
                  <strong className="font-semibold text-[#F5F7FA]">1988</strong>{" "}
                  under the name{" "}
                  <strong className="font-semibold text-[#F5F7FA]">
                    Sagar Scooter Syndicate
                  </strong>{" "}
                  in New Delhi, the enterprise began as a two-wheeler automotive
                  parts distribution house before expanding into manufacturing
                  under Poonam Industries.
                </p>
                <p>
                  Today, Poonam Industries focuses on six core component lines:
                  headlight visors, mudguards, side panels, tail panels,
                  headlight assemblies, and turn indicators — produced through
                  injection molding and finished inside a dedicated PU paint
                  shop.
                </p>
              </div>

              <div className="mt-6 flex items-start gap-3 border border-[#C6CFDA]/12 bg-[#0D131D] p-4 text-xs leading-relaxed text-[#A0AAB8]">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#7DB9FF]"
                  aria-hidden="true"
                />
                <span>
                  Additional facility specifications, production volumes, and
                  verified corporate profile sheets are shared upon formal
                  business enquiry.
                </span>
              </div>
            </div>

            <AnimatedSection>
              <div className="overflow-hidden border border-[#C6CFDA]/15 bg-[#141D29] shadow-luxury">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/about-factory.jpg"
                    alt="Illustrative engineering toolroom and precision mold environment"
                    fill
                    sizes="(max-width: 1024px) 100vw, 46vw"
                    className="object-cover"
                  />
                </div>
                <div className="border-t border-[#C6CFDA]/10 px-5 py-3 text-[11px] text-[#A0AAB8]">
                  Precision molding &amp; finishing focus · {COMPANY_INFO.region}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </Container>
      </section>

      <section className="border-t border-[#C6CFDA]/10 bg-[#0D131D] py-20 lg:py-24">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            <AnimatedSection>
              <div className="h-full border border-[#C6CFDA]/12 bg-[#141D29] p-8">
                <div className="inline-flex h-11 w-11 items-center justify-center border border-[#398BFF]/40 bg-[#398BFF]/10 text-[#7DB9FF]">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="display-title mt-5 text-3xl text-[#F5F7FA]">
                  Our Mission
                </h2>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#C6CFDA]">
                  {COMPANY_INFO.mission.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#7DB9FF]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.08}>
              <div className="h-full border border-[#C6CFDA]/12 bg-[#141D29] p-8">
                <div className="inline-flex h-11 w-11 items-center justify-center border border-[#7DB9FF]/40 bg-[#398BFF]/10 text-[#7DB9FF]">
                  <Eye className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="display-title mt-5 text-3xl text-[#F5F7FA]">
                  Our Vision
                </h2>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#C6CFDA]">
                  {COMPANY_INFO.vision.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#398BFF]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          </div>
        </Container>
      </section>

      <section className="border-t border-[#C6CFDA]/10 bg-[#07090D] py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Values & Commitment"
            title="Guided by Quality-First Principles"
            description={`"${COMPANY_INFO.qualityMotto}"`}
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COMPANY_INFO.values.map((value, idx) => (
              <AnimatedSection key={value.title} delay={idx * 0.05}>
                <div className="h-full border border-[#C6CFDA]/12 bg-[#141D29] p-6">
                  <ShieldCheck
                    className="h-6 w-6 text-[#7DB9FF]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 font-display text-lg font-bold text-[#F5F7FA]">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#A0AAB8]">
                    {value.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <div className="mt-14 border border-[#C6CFDA]/12 bg-[#0D131D] p-6 sm:p-8">
            <h2 className="display-title text-2xl text-[#F5F7FA] sm:text-3xl">
              Operational Focus
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {COMPANY_INFO.contact.facilitiesSummary.map((item) => (
                <div
                  key={item.label}
                  className="border border-[#C6CFDA]/10 bg-[#141D29] p-5"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#7DB9FF]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>{item.label}</span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#C6CFDA]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border border-[#398BFF]/35 bg-[#141D29] p-8">
            <div>
              <h2 className="display-title text-3xl text-[#F5F7FA]">
                Browse Our Six Core Product Lines
              </h2>
              <p className="mt-2 text-sm text-[#A0AAB8]">
                Explore product galleries, aftermarket fitment references, and
                enquiry options for each category.
              </p>
            </div>
            <Button href="/products" variant="primary" size="lg">
              <span>Explore Products</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
