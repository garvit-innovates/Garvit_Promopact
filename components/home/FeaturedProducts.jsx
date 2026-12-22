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
    <section className="border-b border-white/[0.1] bg-[#07090D] py-20 lg:py-24">
      <Container>
        <div className="border-b border-white/[0.1]">
          <div className="flex flex-col gap-4 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="display-title text-4xl text-[#F5F7FA] sm:text-5xl">
              Featured Products
            </h2>

            <Link
              href="/products"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#398BFF] transition-colors hover:text-[#F5F7FA]"
            >
              <span>View All Products</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 pt-1"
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
                    "relative px-3.5 py-2.5 text-sm font-medium transition-colors",
                    active
                      ? "text-[#398BFF]"
                      : "text-[#A0AAB8] hover:text-[#F5F7FA]"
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
                      className="absolute inset-x-3.5 bottom-0 h-[2px] bg-[#398BFF]"
                    />
                  )}
                </button>
              );
            })}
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

        <p className="mt-8 text-xs text-[#6E7B8D]">
          Click <strong className="text-[#A0AAB8]">Quick View</strong> on any
          card to inspect highlights and compatible models. Final shade and
          finish details are confirmed on enquiry.
        </p>
      </Container>

      <ProductQuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </section>
  );
}
