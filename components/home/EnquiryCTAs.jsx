import Image from "next/image";
import { ArrowRight, Building2, Globe2 } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/common/Button";

export function EnquiryCTAs() {
  return (
    <section className="border-b border-[#C6CFDA]/10 bg-[#0D131D] py-20 lg:py-24">
      <Container>
        <div className="grid gap-6 lg:grid-cols-2">
          {/* 9. Business Enquiry */}
          <div className="group relative flex h-full flex-col justify-between overflow-hidden border border-[#C6CFDA]/15 bg-[#141D29] p-8 sm:p-10">
            <Image
              src="/images/bg-about-heritage.jpg"
              alt="Illustrative dark industrial facility background"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover opacity-[0.16] transition-transform duration-700 group-hover:scale-105"
            />
            <div className="relative z-10">
              <div className="inline-flex h-11 w-11 items-center justify-center border border-[#398BFF]/40 bg-[#398BFF]/10 text-[#7DB9FF]">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#7DB9FF]">
                Domestic Supply
              </p>
              <h2 className="display-title mt-2 text-3xl text-[#F5F7FA]">
                Business Enquiry
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#C6CFDA]">
                Connect with our team for wholesale distribution, model-specific
                component availability, and colour-matched supply discussions.
              </p>
            </div>
            <div className="relative z-10 mt-8">
              <Button href="/contact" variant="primary" size="md">
                <span>Submit Business Enquiry</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          {/* 10. Export Enquiry */}
          <div className="group relative flex h-full flex-col justify-between overflow-hidden border border-[#398BFF]/35 bg-[#1A2635] p-8 sm:p-10">
            <Image
              src="/images/bg-export-logistics.jpg"
              alt="Illustrative industrial dispatch and export logistics bay"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover opacity-[0.2] transition-transform duration-700 group-hover:scale-105"
            />
            <div className="relative z-10">
              <div className="inline-flex h-11 w-11 items-center justify-center border border-[#7DB9FF]/45 bg-[#398BFF]/15 text-[#7DB9FF]">
                <Globe2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#7DB9FF]">
                Global Procurement
              </p>
              <h2 className="display-title mt-2 text-3xl text-[#F5F7FA]">
                Export Enquiry
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#C6CFDA]">
                Sourcing painted two-wheeler body components outside India?
                Share your destination country, product line, and volume
                estimate with our export desk.
              </p>
            </div>
            <div className="relative z-10 mt-8">
              <Button href="/export-enquiry" variant="secondary" size="md">
                <span>Open Export Enquiry</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
