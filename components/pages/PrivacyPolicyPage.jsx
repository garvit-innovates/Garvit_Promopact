import { PageHero } from "@/components/common/PageHero";
import { Container } from "@/components/common/Container";
import { COMPANY_INFO } from "@/data/company";

export function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal Information"
        title="Privacy Policy"
        description="Overview of how enquiry information submitted through this website is collected and handled."
        backgroundImage="/images/bg-about-heritage.jpg"
      />
      <section className="bg-[#0F1215] py-14 lg:py-20">
        <Container className="max-w-4xl">
          <div className="space-y-8 border border-white/[0.1] bg-[#15191E] p-6 text-sm leading-relaxed text-[#9AA3AE] sm:p-10">
            <div>
              <h2 className="display-title text-2xl text-[#F5F7F9]">
                1. Information Collected via Enquiry Forms
              </h2>
              <p className="mt-2">
                When you submit the Business Enquiry or Export Enquiry form, we
                collect the details you voluntarily provide solely to evaluate
                and respond to your request.
              </p>
            </div>

            <div>
              <h2 className="display-title text-2xl text-[#F5F7F9]">
                2. Enquiry Processing &amp; Security
              </h2>
              <p className="mt-2">
                Submitted details are validated and routed securely to our
                business or export desk solely for follow-up communication and
                quotation support. We do not sell enquiry contact details to
                third parties.
              </p>
            </div>

            <div>
              <h2 className="display-title text-2xl text-[#F5F7F9]">
                3. Legal Entity &amp; Contact
              </h2>
              <p className="mt-2">{COMPANY_INFO.contact.legalEntityNote}</p>
              <p className="mt-2">
                For privacy-related questions, contact{" "}
                <a
                  href={`mailto:${COMPANY_INFO.contact.email}`}
                  className="text-[#B2DC24] hover:underline"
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
