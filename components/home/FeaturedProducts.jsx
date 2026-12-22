"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/data/products";
import { Container } from "@/components/common/Container";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductQuickViewModal } from "@/components/products/ProductQuickViewModal";
import { cn } from "@/lib/utils";

export function FeaturedProducts() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  const visibleProducts =
    activeCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <section className="border-b border-white/[0.1] bg-[#0F1215] py-20 lg:py-24">
      <Container>
        <div className="flex flex-col gap-5 border-b border-white/[0.1] pb-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="display-title text-4xl text-[#F5F7F9] sm:text-5xl">
              Featured Products
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <div
              className="flex flex-wrap items-center gap-1"
              role="tablist"
              aria-label="Filter featured products"
            >
              {PRODUCT_CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(category)}
                    className={cn(
                      "relative px-3 py-1.5 font-display text-sm font-bold uppercase tracking-[0.12em] transition-colors",
                      active
                        ? "text-[#B2DC24]"
                        : "text-[#9AA3AE] hover:text-[#F5F7F9]"
                    )}
                  >
                    <span>{category}</span>
                    {active && (
                      <motion.span
                        layoutId={
                          prefersReducedMotion
                            ? undefined
                            : "featuredCategoryUnderline"
                        }
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-x-3 -bottom-[2px] h-[2px] bg-[#B2DC24]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <Link
              href="/products"
              className="inline-flex shrink-0 items-center gap-2 font-display text-sm font-extrabold uppercase tracking-[0.14em] text-[#B2DC24] transition-colors hover:text-[#F5F7F9]"
            >
              <span>View All Products</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProducts.map((product, index) => (
            <ProductCard
              key={product.slug}
              product={product}
              index={index}
              onQuickView={setQuickViewProduct}
            />
          ))}
        </div>

        <p className="mt-8 text-xs text-[#6E7782]">
          Click <strong className="text-[#9AA3AE]">Quick View</strong> on any
          card to inspect highlights &amp; compatible models instantly. Visuals
          are illustrative concept renders / placeholders pending official
          photography.
        </p>
      </Container>

      <ProductQuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </section>
  );
}
