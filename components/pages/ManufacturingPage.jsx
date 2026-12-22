import Image from "next/image";
import {
  ShieldCheck,
  Info,
  ArrowRight,
  Cpu,
  Sparkles,
  PackageCheck,
  CheckCircle2,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { PageHero } from "@/components/common/PageHero";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { Button } from "@/components/common/Button";

export function ManufacturingPage() {
  return (
    <>
      <PageHero
        eyebrow="Manufacturing & Quality"
        title="Engineered Workflow from Intake to Dispatch"
        description="Our manufacturing approach centres on repeatable injection molding, refined component finishing, a dedicated PU paint shop, and stage-wise quality supervision."
        backgroundImage="/images/manufacturing-paintshop.jpg"
        backgroundAlt="Illustrative automated automotive PU spray painting booth"
      />

      {/* Visual Capability Showcase */}
      <section className="bg-[#07090D] py-16 lg:py-24">
        <Container>
          <div className="grid gap-6 lg:grid-cols-3">
            {[
              {
                src: "/images/hero-manufacturing.jpg",
                alt: "Illustrative precision plastic injection molding floor",
                label: "Injection Molding",
                caption:
                  "Controlled molding workflows for visors, mudguards, panels, and housings.",
                icon: Cpu,
              },
              {
                src: "/images/manufacturing-paintshop.jpg",
                alt: "Illustrative automated automotive PU paint booth",
                label: "Dedicated PU Paint Shop",
                caption:
                  "Polyurethane surface finishing targeting consistent gloss and shade uniformity.",
                icon: Sparkles,
              },
              {
                src: "/images/manufacturing-qc.jpg",
                alt: "Illustrative precision quality inspection station",
                label: "Quality Inspection",
                caption:
                  "Stage-wise visual and fitment checks prior to protective packaging.",
                icon: PackageCheck,
              },
            ].map((card, idx) => {
              const Icon = card.icon;
              return (
                <AnimatedSection key={card.label} delay={idx * 0.06}>
                  <div className="group h-full overflow-hidden border border-[#C6CFDA]/12 bg-[#141D29]">
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#C6CFDA]/10">
                      <Image
                        src={card.src}
                        alt={card.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2.5 text-[#7DB9FF]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                        <span className="font-display text-lg font-bold text-[#F5F7FA]">
                          {card.label}
                        </span>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[#A0AAB8]">
                        {card.caption}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
          <p className="mt-4 text-xs text-[#6E7B8D]">
            Visuals illustrate core manufacturing stages: injection molding,
            dedicated PU painting, and stage-wise quality inspection.
          </p>
        </Container>
      </section>

      {/* 6-Stage Animated Manufacturing Timeline */}
      <section className="border-t border-[#C6CFDA]/10 bg-[#0D131D] py-20 lg:py-28">
        <Container>
          <SectionHeading
            eyebrow="Production Timeline"
            title="Six-Stage Manufacturing Process"
            description="Every phase is monitored for durability, surface consistency, and readiness for everyday riding conditions."
          />

          <div className="relative mt-14">
            <div
              className="absolute bottom-0 left-[27px] top-0 hidden w-[2px] bg-gradient-to-b from-[#398BFF] via-[#C6CFDA]/15 to-transparent sm:block"
              aria-hidden="true"
            />
            <div className="space-y-6">
              {COMPANY_INFO.manufacturingStages.map((stage, idx) => (
                <AnimatedSection key={stage.step} delay={idx * 0.04}>
                  <div className="relative grid gap-4 sm:grid-cols-[56px_1fr] sm:gap-8">
                    <div className="relative z-10 flex h-14 w-14 items-center justify-center border border-[#398BFF]/55 bg-[#07090D] font-mono text-lg font-semibold text-[#7DB9FF]">
                      {stage.step}
                    </div>
                    <div className="grid overflow-hidden border border-[#C6CFDA]/12 bg-[#141D29] transition-colors hover:border-[#398BFF]/60 md:grid-cols-[1fr_240px]">
                      <div className="p-6">
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                          <h3 className="font-display text-2xl font-bold text-[#F5F7FA]">
                            {stage.title}
                          </h3>
                          <span className="inline-flex w-fit items-center border border-[#C6CFDA]/15 bg-[#0D131D] px-3 py-1 text-[11px] font-medium text-[#7DB9FF]">
                            {stage.statusNote}
                          </span>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-[#A0AAB8]">
                          {stage.description}
                        </p>
                        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#C6CFDA]">
                          {stage.checkpoints.map((point) => (
                            <li key={point} className="inline-flex items-center gap-1.5">
                              <CheckCircle2
                                className="h-3.5 w-3.5 text-[#398BFF]"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="relative hidden aspect-[4/3] md:block md:aspect-auto">
                        <Image
                          src={stage.image}
                          alt={`Illustrative image for ${stage.title}`}
                          fill
                          sizes="240px"
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Quality Inspection & Transparent Documentation Notice */}
      <section className="border-t border-[#C6CFDA]/10 bg-[#07090D] py-20 lg:py-24">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="border border-[#C6CFDA]/12 bg-[#141D29] p-8">
              <div className="inline-flex h-11 w-11 items-center justify-center border border-[#398BFF]/40 bg-[#398BFF]/10 text-[#7DB9FF]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="display-title mt-5 text-3xl text-[#F5F7FA]">
                Quality Policy Philosophy
              </h2>
              <blockquote className="mt-4 border-l-4 border-[#398BFF] pl-4 font-display text-xl font-semibold leading-snug text-[#F5F7FA] sm:text-2xl">
                &ldquo;{COMPANY_INFO.qualityMotto}&rdquo;
              </blockquote>
              <p className="mt-4 text-sm leading-relaxed text-[#A0AAB8]">
                Dedicated quality control personnel supervise production stages
                spanning raw material intake, molding integrity, polyurethane
                surface coating, and final dispatch preparation.
              </p>
            </div>

            <div className="flex flex-col justify-between border border-[#398BFF]/30 bg-[#1A2635] p-8">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#7DB9FF]">
                  <Info className="h-4 w-4" aria-hidden="true" />
                  <span>Quality Documentation</span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#C6CFDA]">
                  {COMPANY_INFO.certificationsNotice}
                </p>
                <div className="mt-5 border border-[#C6CFDA]/12 bg-[#0D131D]/80 p-4 text-xs text-[#A0AAB8]">
                  Detailed equipment specifications, inspection checklists, and
                  quality documentation are shared directly with prospective
                  partners during enquiry.
                </div>
              </div>
              <div className="mt-6">
                <Button href="/contact" variant="primary" size="md">
                  <span>Discuss Requirements</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
