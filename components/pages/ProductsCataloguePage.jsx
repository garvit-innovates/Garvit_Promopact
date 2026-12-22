import { Info } from "lucide-react";
import { PageHero } from "@/components/common/PageHero";
import { Container } from "@/components/common/Container";
import { ProductCatalogueClient } from "@/components/products/ProductCatalogueClient";

export function ProductsCataloguePage() {
  return (
    <>
      <PageHero
        eyebrow="Products Catalogue"
        title="Two-wheeler body & lighting components."
        description="Explore all six core product families manufactured by Poonam Industries. Filter by category, search by compatible vehicle model, inspect individual specifications, or submit a direct enquiry."
        backgroundImage="/images/bg-brands-contours.jpg"
        backgroundAlt="Illustrative dark glossy motorcycle body panel contours"
      />

      <section className="bg-[#0F1215] py-14 lg:py-20">
        <Container>
          <ProductCatalogueClient />

          <div className="mt-10 flex items-start gap-3 border border-white/[0.1] bg-[#15191E] p-4 text-xs leading-relaxed text-[#9AA3AE]">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-[#B2DC24]"
              aria-hidden="true"
            />
            <span>
              All six product cards draw from a single editable data module (
              <code className="text-[#C8D0DC]">data/products.js</code>). Product
              imagery is illustrative concept photography / schematic blueprint
              placeholder pending verified official photos. Unconfirmed
              dimensions and polymer grades are flagged as editable placeholders.
            </span>
          </div>
        </Container>
      </section>
    </>
  );
}
