"use client";

import { useState, useMemo } from "react";
import { Search, X } from "lucide-react";
import { PRODUCTS, PRODUCT_CATEGORIES } from "@/data/products";
import { ProductCard } from "@/components/products/ProductCard";
import { cn } from "@/lib/utils";

export function ProductCatalogueClient() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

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
      <div className="flex flex-col gap-4 rounded-2xl border border-white/[0.09] bg-[#0E1420]/90 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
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
                  "rounded-lg px-3.5 py-2 text-xs font-medium transition-all duration-200",
                  active
                    ? "bg-[#3285FF] text-[#F5F7FA] shadow-[0_6px_18px_-6px_rgba(50,133,255,0.6)]"
                    : "border border-white/10 bg-[#131C29] text-[#929EAE] hover:border-[#3285FF]/40 hover:text-[#F5F7FA]"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7788]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products or models..."
            aria-label="Search products or compatible models"
            className="w-full rounded-lg border border-white/10 bg-[#131C29] py-2.5 pl-10 pr-9 text-sm text-[#F5F7FA] placeholder-[#6B7788] focus:border-[#3285FF] focus:outline-none focus:ring-2 focus:ring-[#3285FF]/20"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#929EAE] hover:text-[#F5F7FA]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Results count */}
      <div className="mt-6 flex items-center justify-between text-xs text-[#929EAE]">
        <p>
          Showing{" "}
          <span className="font-semibold text-[#F5F7FA]">
            {filteredProducts.length}
          </span>{" "}
          of {PRODUCTS.length} product categories
        </p>
        {(selectedCategory !== "All" || searchQuery) && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-[#55B6FF] hover:underline"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Grid */}
      {filteredProducts.length > 0 ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product, index) => (
            <ProductCard key={product.slug} product={product} index={index} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-white/15 bg-[#0E1420]/70 px-6 py-16 text-center">
          <p className="font-display text-lg font-medium text-[#F5F7FA]">
            No matching products found
          </p>
          <p className="mt-2 text-sm text-[#929EAE]">
            Try searching another model name (e.g., Splendor, Shine, Pulsar) or
            reset the category filter.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 rounded-lg border border-[#3285FF]/40 bg-[#3285FF]/15 px-4 py-2 text-xs font-medium text-[#F5F7FA] hover:bg-[#3285FF]/25"
          >
            Show All Products
          </button>
        </div>
      )}
    </div>
  );
}
