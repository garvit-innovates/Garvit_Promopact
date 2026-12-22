import Link from "next/link";
import { MapPin, Phone, Mail, Clock, Globe2, ArrowRight } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { PageHero } from "@/components/common/PageHero";
import { Container } from "@/components/common/Container";
import { ContactForm } from "@/components/forms/ContactForm";

export function ContactPage({ initialSubject = "", initialProduct = "" }) {
  return (
    <>
      <PageHero
        eyebrow="Contact & Business Enquiry"
        title="Discuss your component & supply requirements."
        description="Connect directly with our Delhi team via the validated business enquiry form below, or reach any of our referenced industrial facilities."
      />

      <section className="bg-[#080B12] py-14 lg:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
            <div className="space-y-6">
              <div className="border border-white/[0.12] bg-[#0E1420] p-6 sm:p-7">
                <h2 className="display-title text-2xl text-[#F5F7FA]">
                  Direct Contact Details
                </h2>

                <div className="mt-6 space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#3285FF]/35 bg-[#3285FF]/10 text-[#55B6FF]">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[#929EAE]">
                        Phone
                      </p>
                      <div className="mt-1 flex flex-col gap-1">
                        {COMPANY_INFO.contact.phones.map((phone) => (
                          <a
                            key={phone}
                            href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                            className="text-[#F5F7FA] transition-colors hover:text-[#55B6FF]"
                          >
                            {phone}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#3285FF]/35 bg-[#3285FF]/10 text-[#55B6FF]">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[#929EAE]">
                        Email
                      </p>
                      <a
                        href={`mailto:${COMPANY_INFO.contact.email}`}
                        className="mt-1 block break-all text-[#F5F7FA] transition-colors hover:text-[#55B6FF]"
                      >
                        {COMPANY_INFO.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#3285FF]/35 bg-[#3285FF]/10 text-[#55B6FF]">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[#929EAE]">
                        Business Hours
                      </p>
                      <p className="mt-1 text-xs italic text-[#929EAE]">
                        {COMPANY_INFO.contact.officeHours}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border border-white/[0.12] bg-[#0E1420] p-6 sm:p-7">
                <h2 className="display-title text-xl text-[#F5F7FA]">
                  Delhi Facilities
                </h2>
                <div className="mt-5 space-y-3">
                  {COMPANY_INFO.contact.locations.map((loc) => (
                    <div
                      key={loc.label}
                      className="flex items-start gap-3 border border-white/[0.08] bg-[#131C29] p-4"
                    >
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#55B6FF]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#F5F7FA]">
                          {loc.label}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#929EAE]">
                          {loc.address}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                href="/export-enquiry"
                className="group flex items-center justify-between border border-[#3285FF]/40 bg-[#131C29] p-5 transition-colors hover:border-[#55B6FF]"
              >
                <div className="flex items-center gap-3.5">
                  <Globe2 className="h-5 w-5 text-[#55B6FF]" aria-hidden="true" />
                  <div>
                    <p className="font-display text-base font-extrabold uppercase tracking-[0.06em] text-[#F5F7FA]">
                      International Export Supply?
                    </p>
                    <p className="text-xs text-[#929EAE]">
                      Open our dedicated Export Enquiry desk.
                    </p>
                  </div>
                </div>
                <ArrowRight
                  className="h-4 w-4 text-[#55B6FF] transition-transform group-hover:translate-x-1"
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
