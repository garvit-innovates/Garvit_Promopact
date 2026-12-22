import {
  Cpu,
  Sparkles,
  ShieldCheck,
  Compass,
  Globe2,
  Layers,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { AnimatedSection } from "@/components/common/AnimatedSection";

const ICON_MAP = {
  Cpu,
  Sparkles,
  ShieldCheck,
  Compass,
  Globe2,
  Layers,
};

export function WhyChooseUs() {
  return (
    <section className="relative border-t border-white/[0.06] bg-[#080B12] py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Why Choose Poonam Industries"
          title="Engineered around finish, reliability, and practical supply."
          description="Practical manufacturing fundamentals designed to support aftermarket distributors, service centres, and international spare-part buyers."
          align="center"
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {COMPANY_INFO.whyChooseUs.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || ShieldCheck;
            return (
              <AnimatedSection key={item.title} delay={idx * 0.05}>
                <div className="group h-full border border-white/[0.1] bg-[#0E1420] p-7 transition-colors duration-200 hover:border-[#3285FF]">
                  <div className="inline-flex h-11 w-11 items-center justify-center border border-[#3285FF]/35 bg-[#3285FF]/10 text-[#55B6FF]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-extrabold uppercase tracking-[0.04em] text-[#F5F7FA]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#929EAE]">
                    {item.description}
                  </p>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
