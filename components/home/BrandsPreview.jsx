import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import { BRANDS, COMPATIBILITY_DISCLAIMER } from "@/data/brands";
import { COMPANY_INFO } from "@/data/company";
import { Container } from "@/components/common/Container";

export function BrandsPreview() {
  return (
    <section className="border-b border-white/[0.08] bg-[#0F1215] py-20 lg:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-14">
          {/* Left: Compatible Brands Grid */}
          <div>
            <div className="mb-3 inline-flex items-center gap-3 font-display text-sm font-bold uppercase tracking-[0.22em] text-[#B2DC24]">
              <span className="h-[2px] w-7 bg-[#B2DC24]" aria-hidden="true" />
              <span>Aftermarket Compatibility</span>
            </div>
            <h2 className="display-title text-4xl text-[#F5F7F9] sm:text-5xl">
              Compatible Brands &amp; Models
            </h2>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {BRANDS.map((brand) => (
                <Link
                  key={brand.id}
                  href={`/brands?brand=${brand.id}`}
                  className="group flex flex-col justify-center border border-white/[0.1] bg-[#15191E] px-5 py-6 text-center transition-colors hover:border-[#B2DC24]"
                >
                  <span className="font-display text-xl font-extrabold uppercase tracking-[0.06em] text-[#C8D0DC] transition-colors group-hover:text-[#F5F7F9]">
                    {brand.name}
                  </span>
                  <span className="mt-1 text-[11px] uppercase tracking-[0.12em] text-[#6E7782] group-hover:text-[#B2DC24]">
                    {brand.models.length} models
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
          <div className="border border-white/[0.14] bg-[#1B2026] p-8 sm:p-10">
            <Quote
              className="h-10 w-10 text-[#B2DC24]"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <blockquote className="mt-5 font-display text-3xl font-bold uppercase leading-[1.12] tracking-[0.02em] text-[#F5F7F9] sm:text-[2.1rem]">
              &ldquo;{COMPANY_INFO.qualityMotto}&rdquo;
            </blockquote>
            <div className="mt-6 border-t border-white/[0.1] pt-5">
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
