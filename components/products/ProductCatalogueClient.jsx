"use client";

import { useState, useMemo } from "react";
import { Search, X } from "lucide-react";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductQuickViewModal } from "@/components/products/ProductQuickViewModal";
import { cn } from "@/lib/utils";

export function ProductCatalogueClient() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;

      const haystack = [
        product.name,
        product.category,
        product.tagline,
        product.description,
        ...product.compatibleModels.flatMap((c) => [c.brand, ...c.models]),
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [selectedCategory, searchQuery]);

  const resetFilters = () => {
    setSelectedCategory("All");
    setSearchQuery("");
  };

  return (
    <div>
      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-4 border border-white/[0.1] bg-[#0D131D] p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter products by category"
        >
          {PRODUCT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "px-4 py-2 font-display text-xs font-extrabold uppercase tracking-[0.12em] transition-all duration-200",
                  active
                    ? "bg-[#398BFF] text-[#F5F7FA]"
                    : "border border-white/15 bg-[#07090D] text-[#A0AAB8] hover:border-[#398BFF]/50 hover:text-[#F5F7FA]"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-80">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#398BFF]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products or models..."
            aria-label="Search products or compatible models"
            className="input-field py-2.5 pl-10 pr-9"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#A0AAB8] hover:text-[#F5F7FA]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Results count */}
      <div className="mt-6 flex items-center justify-between text-xs uppercase tracking-[0.12em] text-[#A0AAB8]">
        <p>
          Showing{" "}
          <span className="font-bold text-[#398BFF]">
            {filteredProducts.length}
          </span>{" "}
          of {PRODUCTS.length} product categories
        </p>
        {(selectedCategory !== "All" || searchQuery) && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-[#398BFF] hover:underline"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Grid */}
      {filteredProducts.length > 0 ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product, index) => (
            <ProductCard
              key={product.slug}
              product={product}
              index={index}
              onQuickView={setQuickViewProduct}
            />
          ))}
        </div>
      ) : (
        <div className="mt-8 border border-dashed border-white/20 bg-[#0D131D] px-6 py-16 text-center">
          <p className="display-title text-2xl text-[#F5F7FA]">
            No matching products found
          </p>
          <p className="mt-2 text-sm text-[#A0AAB8]">
            Try searching another model name (e.g., Splendor, Shine, Pulsar) or
            reset the category filter.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 border border-[#398BFF] bg-[#398BFF] px-5 py-2 font-display text-xs font-extrabold uppercase tracking-[0.14em] text-[#07090D]"
          >
            Show All Products
          </button>
        </div>
      )}

      <ProductQuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
