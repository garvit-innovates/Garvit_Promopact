import Link from "next/link";
import { Cpu, Sparkles, ShieldCheck, Layers, Globe2 } from "lucide-react";
import { Container } from "@/components/common/Container";

const CAPABILITIES = [
  {
    icon: Cpu,
    title: "Injection Molding",
    text: "Controlled molding cycles for visors, fenders, panels, and housings.",
    href: "/manufacturing",
  },
  {
    icon: Sparkles,
    title: "PU Paint Shop",
    text: "Dedicated polyurethane coating for uniform gloss and finish life.",
    href: "/manufacturing",
  },
  {
    icon: Layers,
    title: "Six Core Lines",
    text: "Visors, mudguards, side panels, tail panels, headlights & indicators.",
    href: "/products",
  },
  {
    icon: ShieldCheck,
    title: "Quality Control",
    text: "Stage-wise inspection from raw resin intake to final packing.",
    href: "/manufacturing",
  },
  {
    icon: Globe2,
    title: "Export Supply",
    text: "Structured bulk enquiry desk for global spare-part buyers.",
    href: "/export-enquiry",
  },
];

export function CapabilitiesStrip() {
  return (
    <section className="border-y border-white/[0.1] bg-[#15191E]">
      <Container>
        <div className="grid items-stretch lg:grid-cols-[235px_1fr]">
          <div className="flex items-center border-b border-white/[0.1] py-7 lg:border-b-0 lg:border-r lg:pr-8">
            <h2 className="display-title text-2xl text-[#F5F7F9] sm:text-[1.75rem]">
              Industrial
              <br />
              Capabilities
            </h2>
          </div>

          <div className="grid grid-cols-1 divide-y divide-white/[0.08] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <Link
                  key={cap.title}
                  href={cap.href}
                  className="group flex flex-col gap-3 px-0 py-7 transition-colors hover:bg-white/[0.03] sm:px-5"
                >
                  <Icon
                    className="h-9 w-9 text-[#B2DC24] transition-transform duration-200 group-hover:-translate-y-0.5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <h3 className="min-h-[2.4rem] font-display text-sm font-bold uppercase leading-tight tracking-[0.06em] text-[#F5F7F9] lg:min-h-0 lg:whitespace-nowrap lg:text-[13px]">
                    {cap.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#9AA3AE]">
                    {cap.text}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
