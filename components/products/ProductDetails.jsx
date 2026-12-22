"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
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
import { cn } from "@/lib/utils";

export function ProductDetails({ product, relatedProducts }) {
  const gallery =
    product.gallery && product.gallery.length > 0
      ? product.gallery
      : [
          {
            src: product.image,
            alt: product.imageAlt,
            caption: product.imageNote,
          },
        ];

  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const activeSlide = gallery[activeIndex];

  return (
    <div className="bg-[#07090D]">
      <section className="relative overflow-hidden border-b border-[#C6CFDA]/10 bg-[#0D131D] py-10 lg:py-16">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.08]"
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
            className="mb-8 flex flex-wrap items-center gap-2 text-xs font-medium text-[#A0AAB8]"
          >
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-[#C6CFDA] transition-colors hover:text-[#7DB9FF]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Products Catalogue
            </Link>
            <span className="text-[#6E7B8D]">/</span>
            <span>{product.category}</span>
            <span className="text-[#6E7B8D]">/</span>
            <span className="text-[#F5F7FA]">{product.name}</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-[1.06fr_0.94fr] lg:items-start lg:gap-14">
            {/* Interactive Product Gallery */}
            <div className="space-y-3">
              <div className="overflow-hidden border border-[#C6CFDA]/15 bg-[#141D29] shadow-luxury">
                <div className="relative aspect-[4/3] w-full bg-[#07090D]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSlide.src}
                      initial={prefersReducedMotion ? false : { opacity: 0.7 }}
                      animate={{ opacity: 1 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0.7 }}
                      transition={{ duration: 0.2 }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={activeSlide.src}
                        alt={activeSlide.alt}
                        fill
                        priority={activeIndex === 0}
                        sizes="(max-width: 1024px) 100vw, 52vw"
                        className="object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-[#C6CFDA]/10 bg-[#0D131D] px-4 py-3 text-xs text-[#A0AAB8]">
                  <span className="inline-flex items-center gap-2">
                    <Info
                      className="h-3.5 w-3.5 shrink-0 text-[#7DB9FF]"
                      aria-hidden="true"
                    />
                    <span>{activeSlide.caption}</span>
                  </span>
                  <span className="font-mono text-[11px] text-[#6E7B8D]">
                    {activeIndex + 1} / {gallery.length}
                  </span>
                </div>
              </div>

              {gallery.length > 1 && (
                <div className="grid grid-cols-4 gap-2.5">
                  {gallery.map((item, idx) => {
                    const selected = idx === activeIndex;
                    return (
                      <button
                        key={item.src}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`View gallery image ${idx + 1}: ${item.caption}`}
                        aria-pressed={selected}
                        className={cn(
                          "relative aspect-[4/3] overflow-hidden border bg-[#141D29] transition-all",
                          selected
                            ? "border-[#398BFF] ring-1 ring-[#398BFF]/50"
                            : "border-[#C6CFDA]/12 opacity-70 hover:opacity-100"
                        )}
                      >
                        <Image
                          src={item.src}
                          alt={item.alt}
                          fill
                          sizes="120px"
                          className="object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Product Overview */}
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="bg-[#398BFF]/15 border border-[#398BFF]/35 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7DB9FF]">
                  {product.category}
                </span>
                <span className="font-mono text-xs text-[#A0AAB8]">
                  Series: {product.skuPlaceholder}
                </span>
              </div>

              <h1 className="display-title mt-5 text-4xl text-[#F5F7FA] sm:text-5xl">
                <span className="metallic-heading">{product.name}</span>
              </h1>

              <p className="mt-4 text-base font-medium leading-relaxed text-[#C6CFDA]">
                {product.tagline}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#A0AAB8] sm:text-[15px]">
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
                  <Globe2 className="h-4 w-4 text-[#7DB9FF]" aria-hidden="true" />
                  <span>Export Enquiry</span>
                </Button>
              </div>

              <div className="mt-10 border border-[#C6CFDA]/12 bg-[#141D29]/85 p-6">
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7DB9FF]">
                  Key Features
                </h2>
                <ul className="mt-4 space-y-3">
                  {product.highlights.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-[#C6CFDA]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#7DB9FF]"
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
            <div className="overflow-hidden border border-[#C6CFDA]/12 bg-[#141D29]">
              <div className="border-b border-[#C6CFDA]/10 px-6 py-5">
                <h2 className="display-title text-2xl text-[#F5F7FA]">
                  Technical Specifications
                </h2>
                <p className="mt-1 text-xs text-[#A0AAB8]">
                  Detailed model-wise datasheets and resin grades are confirmed
                  upon quotation.
                </p>
              </div>
              <dl className="divide-y divide-[#C6CFDA]/[0.08]">
                {product.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid gap-1 px-6 py-4 sm:grid-cols-[0.42fr_0.58fr] sm:gap-4"
                  >
                    <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-[#A0AAB8]">
                      {spec.label}
                    </dt>
                    <dd
                      className={
                        spec.verified
                          ? "text-sm font-medium text-[#F5F7FA]"
                          : "text-sm text-[#C6CFDA]"
                      }
                    >
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="space-y-6">
              <div className="border border-[#C6CFDA]/12 bg-[#141D29] p-6">
                <div className="flex items-center gap-2.5">
                  <Wrench className="h-4 w-4 text-[#7DB9FF]" aria-hidden="true" />
                  <h2 className="display-title text-xl text-[#F5F7FA]">
                    Applications
                  </h2>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-[#A0AAB8]">
                  {product.applications.map((app) => (
                    <li key={app} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#398BFF]" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-[#C6CFDA]/12 bg-[#141D29] p-6">
                <h2 className="display-title text-xl text-[#F5F7FA]">
                  Compatible Brands &amp; Models
                </h2>
                <div className="mt-4 space-y-3">
                  {product.compatibleModels.map((entry) => (
                    <div
                      key={entry.brand}
                      className="border border-[#C6CFDA]/10 bg-[#0D131D] p-3.5"
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7DB9FF]">
                        {entry.brand}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {entry.models.map((model) => (
                          <span
                            key={model}
                            className="border border-[#C6CFDA]/10 bg-[#141D29] px-2.5 py-1 text-xs text-[#C6CFDA]"
                          >
                            {model}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-[11px] leading-relaxed text-[#6E7B8D]">
                  {COMPATIBILITY_DISCLAIMER}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-[#C6CFDA]/10 bg-[#0D131D] py-16 lg:py-24">
        <Container>
          <div className="flex items-end justify-between gap-4 border-b border-[#C6CFDA]/10 pb-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7DB9FF]">
                Explore More
              </p>
              <h2 className="display-title mt-1.5 text-3xl text-[#F5F7FA]">
                Related Product Categories
              </h2>
            </div>
            <Link
              href="/products"
              className="text-xs font-semibold text-[#7DB9FF] hover:underline"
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
