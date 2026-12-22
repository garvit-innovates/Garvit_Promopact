import Image from "next/image";
import { ArrowRight, Globe2 } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/common/Button";

export function EnquiryCTAs() {
  return (
    <section className="relative overflow-hidden border-t border-white/[0.1] bg-[#080B12]">
      <div className="grid lg:grid-cols-[0.95fr_1.05fr]">
        {/* Left Industrial Photo */}
        <div className="relative min-h-[280px] lg:min-h-[380px]">
          <Image
            src="/images/manufacturing-paintshop.jpg"
            alt="Illustrative automated PU paint shop finishing booth"
            fill
            sizes="(max-width: 1024px) 100vw, 48vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-[#080B12]/30 to-[#080B12]"
            aria-hidden="true"
          />
        </div>

        {/* Right Bold CTA Block */}
        <div className="flex items-center bg-[#080B12] py-16 lg:py-20">
          <Container className="lg:px-14">
            <div className="mb-3 inline-flex items-center gap-3 font-display text-sm font-bold uppercase tracking-[0.22em] text-[#55B6FF]">
              <span className="h-[2px] w-7 bg-[#3285FF]" aria-hidden="true" />
              <span>Partner With Us</span>
            </div>
            <h2 className="display-title text-4xl text-[#F5F7FA] sm:text-5xl lg:text-[3.6rem]">
              Built for Supply.
              <br />
              <span className="text-[#55B6FF]">Ready to Deliver.</span>
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#929EAE] sm:text-base">
              Connect with our Delhi team for domestic wholesale orders,
              compatibility verification, or international export enquiries.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/contact" variant="primary" size="lg">
                <span>Business Enquiry</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/export-enquiry" variant="secondary" size="lg">
                <Globe2 className="h-4 w-4 text-[#55B6FF]" aria-hidden="true" />
                <span>Export Enquiry</span>
              </Button>
            </div>
          </Container>
        </div>
      </div>
    </section>
  );
}
