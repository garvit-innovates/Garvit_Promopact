import Link from "next/link";
import { MapPin, Clock, Globe2, ArrowRight, ShieldCheck } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { PageHero } from "@/components/common/PageHero";
import { Container } from "@/components/common/Container";
import { ContactForm } from "@/components/forms/ContactForm";

export function ContactPage({ initialSubject = "", initialProduct = "" }) {
  return (
    <>
      <PageHero
        eyebrow="Contact & Business Enquiry"
        title="Discuss Your Component & Supply Requirements"
        description="Submit your business enquiry through our validated form below. Direct phone numbers, emails, and facility details are shared directly in response to formal enquiries."
        backgroundImage="/images/bg-about-heritage.jpg"
        backgroundAlt="Illustrative dark industrial facility background"
      />

      <section className="relative overflow-hidden bg-[#07090D] py-14 lg:py-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          aria-hidden="true"
          style={{
            backgroundImage: "url('/images/bg-brands-contours.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <Container className="relative z-10">
          <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
            <div className="space-y-6">
              <div className="border border-[#C6CFDA]/12 bg-[#0D131D] p-6 sm:p-7">
                <h2 className="display-title text-2xl text-[#F5F7FA]">
                  Direct Enquiry Channels
                </h2>

                <div className="mt-6 space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#398BFF]/35 bg-[#398BFF]/10 text-[#7DB9FF]">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A0AAB8]">
                        Region
                      </p>
                      <p className="mt-1 text-[#F5F7FA]">
                        {COMPANY_INFO.contact.regionLabel}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#398BFF]/35 bg-[#398BFF]/10 text-[#7DB9FF]">
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A0AAB8]">
                        Direct Contact Details
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#C6CFDA]">
                        {COMPANY_INFO.contact.directChannelNote}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#398BFF]/35 bg-[#398BFF]/10 text-[#7DB9FF]">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A0AAB8]">
                        Business Hours
                      </p>
                      <p className="mt-1 text-xs text-[#C6CFDA]">
                        {COMPANY_INFO.contact.officeHours}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border border-[#C6CFDA]/12 bg-[#0D131D] p-6 sm:p-7">
                <h2 className="display-title text-xl text-[#F5F7FA]">
                  Operational Coverage
                </h2>
                <div className="mt-5 space-y-3">
                  {COMPANY_INFO.contact.facilitiesSummary.map((item) => (
                    <div
                      key={item.label}
                      className="border border-[#C6CFDA]/10 bg-[#141D29] p-4"
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7DB9FF]">
                        {item.label}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#A0AAB8]">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                href="/export-enquiry"
                className="group flex items-center justify-between border border-[#398BFF]/40 bg-[#1A2635] p-5 transition-colors hover:border-[#7DB9FF]"
              >
                <div className="flex items-center gap-3.5">
                  <Globe2 className="h-5 w-5 text-[#7DB9FF]" aria-hidden="true" />
                  <div>
                    <p className="font-display text-base font-bold text-[#F5F7FA]">
                      International Export Supply?
                    </p>
                    <p className="text-xs text-[#A0AAB8]">
                      Open our dedicated Export Enquiry desk.
                    </p>
                  </div>
                </div>
                <ArrowRight
                  className="h-4 w-4 text-[#7DB9FF] transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <ContactForm
              initialSubject={initialSubject}
              initialProduct={initialProduct}
            />
          </div>
        </Container>
      </section>
    </>
  );
}
