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
        title="Built on decades of focused component craftsmanship."
        description="Originating in 1988 in Delhi as Sagar Scooter Syndicate, Poonam Industries evolved from an automotive parts distribution house into a dedicated manufacturer and exporter of plastic painted body components for motorcycles and scooters."
        backgroundImage="/images/bg-about-heritage.jpg"
        backgroundAlt="Illustrative dark architectural manufacturing facility interior"
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/products" variant="primary" size="md">
            <span>Explore Our Products</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button href="/manufacturing" variant="secondary" size="md">
            <span>Manufacturing &amp; Quality</span>
          </Button>
        </div>
      </PageHero>

      <section className="bg-[#0F1215] py-20 lg:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Company Background"
                title="From Sagar Scooter Syndicate (1988) to Poonam Industries."
                description="Our journey reflects steady specialization in plastic body parts that serve everyday commuter two-wheelers across India and export markets."
              />
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#9AA3AE] sm:text-base">
                <p>
                  Originally established in{" "}
                  <strong className="font-semibold text-[#F5F7F9]">1988</strong>{" "}
                  under the name{" "}
                  <strong className="font-semibold text-[#F5F7F9]">
                    Sagar Scooter Syndicate
                  </strong>{" "}
                  in Delhi, the enterprise began as a two-wheeler automotive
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

              <div className="mt-6 flex items-start gap-3 border border-white/[0.1] bg-[#15191E] p-4 text-xs leading-relaxed text-[#9AA3AE]">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#B2DC24]"
                  aria-hidden="true"
                />
                <span>
                  <strong className="text-[#C8D0DC]">
                    Editable Profile Placeholder:
                  </strong>{" "}
                  Insert verified milestone timeline entries, leadership names,
                  total plant floor area, employee count, and export country
                  list in <code className="text-[#C8D0DC]">data/company.js</code>{" "}
                  once confirmed. Unverified figures are intentionally omitted.
                </span>
              </div>
            </div>

            <AnimatedSection>
              <div className="overflow-hidden border border-white/15 bg-[#1B2026] shadow-luxury">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/about-factory.jpg"
                    alt="Illustrative engineering toolroom and precision mold environment"
                    fill
                    sizes="(max-width: 1024px) 100vw, 46vw"
                    className="object-cover"
                  />
                </div>
                <div className="border-t border-white/[0.1] px-5 py-3 text-[11px] text-[#9AA3AE]">
                  Illustrative facility visual — replace with official Poonam
                  Industries plant photography.
                </div>
              </div>
            </AnimatedSection>
          </div>
        </Container>
      </section>

      <section className="border-t border-white/[0.08] bg-[#15191E] py-20 lg:py-24">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            <AnimatedSection>
              <div className="h-full border border-white/[0.12] bg-[#1B2026] p-8">
                <div className="inline-flex h-11 w-11 items-center justify-center border border-[#B2DC24]/40 bg-[#B2DC24]/10 text-[#B2DC24]">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="display-title mt-5 text-3xl text-[#F5F7F9]">
                  Our Mission
                </h2>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#C8D0DC]">
                  {COMPANY_INFO.mission.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#B2DC24]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.08}>
              <div className="h-full border border-white/[0.12] bg-[#1B2026] p-8">
                <div className="inline-flex h-11 w-11 items-center justify-center border border-[#B2DC24]/40 bg-[#B2DC24]/10 text-[#B2DC24]">
                  <Eye className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="display-title mt-5 text-3xl text-[#F5F7F9]">
                  Our Vision
                </h2>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#C8D0DC]">
                  {COMPANY_INFO.vision.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#B2DC24]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          </div>
        </Container>
      </section>

      <section className="border-t border-white/[0.08] bg-[#0F1215] py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Values & Commitment"
            title="Guided by quality-first principles."
            description={`"${COMPANY_INFO.qualityMotto}"`}
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COMPANY_INFO.values.map((value, idx) => (
              <AnimatedSection key={value.title} delay={idx * 0.05}>
                <div className="h-full border border-white/[0.1] bg-[#15191E] p-6">
                  <ShieldCheck
                    className="h-6 w-6 text-[#B2DC24]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 font-display text-xl font-extrabold uppercase tracking-[0.04em] text-[#F5F7F9]">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#9AA3AE]">
                    {value.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <div className="mt-14 border border-white/[0.1] bg-[#15191E] p-6 sm:p-8">
            <h2 className="display-title text-2xl text-[#F5F7F9] sm:text-3xl">
              Referenced Delhi Industrial Locations
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {COMPANY_INFO.contact.locations.map((loc) => (
                <div
                  key={loc.label}
                  className="border border-white/[0.08] bg-[#1B2026] p-5"
                >
                  <div className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-[0.14em] text-[#B2DC24]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>{loc.label}</span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#C8D0DC]">
                    {loc.address}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border border-[#B2DC24]/35 bg-[#1B2026] p-8">
            <div>
              <h2 className="display-title text-3xl text-[#F5F7F9]">
                Browse our six core product lines
              </h2>
              <p className="mt-2 text-sm text-[#9AA3AE]">
                Explore technical details, aftermarket fitment references, and
                enquiry options for each category.
              </p>
            </div>
            <Button href="/products" variant="primary" size="lg">
              <span>Explore Our Products</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
