import { PageHero } from "@/components/common/PageHero";
import { Container } from "@/components/common/Container";
import { COMPATIBILITY_DISCLAIMER } from "@/data/brands";
import { COMPANY_INFO } from "@/data/company";

export function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Draft Legal Policy"
        title="Terms & Conditions"
        description="Draft website terms pending formal legal review and entity confirmation by Poonam Industries."
      />
      <section className="bg-[#0F1215] py-14 lg:py-20">
        <Container className="max-w-4xl">
          <div className="space-y-8 border border-white/[0.1] bg-[#15191E] p-6 text-sm leading-relaxed text-[#9AA3AE] sm:p-10">
            <div className="border border-[#B2DC24]/30 bg-[#B2DC24]/10 p-4 text-xs text-[#C8D0DC]">
              <strong>Draft Notice:</strong> Replace this draft text with
              counsel-approved Terms &amp; Conditions and confirmed legal entity
              details before production deployment.
            </div>

            <div>
              <h2 className="display-title text-2xl text-[#F5F7F9]">
                1. Catalogue &amp; Illustrative Visuals
              </h2>
              <p className="mt-2">
                Product descriptions, placeholders, and illustrative imagery on
                this website are intended for general informational and enquiry
                purposes. Exact dimensions, resin grades, finishes, prices, and
                availability must be confirmed in writing prior to placing
                purchase orders.
              </p>
            </div>

            <div>
              <h2 className="display-title text-2xl text-[#F5F7F9]">
                2. Third-Party Brand &amp; Model References
              </h2>
              <p className="mt-2">{COMPATIBILITY_DISCLAIMER}</p>
            </div>

            <div>
              <h2 className="display-title text-2xl text-[#F5F7F9]">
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
