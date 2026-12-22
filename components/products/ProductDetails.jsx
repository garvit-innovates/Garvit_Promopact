import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Globe2,
  Info,
  Wrench,
} from "lucide-react";
import { COMPATIBILITY_DISCLAIMER } from "@/data/brands";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/common/Button";
import { ProductCard } from "@/components/products/ProductCard";

export function ProductDetails({ product, relatedProducts }) {
  return (
    <div className="bg-[#080B12]">
      {/* Breadcrumb & Hero Detail Split */}
      <section className="border-b border-white/[0.06] bg-gradient-to-b from-[#0E1420] to-[#080B12] py-10 lg:py-16">
        <Container>
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#929EAE]"
          >
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-[#C8D0DC] transition-colors hover:text-[#55B6FF]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Products Catalogue
            </Link>
            <span className="text-[#6B7788]">/</span>
            <span className="text-[#929EAE]">{product.category}</span>
            <span className="text-[#6B7788]">/</span>
            <span className="text-[#F5F7FA]">{product.name}</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-14">
            {/* Image Showcase */}
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#131C29] shadow-luxury">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 52vw"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center gap-2 border-t border-white/[0.08] bg-[#0E1420]/90 px-4 py-3 text-[11px] text-[#929EAE]">
                <Info
                  className="h-3.5 w-3.5 shrink-0 text-[#55B6FF]"
                  aria-hidden="true"
                />
                <span>{product.imageNote}</span>
              </div>
            </div>

            {/* Product Summary */}
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-[#3285FF]/35 bg-[#3285FF]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#55B6FF]">
                  {product.category}
                </span>
                <span className="font-mono text-xs text-[#6B7788]">
                  Ref: {product.skuPlaceholder}
                </span>
              </div>

              <h1 className="mt-5 font-display text-3xl font-semibold tracking-tight text-[#F5F7FA] sm:text-4xl lg:text-5xl">
                <span className="metallic-heading">{product.name}</span>
              </h1>

              <p className="mt-4 text-base font-medium leading-relaxed text-[#C8D0DC]">
                {product.tagline}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#929EAE] sm:text-[15px]">
                {product.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button
                  href={`/contact?product=${encodeURIComponent(product.name)}`}
                  variant="primary"
                  size="lg"
                >
                  <span>Enquire for Business</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button
                  href={`/export-enquiry?product=${encodeURIComponent(product.name)}`}
                  variant="secondary"
                  size="lg"
                >
                  <Globe2 className="h-4 w-4 text-[#55B6FF]" aria-hidden="true" />
                  <span>Export Enquiry</span>
                </Button>
              </div>

              {/* Key Highlights */}
              <div className="mt-10 rounded-2xl border border-white/[0.09] bg-[#131C29]/75 p-6">
                <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#55B6FF]">
                  Key Features
                </h2>
                <ul className="mt-4 space-y-3">
                  {product.highlights.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-[#C8D0DC]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#55B6FF]"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Specs, Applications & Compatibility */}
      <section className="py-16 lg:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            {/* Specifications Table */}
            <div className="overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0E1420]">
              <div className="border-b border-white/[0.08] px-6 py-5">
                <h2 className="font-display text-xl font-semibold text-[#F5F7FA]">
                  Technical Specifications
                </h2>
                <p className="mt-1 text-xs text-[#929EAE]">
                  Unverified measurements are clearly marked as editable
                  placeholders in <code className="text-[#C8D0DC]">data/products.js</code>.
                </p>
              </div>
              <dl className="divide-y divide-white/[0.07]">
                {product.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid gap-1 px-6 py-4 sm:grid-cols-[0.42fr_0.58fr] sm:gap-4"
                  >
                    <dt className="text-xs font-medium uppercase tracking-[0.12em] text-[#929EAE]">
                      {spec.label}
                    </dt>
                    <dd
                      className={
                        spec.verified
                          ? "text-sm font-medium text-[#F5F7FA]"
                          : "text-sm italic text-[#55B6FF]/90"
                      }
                    >
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Right column: Applications + Compatibility */}
            <div className="space-y-6">
              <div className="rounded-2xl border border-white/[0.09] bg-[#131C29]/80 p-6">
                <div className="flex items-center gap-2.5">
                  <Wrench className="h-4 w-4 text-[#55B6FF]" aria-hidden="true" />
                  <h2 className="font-display text-lg font-semibold text-[#F5F7FA]">
                    Applications
                  </h2>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-[#929EAE]">
                  {product.applications.map((app) => (
                    <li key={app} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3285FF]" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-white/[0.09] bg-[#131C29]/80 p-6">
                <h2 className="font-display text-lg font-semibold text-[#F5F7FA]">
                  Referenced Compatible Brands &amp; Models
                </h2>
                <div className="mt-4 space-y-3">
                  {product.compatibleModels.map((entry) => (
                    <div
                      key={entry.brand}
                      className="rounded-lg border border-white/[0.07] bg-[#0E1420] p-3.5"
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#55B6FF]">
                        {entry.brand}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {entry.models.map((model) => (
                          <span
                            key={model}
                            className="rounded border border-white/[0.08] bg-[#131C29] px-2.5 py-1 text-xs text-[#C8D0DC]"
                          >
                            {model}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-[11px] leading-relaxed text-[#6B7788]">
                  {COMPATIBILITY_DISCLAIMER}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Related Products */}
      <section className="border-t border-white/[0.06] bg-[#0E1420] py-16 lg:py-24">
        <Container>
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#55B6FF]">
                Explore More
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#F5F7FA] sm:text-3xl">
                Related Product Categories
              </h2>
            </div>
            <Link
              href="/products"
              className="text-xs font-medium text-[#55B6FF] hover:underline"
            >
              View All Six →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((related, idx) => (
              <ProductCard key={related.slug} product={related} index={idx} />
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
