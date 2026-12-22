import { ContactPage } from "@/components/pages/ContactPage";

export const metadata = {
  title: "Contact & Business Enquiry",
  description:
    "Contact Poonam Industries in Delhi for wholesale, distributor, and product enquiries across our two-wheeler body components catalogue.",
};

export default async function Page({ searchParams }) {
  const params = await searchParams;
  const initialSubject =
    typeof params?.subject === "string" ? params.subject : "";
  const initialProduct =
    typeof params?.product === "string" ? params.product : "";

  return (
    <ContactPage
      initialSubject={initialSubject}
      initialProduct={initialProduct}
    />
  );
}
