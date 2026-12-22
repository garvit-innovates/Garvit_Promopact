"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Info, ArrowUpRight, X } from "lucide-react";
import { BRANDS, COMPATIBILITY_DISCLAIMER } from "@/data/brands";
import { cn } from "@/lib/utils";

export function BrandsDirectory({ initialBrand = "all" }) {
  const [activeBrand, setActiveBrand] = useState(
    BRANDS.some((b) => b.id === initialBrand) ? initialBrand : "all"
  );
  const [query, setQuery] = useState("");

  const filteredBrands = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BRANDS.filter((brand) => {
      if (activeBrand !== "all" && brand.id !== activeBrand) return false;
      if (!q) return true;
      const haystack = [
        brand.name,
        brand.segment,
        ...brand.models.flatMap((m) => [m.name, ...m.products]),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [activeBrand, query]);

  return (
    <div>
      <div className="mb-8 flex items-start gap-3 border border-[#398BFF]/30 bg-[#398BFF]/[0.06] p-4 text-xs leading-relaxed text-[#C6CFDA]">
        <Info
          className="mt-0.5 h-4 w-4 shrink-0 text-[#398BFF]"
          aria-hidden="true"
        />
        <span>{COMPATIBILITY_DISCLAIMER}</span>
      </div>

      {/* Controls */}
      <div className="flex flex-col gap-4 border border-white/[0.1] bg-[#0D131D] p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveBrand("all")}
            className={cn(
              "px-4 py-2 text-xs font-semibold transition-colors",
              activeBrand === "all"
                ? "bg-[#398BFF] text-[#F5F7FA]"
                : "border border-white/15 bg-[#07090D] text-[#A0AAB8] hover:border-[#398BFF]/50 hover:text-[#F5F7FA]"
            )}
          >
            All Brands
          </button>
          {BRANDS.map((brand) => (
            <button
              key={brand.id}
              type="button"
              onClick={() => setActiveBrand(brand.id)}
              className={cn(
                "px-4 py-2 text-xs font-semibold transition-colors",
                activeBrand === brand.id
                  ? "bg-[#398BFF] text-[#F5F7FA]"
                  : "border border-white/15 bg-[#07090D] text-[#A0AAB8] hover:border-[#398BFF]/50 hover:text-[#F5F7FA]"
              )}
            >
              {brand.name}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#398BFF]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search model or part type..."
            aria-label="Search compatible model or product type"
            className="input-field py-2.5 pl-10 pr-9"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#A0AAB8] hover:text-[#F5F7FA]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Balanced items-start Grid */}
      {filteredBrands.length > 0 ? (
        <div className="mt-8 grid items-start gap-6 md:grid-cols-2">
          {filteredBrands.map((brand) => (
            <div
              key={brand.id}
              className="flex flex-col border border-white/[0.12] bg-[#0D131D] p-6 sm:p-7"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
                <div>
                  <h2 className="display-title text-2xl text-[#F5F7FA]">
                    {brand.name}
                  </h2>
                  <p className="mt-1 font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#398BFF]">
                    {brand.segment}
                  </p>
                </div>
                <span className="shrink-0 border border-white/15 bg-[#07090D] px-3 py-1 font-display text-[11px] font-bold uppercase tracking-[0.1em] text-[#C6CFDA]">
                  {brand.models.length}{" "}
                  {brand.models.length === 1 ? "model" : "models"}
                </span>
              </div>

              <p className="mt-4 text-sm text-[#A0AAB8]">{brand.summary}</p>

              <div className="mt-5 space-y-2.5">
                {brand.models.map((model) => (
                  <div
                    key={model.name}
                    className="flex flex-col gap-2 border border-white/[0.08] bg-[#07090D] px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <span className="font-display text-sm font-bold text-[#F5F7FA]">
                      {model.name}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {model.products.map((prod) => (
                        <span
                          key={prod}
                          className="border border-[#398BFF]/30 bg-[#398BFF]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#398BFF]"
                        >
                          {prod}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4 text-xs">
                <span className="text-[#6E7B8D]">
                  Aftermarket fitment reference
                </span>
                <Link
                  href={`/contact?subject=${encodeURIComponent(`Compatibility Enquiry: ${brand.name}`)}`}
                  className="inline-flex items-center gap-1 font-display font-bold uppercase tracking-[0.1em] text-[#398BFF] hover:underline"
                >
                  Confirm Availability
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-8 border border-dashed border-white/20 bg-[#0D131D] px-6 py-14 text-center">
          <p className="display-title text-xl text-[#F5F7FA]">
            No matching brands or models found
          </p>
          <p className="mt-2 text-sm text-[#A0AAB8]">
            For models not listed here, submit a direct compatibility enquiry to
            verify current tooling coverage.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveBrand("all");
              setQuery("");
            }}
            className="mt-5 bg-[#398BFF] px-5 py-2 font-display text-xs font-bold uppercase tracking-[0.14em] text-[#07090D]"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
