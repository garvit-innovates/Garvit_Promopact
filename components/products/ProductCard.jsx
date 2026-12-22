"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Eye } from "lucide-react";

export function ProductCard({ product, onQuickView }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden border border-white/[0.12] bg-[#0D131D] transition-all duration-200 hover:-translate-y-1 hover:border-[#398BFF]">
      {/* Animated top accent edge */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[3px] origin-left scale-x-0 bg-[#398BFF] transition-transform duration-300 group-hover:scale-x-100"
      />

      <div className="relative block aspect-[4/3] w-full overflow-hidden border-b border-white/[0.08] bg-[#07090D]">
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
        <span className="pointer-events-none absolute left-0 top-0 bg-[#07090D]/92 px-3 py-1.5 font-display text-xs font-bold uppercase tracking-[0.14em] text-[#398BFF]">
          {product.category}
        </span>

        {onQuickView && (
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 border border-white/25 bg-[#07090D]/92 px-3 py-1.5 text-xs font-semibold text-[#F5F7FA] backdrop-blur-sm transition-colors hover:border-[#398BFF] hover:bg-[#398BFF] hover:text-[#F5F7FA]"
            aria-label={`Quick view ${product.name}`}
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Quick View</span>
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-bold tracking-[-0.015em] text-[#F5F7FA] transition-colors group-hover:text-[#398BFF]">
          <Link href={`/products/${product.slug}`}>{product.name}</Link>
        </h3>

        <p className="mt-2.5 flex-1 text-xs leading-relaxed text-[#A0AAB8] sm:text-sm">
          {product.tagline}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {product.compatibleModels.slice(0, 3).map((item) => (
            <span
              key={item.brand}
              className="border border-white/[0.08] bg-[#07090D] px-2 py-0.5 text-[10.5px] uppercase tracking-[0.06em] text-[#A0AAB8]"
            >
              {item.brand}
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4">
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#398BFF] transition-colors hover:text-[#F5F7FA]"
          >
            <span>View Product</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
          <Link
            href={`/contact?product=${encodeURIComponent(product.name)}`}
            className="text-xs font-medium text-[#C6CFDA] transition-colors hover:text-[#F5F7FA]"
          >
            Enquire
          </Link>
        </div>
      </div>
    </article>
  );
}
