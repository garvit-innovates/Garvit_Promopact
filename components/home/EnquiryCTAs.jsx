import Image from "next/image";
import { ArrowRight, Globe2 } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/common/Button";

export function EnquiryCTAs() {
  return (
    <section className="relative overflow-hidden border-t border-white/[0.1] bg-[#0F1215]">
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
            className="absolute inset-0 bg-gradient-to-r from-transparent via-[#0F1215]/30 to-[#0F1215]"
            aria-hidden="true"
          />
        </div>

        {/* Right Bold CTA Block */}
        <div className="flex items-center bg-[#0F1215] py-16 lg:py-20">
          <Container className="lg:px-14">
            <div className="mb-3 inline-flex items-center gap-3 font-display text-sm font-bold uppercase tracking-[0.22em] text-[#B2DC24]">
              <span className="h-[2px] w-7 bg-[#B2DC24]" aria-hidden="true" />
              <span>Partner With Us</span>
            </div>
            <h2 className="display-title text-3xl text-[#F5F7F9] sm:text-4xl lg:text-[2.95rem]">
              Built for Supply.
              <br />
              <span className="text-[#B2DC24]">Ready to Deliver.</span>
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#9AA3AE] sm:text-base">
              Connect with our Delhi team for domestic wholesale orders,
              compatibility verification, or international export enquiries.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/contact" variant="primary" size="lg">
                <span>Business Enquiry</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/export-enquiry" variant="secondary" size="lg">
                <Globe2 className="h-4 w-4 text-[#B2DC24]" aria-hidden="true" />
                <span>Export Enquiry</span>
              </Button>
            </div>
          </Container>
        </div>
      </div>
    </section>
  );
}
