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
    <div className="bg-[#0F1215]">
      <section className="relative overflow-hidden border-b border-white/[0.1] bg-[#15191E] py-10 lg:py-16">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.09]"
          aria-hidden="true"
          style={{
            backgroundImage: "url('/images/bg-brands-contours.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <Container className="relative z-10">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#9AA3AE]"
          >
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-[#C8D0DC] transition-colors hover:text-[#B2DC24]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Products Catalogue
            </Link>
            <span className="text-[#6E7782]">/</span>
            <span>{product.category}</span>
            <span className="text-[#6E7782]">/</span>
            <span className="text-[#F5F7F9]">{product.name}</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-14">
            <div className="overflow-hidden border border-white/15 bg-[#0F1215] shadow-luxury">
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
              <div className="flex items-center gap-2 border-t border-white/[0.08] bg-[#15191E] px-4 py-3 text-[11px] text-[#9AA3AE]">
                <Info
                  className="h-3.5 w-3.5 shrink-0 text-[#B2DC24]"
                  aria-hidden="true"
                />
                <span>{product.imageNote}</span>
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="bg-[#B2DC24] px-3 py-1 font-display text-[11px] font-bold uppercase tracking-[0.16em] text-[#0F1215]">
                  {product.category}
                </span>
                <span className="font-mono text-xs text-[#9AA3AE]">
                  Series: {product.skuPlaceholder}
                </span>
              </div>

              <h1 className="display-title mt-5 text-4xl text-[#F5F7F9] sm:text-5xl">
                <span className="metallic-heading">{product.name}</span>
              </h1>

              <p className="mt-4 text-base font-medium leading-relaxed text-[#C8CFD8]">
                {product.tagline}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#9AA3AE] sm:text-[15px]">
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
                  <Globe2 className="h-4 w-4 text-[#B2DC24]" aria-hidden="true" />
                  <span>Export Enquiry</span>
                </Button>
              </div>

              <div className="mt-10 border border-white/[0.12] bg-[#0F1215]/90 p-6">
                <h2 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#B2DC24]">
                  Key Features
                </h2>
                <ul className="mt-4 space-y-3">
                  {product.highlights.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-[#C8CFD8]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#B2DC24]"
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

      <section className="py-16 lg:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="overflow-hidden border border-white/[0.12] bg-[#15191E]">
              <div className="border-b border-white/[0.08] px-6 py-5">
                <h2 className="display-title text-2xl text-[#F5F7F9]">
                  Technical Specifications
                </h2>
                <p className="mt-1 text-xs text-[#9AA3AE]">
                  Detailed model-wise datasheets and resin grades are confirmed
                  upon quotation.
                </p>
              </div>
              <dl className="divide-y divide-white/[0.08]">
                {product.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid gap-1 px-6 py-4 sm:grid-cols-[0.42fr_0.58fr] sm:gap-4"
                  >
                    <dt className="font-display text-xs font-bold uppercase tracking-[0.12em] text-[#9AA3AE]">
                      {spec.label}
                    </dt>
                    <dd
                      className={
                        spec.verified
                          ? "text-sm font-medium text-[#F5F7F9]"
                          : "text-sm text-[#C8CFD8]"
                      }
                    >
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="space-y-6">
              <div className="border border-white/[0.12] bg-[#15191E] p-6">
                <div className="flex items-center gap-2.5">
                  <Wrench className="h-4 w-4 text-[#B2DC24]" aria-hidden="true" />
                  <h2 className="display-title text-xl text-[#F5F7F9]">
                    Applications
                  </h2>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-[#9AA3AE]">
                  {product.applications.map((app) => (
                    <li key={app} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#B2DC24]" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-white/[0.12] bg-[#15191E] p-6">
                <h2 className="display-title text-xl text-[#F5F7F9]">
                  Compatible Brands &amp; Models
                </h2>
                <div className="mt-4 space-y-3">
                  {product.compatibleModels.map((entry) => (
                    <div
                      key={entry.brand}
                      className="border border-white/[0.08] bg-[#0F1215] p-3.5"
                    >
                      <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#B2DC24]">
                        {entry.brand}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {entry.models.map((model) => (
                          <span
                            key={model}
                            className="border border-white/[0.08] bg-[#15191E] px-2.5 py-1 text-xs text-[#C8CFD8]"
                          >
                            {model}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-[11px] leading-relaxed text-[#6E7782]">
                  {COMPATIBILITY_DISCLAIMER}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-white/[0.08] bg-[#15191E] py-16 lg:py-24">
        <Container>
          <div className="flex items-end justify-between gap-4 border-b border-white/[0.1] pb-5">
            <div>
              <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#B2DC24]">
                Explore More
              </p>
              <h2 className="display-title mt-1.5 text-3xl text-[#F5F7F9]">
                Related Product Categories
              </h2>
            </div>
            <Link
              href="/products"
              className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#B2DC24] hover:underline"
            >
              View All Six →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((related) => (
              <ProductCard key={related.slug} product={related} />
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
