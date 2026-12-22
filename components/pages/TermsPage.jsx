import { PageHero } from "@/components/common/PageHero";
import { Container } from "@/components/common/Container";
import { COMPATIBILITY_DISCLAIMER } from "@/data/brands";
import { COMPANY_INFO } from "@/data/company";

export function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal Information"
        title="Terms & Conditions"
        description="General terms governing use of the Poonam Industries corporate website and product catalogue."
        backgroundImage="/images/bg-brands-contours.jpg"
      />
      <section className="bg-[#07090D] py-14 lg:py-20">
        <Container className="max-w-4xl">
          <div className="space-y-8 border border-white/[0.1] bg-[#0D131D] p-6 text-sm leading-relaxed text-[#A0AAB8] sm:p-10">
            <div>
              <h2 className="display-title text-2xl text-[#F5F7FA]">
                1. Catalogue &amp; Illustrative Visuals
              </h2>
              <p className="mt-2">
                Product descriptions and imagery on this website are intended
                for general informational and enquiry purposes. Exact
                dimensions, resin grades, finishes, prices, and availability
                must be confirmed in writing prior to placing purchase orders.
              </p>
            </div>

            <div>
              <h2 className="display-title text-2xl text-[#F5F7FA]">
                2. Third-Party Brand &amp; Model References
              </h2>
              <p className="mt-2">{COMPATIBILITY_DISCLAIMER}</p>
            </div>

            <div>
              <h2 className="display-title text-2xl text-[#F5F7FA]">
                3. Enquiries &amp; Commercial Agreements
              </h2>
              <p className="mt-2">
                Submitting a contact or export enquiry does not constitute a
                binding order or supply contract. Commercial terms, Incoterms,
                MOQs, and delivery schedules are governed solely by formal
                written quotations and agreements.
              </p>
              <p className="mt-3">{COMPANY_INFO.contact.legalEntityNote}</p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
