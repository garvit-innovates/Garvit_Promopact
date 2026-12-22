"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowRight, CheckCircle2, Globe2 } from "lucide-react";
import { Button } from "@/components/common/Button";

export function ProductQuickViewModal({ product, onClose }) {
  useEffect(() => {
    if (!product) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-view-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#050709]/85 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 grid w-full max-w-4xl overflow-hidden border border-white/15 bg-[#15191E] shadow-[0_32px_90px_-15px_rgba(0,0,0,0.95)] md:grid-cols-[1.05fr_0.95fr]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close quick view"
              className="absolute right-3 top-3 z-20 inline-flex h-9 w-9 items-center justify-center border border-white/15 bg-[#0F1215]/90 text-[#F5F7F9] transition-colors hover:border-[#B2DC24] hover:text-[#B2DC24]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="relative aspect-[4/3] w-full bg-[#0F1215] md:aspect-auto md:min-h-[420px]">
              <Image
                src={product.image}
                alt={product.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
              <span className="absolute left-0 top-0 bg-[#B2DC24] px-3 py-1.5 font-display text-xs font-extrabold uppercase tracking-[0.16em] text-[#0F1215]">
                {product.category}
              </span>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F1215] to-transparent px-4 py-3 text-[11px] text-[#9AA3AE]">
                {product.imageNote}
              </div>
            </div>

            <div className="flex max-h-[82vh] flex-col overflow-y-auto p-6 sm:p-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B2DC24]">
                Ref: {product.skuPlaceholder}
              </p>
              <h3
                id="quick-view-title"
                className="display-title mt-2 text-3xl text-[#F5F7F9] sm:text-4xl"
              >
                {product.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#C8CFD8]">
                {product.description}
              </p>

              <div className="mt-5 border-t border-white/[0.1] pt-4">
                <p className="font-display text-xs font-extrabold uppercase tracking-[0.18em] text-[#B2DC24]">
                  Key Highlights
                </p>
                <ul className="mt-3 space-y-2">
                  {product.highlights.slice(0, 3).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs text-[#C8CFD8]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B2DC24]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 border-t border-white/[0.1] pt-4">
                <p className="font-display text-xs font-extrabold uppercase tracking-[0.18em] text-[#9AA3AE]">
                  Referenced Models
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {product.compatibleModels.flatMap((entry) =>
                    entry.models.slice(0, 3).map((m) => (
                      <span
                        key={`${entry.brand}-${m}`}
                        className="border border-white/10 bg-[#0F1215] px-2 py-0.5 text-[11px] text-[#C8CFD8]"
                      >
                        {m}
                      </span>
                    ))
                  )}
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                <Button
                  href={`/products/${product.slug}`}
                  variant="primary"
                  size="md"
                  className="flex-1"
                  onClick={onClose}
                >
                  <span>Full Details</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Link
                  href={`/export-enquiry?product=${encodeURIComponent(product.name)}`}
                  onClick={onClose}
                  className="inline-flex items-center justify-center gap-2 border border-white/20 px-4 py-3 font-display text-xs font-bold uppercase tracking-[0.12em] text-[#F5F7F9] transition-colors hover:border-[#B2DC24] hover:text-[#B2DC24]"
                >
                  <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Export</span>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
