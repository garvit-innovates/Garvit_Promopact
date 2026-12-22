import Link from "next/link";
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
      <section className="bg-[#07090D] py-14 lg:py-20">
        <Container className="max-w-4xl">
          <div className="space-y-8 border border-[#C6CFDA]/12 bg-[#141D29] p-6 text-sm leading-relaxed text-[#A0AAB8] sm:p-10">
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
              <h2 className="display-title text-2xl text-[#F5F7FA]">
                3. Legal Entity &amp; Privacy Questions
              </h2>
              <p className="mt-2">{COMPANY_INFO.contact.legalEntityNote}</p>
              <p className="mt-2">
                For privacy-related requests, please reach out through our{" "}
                <Link href="/contact" className="text-[#7DB9FF] hover:underline">
                  Business Enquiry form
                </Link>
                .
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
