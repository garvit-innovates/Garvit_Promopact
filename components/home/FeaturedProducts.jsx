import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { Container } from "@/components/common/Container";
import { ProductCard } from "@/components/products/ProductCard";

export function FeaturedProducts() {
  return (
    <section className="relative border-b border-white/[0.08] bg-[#080B12] py-20 lg:py-28">
      <Container>
        <div className="flex flex-col gap-4 border-b border-white/[0.1] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-3 font-display text-sm font-bold uppercase tracking-[0.22em] text-[#55B6FF]">
              <span className="h-[2px] w-7 bg-[#3285FF]" aria-hidden="true" />
              <span>Product Portfolio</span>
            </div>
            <h2 className="display-title text-4xl text-[#F5F7FA] sm:text-5xl lg:text-[3.5rem]">
              Featured Products
            </h2>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-[0.16em] text-[#55B6FF] transition-colors hover:text-[#F5F7FA]"
          >
            <span>View All Products</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((product, index) => (
            <ProductCard key={product.slug} product={product} index={index} />
          ))}
        </div>

        <p className="mt-8 text-xs text-[#6B7788]">
          Product photos shown are illustrative concept visuals / blueprint
          placeholders until official Poonam Industries photography is supplied.
        </p>
      </Container>
    </section>
  );
}
