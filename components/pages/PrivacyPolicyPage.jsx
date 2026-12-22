import { PageHero } from "@/components/common/PageHero";
import { Container } from "@/components/common/Container";
import { COMPANY_INFO } from "@/data/company";

export function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Draft Legal Policy"
        title="Privacy Policy"
        description="Draft template pending review and approval by Poonam Industries legal counsel before public launch."
      />
      <section className="bg-[#080B12] py-14 lg:py-20">
        <Container className="max-w-4xl">
          <div className="space-y-8 border border-white/[0.1] bg-[#0E1420] p-6 text-sm leading-relaxed text-[#929EAE] sm:p-10">
            <div className="border border-[#3285FF]/30 bg-[#3285FF]/10 p-4 text-xs text-[#C8D0DC]">
              <strong>Draft Notice:</strong> This page is a clearly labelled
              draft privacy notice provided as part of the technical
              implementation. It does not constitute legal advice or assert
              unverified corporate registration details.
            </div>

            <div>
              <h2 className="display-title text-2xl text-[#F5F7FA]">
                1. Information Collected via Enquiry Forms
              </h2>
              <p className="mt-2">
                When you submit the Business Enquiry or Export Enquiry form, we
                collect the details you voluntarily provide solely to evaluate
                and respond to your request.
              </p>
            </div>

            <div>
              <h2 className="display-title text-2xl text-[#F5F7FA]">
                2. Storage &amp; Third-Party Integrations
              </h2>
              <p className="mt-2">
                In production, enquiry submissions may be processed via
                configured email or CRM integrations. In local development mode
                without external credentials, validated submissions are written
                to a local server log file for testing purposes only.
              </p>
            </div>

            <div>
              <h2 className="display-title text-2xl text-[#F5F7FA]">
                3. Legal Entity &amp; Contact
              </h2>
              <p className="mt-2">{COMPANY_INFO.contact.legalEntityNote}</p>
              <p className="mt-2">
                For privacy-related questions, contact{" "}
                <a
                  href={`mailto:${COMPANY_INFO.contact.email}`}
                  className="text-[#55B6FF] hover:underline"
                >
                  {COMPANY_INFO.contact.email}
                </a>
                .
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
