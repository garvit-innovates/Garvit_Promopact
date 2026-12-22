import { PageHero } from "@/components/common/PageHero";
import { Container } from "@/components/common/Container";
import { BrandsDirectory } from "@/components/brands/BrandsDirectory";

export function BrandsPage({ initialBrand = "all" }) {
  return (
    <>
      <PageHero
        eyebrow="Brands & Compatibility"
        title="Aftermarket fitment reference directory."
        description="Filter by brand or search for specific motorcycle, scooter, or component types to review publicly referenced compatibility listings."
        backgroundImage="/images/bg-brands-contours.jpg"
        backgroundAlt="Illustrative dark macro shot of glossy fairing contours"
      />

      <section className="bg-[#0F1215] py-14 lg:py-20">
        <Container>
          <BrandsDirectory initialBrand={initialBrand} />
        </Container>
      </section>
    </>
  );
}
