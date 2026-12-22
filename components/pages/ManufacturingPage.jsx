import Image from "next/image";
import {
  ShieldCheck,
  Info,
  ArrowRight,
  Cpu,
  Sparkles,
  PackageCheck,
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
        title="Engineered workflow from intake to inspection."
        description="Our manufacturing approach centres on repeatable injection molding, a dedicated PU paint shop for uniform surface finish, and stage-wise quality supervision."
        backgroundImage="/images/manufacturing-paintshop.jpg"
        backgroundAlt="Illustrative automated automotive PU spray painting booth"
      />

      <section className="bg-[#0F1215] py-16 lg:py-24">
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
                label: "Quality Assurance",
                caption:
                  "Stage-wise visual and fitment checks prior to protective packaging.",
                icon: PackageCheck,
              },
            ].map((card, idx) => {
              const Icon = card.icon;
              return (
                <AnimatedSection key={card.label} delay={idx * 0.06}>
                  <div className="group h-full overflow-hidden border border-white/[0.12] bg-[#15191E]">
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08]">
                      <Image
                        src={card.src}
                        alt={card.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 font-display text-lg font-extrabold uppercase tracking-[0.06em] text-[#B2DC24]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                        <span>{card.label}</span>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[#C8D0DC]">
                        {card.caption}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
          <p className="mt-4 text-xs text-[#6E7782]">
            Images above are illustrative industrial visuals representing core
            process categories; replace with official plant photography once
            supplied.
          </p>
        </Container>
      </section>

      <section className="border-t border-white/[0.08] bg-[#15191E] py-20 lg:py-28">
        <Container>
          <SectionHeading
            eyebrow="Production & QC Workflow"
            title="Six-stage manufacturing sequence."
            description="Every phase is monitored for durability, surface consistency, and readiness for tough everyday riding conditions."
          />

          <div className="relative mt-14">
            <div
              className="absolute bottom-0 left-[27px] top-0 hidden w-[2px] bg-gradient-to-b from-[#B2DC24] via-white/15 to-transparent sm:block"
              aria-hidden="true"
            />
            <div className="space-y-5">
              {COMPANY_INFO.manufacturingStages.map((stage, idx) => (
                <AnimatedSection key={stage.step} delay={idx * 0.05}>
                  <div className="relative grid gap-4 sm:grid-cols-[56px_1fr] sm:gap-8">
                    <div className="relative z-10 flex h-14 w-14 items-center justify-center border border-[#B2DC24]/50 bg-[#0F1215] font-display text-2xl font-extrabold text-[#B2DC24]">
                      {stage.step}
                    </div>
                    <div className="border border-white/[0.1] bg-[#1B2026] p-6 transition-colors hover:border-[#B2DC24]">
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <h3 className="font-display text-2xl font-extrabold uppercase tracking-[0.04em] text-[#F5F7F9]">
                          {stage.title}
                        </h3>
                        <span className="inline-flex w-fit items-center border border-white/10 bg-[#0F1215] px-3 py-1 text-[11px] text-[#9AA3AE]">
                          {stage.statusNote}
                        </span>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[#9AA3AE]">
                        {stage.description}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-white/[0.08] bg-[#0F1215] py-20 lg:py-24">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="border border-white/[0.12] bg-[#15191E] p-8">
              <div className="inline-flex h-11 w-11 items-center justify-center border border-[#B2DC24]/40 bg-[#B2DC24]/10 text-[#B2DC24]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="display-title mt-5 text-3xl text-[#F5F7F9]">
                Quality Policy Philosophy
              </h2>
              <blockquote className="mt-4 border-l-4 border-[#B2DC24] pl-4 font-display text-2xl font-bold uppercase leading-snug text-[#F5F7F9]">
                &ldquo;{COMPANY_INFO.qualityMotto}&rdquo;
              </blockquote>
              <p className="mt-4 text-sm leading-relaxed text-[#9AA3AE]">
                Dedicated quality control personnel supervise production stages
                spanning raw material intake, molding integrity, polyurethane
                surface coating, and final dispatch preparation.
              </p>
            </div>

            <div className="flex flex-col justify-between border border-[#B2DC24]/30 bg-[#1B2026] p-8">
              <div>
                <div className="flex items-center gap-2 font-display text-sm font-extrabold uppercase tracking-[0.18em] text-[#B2DC24]">
                  <Info className="h-4 w-4" aria-hidden="true" />
                  <span>Certifications Notice</span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#C8D0DC]">
                  {COMPANY_INFO.certificationsNotice}
                </p>
                <div className="mt-5 border border-dashed border-white/15 bg-[#0F1215]/70 p-4 text-xs text-[#9AA3AE]">
                  Editable fields pending client input: Machine tonnage range,
                  paint-shop booth specifications, test lab instruments, and
                  verified quality certificates.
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
