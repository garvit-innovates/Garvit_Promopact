"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function ProductCard({ product, index = 0 }) {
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
      className="group flex h-full flex-col overflow-hidden border border-white/[0.12] bg-[#0E1420] transition-all duration-200 hover:border-[#3285FF]"
    >
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[4/3] w-full overflow-hidden border-b border-white/[0.08] bg-[#131C29]"
      >
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="absolute left-0 top-0 bg-[#080B12]/90 px-3 py-1.5 font-display text-xs font-bold uppercase tracking-[0.16em] text-[#55B6FF]">
          {product.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-2xl font-extrabold uppercase tracking-[0.03em] text-[#F5F7FA] transition-colors group-hover:text-[#55B6FF]">
            <Link href={`/products/${product.slug}`}>{product.name}</Link>
          </h3>
        </div>

        <p className="mt-2.5 flex-1 text-xs leading-relaxed text-[#929EAE] sm:text-sm">
          {product.tagline}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {product.compatibleModels.slice(0, 3).map((item) => (
            <span
              key={item.brand}
              className="border border-white/[0.08] bg-[#080B12] px-2 py-0.5 text-[10.5px] uppercase tracking-[0.06em] text-[#929EAE]"
            >
              {item.brand}
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4">
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex items-center gap-2 font-display text-sm font-extrabold uppercase tracking-[0.14em] text-[#55B6FF] transition-colors hover:text-[#F5F7FA]"
          >
            <span>View Product</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          <Link
            href={`/contact?product=${encodeURIComponent(product.name)}`}
            className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#C8D0DC] transition-colors hover:text-[#F5F7FA]"
          >
            Enquire
          </Link>
        </div>
      </div>
    </Wrapper>
  );
}
