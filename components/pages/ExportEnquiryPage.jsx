import { Globe2, PackageCheck, FileCheck2, Info } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { PageHero } from "@/components/common/PageHero";
import { Container } from "@/components/common/Container";
import { ExportEnquiryForm } from "@/components/forms/ExportEnquiryForm";

export function ExportEnquiryPage({ initialProduct = "" }) {
  return (
    <>
      <PageHero
        eyebrow="Global Procurement"
        title="International export enquiry desk."
        description="Submit your destination country, preferred product line, and estimated volume. Our backend validates and records every export submission cleanly with a tracking reference ID."
        backgroundImage="/images/bg-export-logistics.jpg"
        backgroundAlt="Illustrative dark industrial dispatch and export logistics bay"
      />

      <section className="relative overflow-hidden bg-[#0F1215] py-14 lg:py-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.08]"
          aria-hidden="true"
          style={{
            backgroundImage: "url('/images/bg-export-logistics.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <Container className="relative z-10">
          <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
            <div className="space-y-5">
              {[
                {
                  icon: Globe2,
                  title: "Dedicated Export Routing",
                  text: "Separate export intake endpoint (/api/export-enquiry) tailored for international importers and spare-parts distributors.",
                },
                {
                  icon: PackageCheck,
                  title: "Protective Freight Packing",
                  text: "Components are prepared with surface-protective packaging suitable for transit across bulk orders.",
                },
                {
                  icon: FileCheck2,
                  title: "Structured Reference Tracking",
                  text: "Every validated submission receives a unique server-generated EXP reference ID for clear follow-up.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="border border-white/[0.12] bg-[#15191E] p-6"
                  >
                    <div className="flex h-10 w-10 items-center justify-center border border-[#B2DC24]/35 bg-[#B2DC24]/10 text-[#B2DC24]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h2 className="mt-4 font-display text-xl font-extrabold uppercase tracking-[0.04em] text-[#F5F7F9]">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#9AA3AE]">
                      {item.text}
                    </p>
                  </div>
                );
              })}

              <div className="flex items-start gap-3 border border-white/[0.1] bg-[#1B2026] p-4 text-xs leading-relaxed text-[#9AA3AE]">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#B2DC24]"
                  aria-hidden="true"
                />
                <span>{COMPANY_INFO.contact.exportNote}</span>
              </div>
            </div>

            <ExportEnquiryForm initialProduct={initialProduct} />
          </div>
        </Container>
      </section>
    </>
  );
}
