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
    <section className="relative overflow-hidden border-b border-white/[0.1] bg-[#07090D] py-20 lg:py-24">
      {/* Subtle Reflective Fairing Contour Backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.11]"
        aria-hidden="true"
        style={{
          backgroundImage: "url('/images/bg-brands-contours.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#07090D] via-transparent to-[#07090D]"
        aria-hidden="true"
      />
      <Container className="relative z-10">
        <div className="border-b border-white/[0.1] pb-6">
          <SectionHeading
            eyebrow="Why Choose Poonam Industries"
            title="Built around finish, fitment & reliability."
            description="Practical manufacturing fundamentals designed to support aftermarket distributors, workshops, and export buyers."
          />
        </div>

        <div className="grid border-l border-white/[0.08] sm:grid-cols-2 lg:grid-cols-3">
          {COMPANY_INFO.whyChooseUs.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || ShieldCheck;
            return (
              <div
                key={item.title}
                className="group relative border-b border-r border-white/[0.08] bg-[#0D131D] p-8 transition-colors duration-200 hover:bg-[#141D29]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[#398BFF] transition-transform duration-300 group-hover:scale-x-100"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-5 top-3 font-display text-6xl font-extrabold leading-none text-white/[0.04] transition-colors group-hover:text-[#398BFF]/15"
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <Icon
                  className="h-8 w-8 text-[#398BFF]"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <h3 className="mt-5 font-display text-xl font-bold tracking-[-0.015em] text-[#F5F7FA]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A0AAB8]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
