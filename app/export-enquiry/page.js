import { ExportEnquiryPage } from "@/components/pages/ExportEnquiryPage";

export const metadata = {
  title: "Export Enquiry",
  description:
    "Submit international export enquiries for Poonam Industries two-wheeler plastic painted body parts, visors, mudguards, panels, headlights, and indicators.",
};

export default async function Page({ searchParams }) {
  const params = await searchParams;
  const initialProduct =
    typeof params?.product === "string" ? params.product : "";

  return <ExportEnquiryPage initialProduct={initialProduct} />;
}
