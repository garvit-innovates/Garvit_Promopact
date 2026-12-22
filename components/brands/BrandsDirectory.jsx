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
      {/* Legal disclaimer banner */}
      <div className="mb-8 flex items-start gap-3 rounded-xl border border-[#B2DC24]/25 bg-[#B2DC24]/[0.07] p-4 text-xs leading-relaxed text-[#C8D0DC]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#B2DC24]" aria-hidden="true" />
        <span>{COMPATIBILITY_DISCLAIMER}</span>
      </div>

      {/* Controls */}
      <div className="flex flex-col gap-4 rounded-2xl border border-white/[0.09] bg-[#15191E]/90 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveBrand("all")}
            className={cn(
              "rounded-lg px-3.5 py-2 text-xs font-medium transition-colors",
              activeBrand === "all"
                ? "bg-[#B2DC24] text-[#0F1215] font-bold"
                : "border border-white/10 bg-[#1B2026] text-[#9AA3AE] hover:text-[#F5F7F9]"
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
                "rounded-lg px-3.5 py-2 text-xs font-medium transition-colors",
                activeBrand === brand.id
                  ? "bg-[#B2DC24] text-[#0F1215] font-bold"
                  : "border border-white/10 bg-[#1B2026] text-[#9AA3AE] hover:text-[#F5F7F9]"
              )}
            >
              {brand.name}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E7782]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search model or part type..."
            aria-label="Search compatible model or product type"
            className="w-full rounded-lg border border-white/10 bg-[#1B2026] py-2.5 pl-10 pr-9 text-sm text-[#F5F7F9] placeholder-[#6E7782] focus:border-[#B2DC24] focus:outline-none focus:ring-2 focus:ring-[#B2DC24]/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#9AA3AE] hover:text-[#F5F7F9]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Brand Cards */}
      {filteredBrands.length > 0 ? (
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filteredBrands.map((brand) => (
            <div
              key={brand.id}
              className="flex flex-col rounded-2xl border border-white/[0.09] bg-[#1B2026]/85 p-6 sm:p-7"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#F5F7F9]">
                    {brand.name}
                  </h2>
                  <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-[#B2DC24]">
                    {brand.segment}
                  </p>
                </div>
                <span className="rounded-full border border-white/10 bg-[#15191E] px-3 py-1 text-[11px] text-[#C8D0DC]">
                  {brand.models.length} models
                </span>
              </div>

              <p className="mt-4 text-sm text-[#9AA3AE]">{brand.summary}</p>

              <div className="mt-5 space-y-3 flex-1">
                {brand.models.map((model) => (
                  <div
                    key={model.name}
                    className="flex flex-col gap-2 rounded-xl border border-white/[0.07] bg-[#15191E] px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <span className="text-sm font-semibold text-[#F5F7F9]">
                      {model.name}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {model.products.map((prod) => (
                        <span
                          key={prod}
                          className="rounded-md border border-[#B2DC24]/25 bg-[#B2DC24]/10 px-2.5 py-0.5 text-[11px] text-[#C8D0DC]"
                        >
                          {prod}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.07] flex items-center justify-between text-xs">
                <span className="text-[#6E7782]">
                  Aftermarket fitment reference
                </span>
                <Link
                  href={`/contact?subject=${encodeURIComponent(`Compatibility Enquiry: ${brand.name}`)}`}
                  className="inline-flex items-center gap-1 font-medium text-[#B2DC24] hover:underline"
                >
                  Confirm Availability
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-white/15 bg-[#15191E]/70 px-6 py-14 text-center">
          <p className="font-display text-lg text-[#F5F7F9]">
            No matching brands or models found
          </p>
          <p className="mt-2 text-sm text-[#9AA3AE]">
            For models not listed here, submit a direct compatibility enquiry to
            verify current tooling coverage.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveBrand("all");
              setQuery("");
            }}
            className="mt-4 rounded-lg border border-[#B2DC24]/40 bg-[#B2DC24]/15 px-4 py-2 text-xs font-medium text-[#F5F7F9]"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
