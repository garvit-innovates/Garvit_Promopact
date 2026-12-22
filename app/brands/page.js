import { BrandsPage } from "@/components/pages/BrandsPage";

export const metadata = {
  title: "Brands & Compatible Models",
  description:
    "Reference matrix of aftermarket compatible two-wheeler brands and models for Poonam Industries plastic painted body components.",
};

export default async function Page({ searchParams }) {
  const params = await searchParams;
  const initialBrand =
    typeof params?.brand === "string" ? params.brand : "all";

  return <BrandsPage initialBrand={initialBrand} />;
}
