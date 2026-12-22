"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Eye } from "lucide-react";

export function ProductCard({ product, index = 0, onQuickView }) {
  const prefersReducedMotion = useReducedMotion();

  const cardMotion = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: "some" },
        transition: {
          duration: 0.45,
          delay: Math.min(index * 0.05, 0.25),
          ease: [0.22, 1, 0.36, 1],
        },
      };

  const Wrapper = prefersReducedMotion ? "article" : motion.article;

  return (
    <Wrapper
      {...cardMotion}
      className="group relative flex h-full flex-col overflow-hidden border border-white/[0.12] bg-[#15191E] transition-all duration-200 hover:-translate-y-1 hover:border-[#B2DC24]"
    >
      {/* Animated top accent edge */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[3px] origin-left scale-x-0 bg-[#B2DC24] transition-transform duration-300 group-hover:scale-x-100"
      />

      <div className="relative block aspect-[4/3] w-full overflow-hidden border-b border-white/[0.08] bg-[#0F1215]">
        <Link
          href={`/products/${product.slug}`}
          className="relative block h-full w-full"
        >
          <Image
            src={product.image}
            alt={product.imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </Link>
        <span className="pointer-events-none absolute left-0 top-0 bg-[#0F1215]/92 px-3 py-1.5 font-display text-xs font-extrabold uppercase tracking-[0.16em] text-[#B2DC24]">
          {product.category}
        </span>

        {onQuickView && (
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 border border-white/25 bg-[#0F1215]/90 px-3 py-1.5 font-display text-xs font-bold uppercase tracking-[0.12em] text-[#F5F7F9] opacity-100 backdrop-blur-sm transition-all hover:border-[#B2DC24] hover:bg-[#B2DC24] hover:text-[#0F1215] sm:translate-y-2 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100"
            aria-label={`Quick view ${product.name}`}
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Quick View</span>
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-2xl font-extrabold uppercase tracking-[0.03em] text-[#F5F7F9] transition-colors group-hover:text-[#B2DC24]">
            <Link href={`/products/${product.slug}`}>{product.name}</Link>
          </h3>
        </div>

        <p className="mt-2.5 flex-1 text-xs leading-relaxed text-[#9AA3AE] sm:text-sm">
          {product.tagline}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {product.compatibleModels.slice(0, 3).map((item) => (
            <span
              key={item.brand}
              className="border border-white/[0.08] bg-[#0F1215] px-2 py-0.5 text-[10.5px] uppercase tracking-[0.06em] text-[#9AA3AE]"
            >
              {item.brand}
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4">
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex items-center gap-2 font-display text-sm font-extrabold uppercase tracking-[0.14em] text-[#B2DC24] transition-colors hover:text-[#F5F7F9]"
          >
            <span>View Product</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
          <Link
            href={`/contact?product=${encodeURIComponent(product.name)}`}
            className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#C8CFD8] transition-colors hover:text-[#F5F7F9]"
          >
            Enquire
          </Link>
        </div>
      </div>
    </Wrapper>
  );
}
