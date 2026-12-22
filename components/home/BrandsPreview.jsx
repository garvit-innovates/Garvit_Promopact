"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Quote, Search, X } from "lucide-react";
import { BRANDS, COMPATIBILITY_DISCLAIMER } from "@/data/brands";
import { COMPANY_INFO } from "@/data/company";
import { Container } from "@/components/common/Container";

export function BrandsPreview() {
  const [lookup, setLookup] = useState("");

  const matches = useMemo(() => {
    const q = lookup.trim().toLowerCase();
    if (!q) return [];
    const results = [];
    for (const brand of BRANDS) {
      for (const model of brand.models) {
        if (
          model.name.toLowerCase().includes(q) ||
          brand.name.toLowerCase().includes(q) ||
          model.products.some((p) => p.toLowerCase().includes(q))
        ) {
          results.push({ brand: brand.name, brandId: brand.id, ...model });
        }
      }
    }
    return results.slice(0, 6);
  }, [lookup]);

  return (
    <section className="border-b border-white/[0.1] bg-[#0F1215] py-20 lg:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-14">
          {/* Left: Compatible Brands + Instant Lookup */}
          <div>
            <div className="mb-3 inline-flex items-center gap-3 font-display text-sm font-bold uppercase tracking-[0.22em] text-[#B2DC24]">
              <span className="h-[2px] w-7 bg-[#B2DC24]" aria-hidden="true" />
              <span>Aftermarket Compatibility</span>
            </div>
            <h2 className="display-title text-4xl text-[#F5F7F9] sm:text-5xl">
              Compatible Brands &amp; Models
            </h2>

            {/* Interactive Model Lookup Bar */}
            <div className="relative mt-6">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B2DC24]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={lookup}
                onChange={(e) => setLookup(e.target.value)}
                placeholder="Quick lookup: try Splendor, Shine, Activa, Pulsar, Apache..."
                aria-label="Search compatible motorcycle or scooter model"
                className="input-field pl-11 pr-10"
              />
              {lookup && (
                <button
                  type="button"
                  onClick={() => setLookup("")}
                  aria-label="Clear lookup"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#9AA3AE] hover:text-[#F5F7F9]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            {lookup.trim() && (
              <div className="mt-3 border border-[#B2DC24]/35 bg-[#15191E] p-4">
                {matches.length > 0 ? (
                  <div className="space-y-2.5">
                    {matches.map((m) => (
                      <div
                        key={`${m.brandId}-${m.name}`}
                        className="flex flex-col gap-2 border-b border-white/[0.06] pb-2.5 last:border-b-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div>
                          <span className="font-display text-base font-extrabold uppercase tracking-[0.04em] text-[#F5F7F9]">
                            {m.name}
                          </span>
                          <span className="ml-2 text-xs text-[#9AA3AE]">
                            {m.brand}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {m.products.map((prod) => (
                            <span
                              key={prod}
                              className="bg-[#B2DC24]/15 px-2.5 py-0.5 text-[11px] font-medium text-[#B2DC24]"
                            >
                              {prod}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-[#9AA3AE]">
                    No direct catalog match for &ldquo;{lookup}&rdquo;.{" "}
                    <Link href="/contact" className="text-[#B2DC24] underline">
                      Ask our team
                    </Link>{" "}
                    to verify tooling coverage.
                  </p>
                )}
              </div>
            )}

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
              {BRANDS.map((brand) => (
                <Link
                  key={brand.id}
                  href={`/brands?brand=${brand.id}`}
                  className="group flex flex-col justify-center border border-white/[0.1] bg-[#15191E] px-5 py-6 text-center transition-all hover:border-[#B2DC24]"
                >
                  <span className="font-display text-base font-bold uppercase tracking-[0.06em] text-[#C8CFD8] transition-colors group-hover:text-[#F5F7F9]">
                    {brand.name}
                  </span>
                  <span className="mt-1 text-[11px] uppercase tracking-[0.12em] text-[#6E7782] group-hover:text-[#B2DC24]">
                    {brand.models.length}{" "}
                    {brand.models.length === 1 ? "model" : "models"}
                  </span>
                </Link>
              ))}
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-lg text-[11px] leading-relaxed text-[#6E7782]">
                {COMPATIBILITY_DISCLAIMER}
              </p>
              <Link
                href="/brands"
                className="inline-flex shrink-0 items-center gap-1.5 font-display text-sm font-bold uppercase tracking-[0.14em] text-[#B2DC24] hover:text-[#F5F7F9]"
              >
                <span>View Matrix</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right: Quality Philosophy Block */}
          <div className="border border-white/[0.14] bg-[#1B2026] p-8 sm:p-10 lg:mt-10">
            <Quote
              className="h-11 w-11 text-[#B2DC24]"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <blockquote className="mt-5 font-display text-2xl font-bold uppercase leading-[1.2] tracking-[0.02em] text-[#F5F7F9] sm:text-[1.7rem]">
              &ldquo;{COMPANY_INFO.qualityMotto}&rdquo;
            </blockquote>
            <div className="mt-7 border-t border-white/[0.1] pt-5">
              <p className="font-display text-sm font-extrabold uppercase tracking-[0.18em] text-[#B2DC24]">
                — Poonam Industries
              </p>
              <p className="mt-0.5 text-xs uppercase tracking-[0.12em] text-[#9AA3AE]">
                Foundational Quality Policy · Est. 1988
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
