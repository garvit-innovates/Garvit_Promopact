"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/common/Button";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [spotlight, setSpotlight] = useState({ x: 68, y: 42 });

  const handleMouseMove = (event) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y });
  };

  const containerMotion = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative flex min-h-[calc(100vh-114px)] max-h-[840px] items-center overflow-hidden bg-[#151A20]"
    >
      {/* Brighter, Cleaner Industrial Background */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-manufacturing.jpg"
          alt="Illustrative precision plastic injection molding manufacturing facility"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-90 brightness-125 contrast-105"
        />
        {/* Left-focused dark scrim so text pops while right factory stays luminous */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(95deg, rgba(8,10,14,0.96) 0%, rgba(8,10,14,0.90) 34%, rgba(8,10,14,0.62) 56%, rgba(8,10,14,0.18) 80%, rgba(8,10,14,0.08) 100%)",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0F1215]/90 via-transparent to-[#0F1215]/28"
          aria-hidden="true"
        />
        {!prefersReducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-500"
            style={{
              background: `radial-gradient(560px circle at ${spotlight.x}% ${spotlight.y}%, rgba(178, 220, 36, 0.12), transparent 65%)`,
            }}
          />
        )}
      </div>

      <Container className="relative z-10 py-16 lg:py-24">
        <div className="grid items-end gap-12 lg:grid-cols-[1.22fr_0.78fr]">
          <motion.div {...containerMotion} className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#B2DC24]">
              <span className="h-[2px] w-7 bg-[#B2DC24]" aria-hidden="true" />
              <span>Poonam Industries · New Delhi · Est. 1988</span>
            </div>

            <h1 className="display-title text-4xl font-extrabold text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)] sm:text-5xl lg:text-[4.15rem] lg:leading-[1.06]">
              <span className="block">Engineering Excellence.</span>
              <span className="mt-1 block text-[#B2DC24]">
                Built for the Future.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#EEF2F6] drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)] sm:text-lg">
              Precision injection-molded, PU-painted plastic body components for
              two-wheelers — built for fitment accuracy, surface durability, and
              dependable domestic &amp; export supply.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button href="/products" variant="primary" size="lg">
                <span>Explore Our Products</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                href="/about"
                variant="secondary"
                size="lg"
                className="bg-[#0F1215]/70 backdrop-blur-sm"
              >
                <span>Discover Our Company</span>
              </Button>
            </div>
          </motion.div>

          {/* Clean Right Feature Snapshot Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block lg:justify-self-end"
          >
            <div className="w-[310px] border border-white/20 bg-[#0F1215]/78 p-6 backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-white/15 pb-3.5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B2DC24]">
                  Division Snapshot
                </span>
                <span className="h-2 w-2 bg-[#B2DC24]" aria-hidden="true" />
              </div>
              <div className="mt-4 space-y-3.5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[#C8CFD8]">Core Lines</span>
                  <span className="font-display font-bold text-white">
                    06 Families
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#C8CFD8]">Surface Finish</span>
                  <span className="font-display font-bold text-white">
                    PU Paint Shop
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#C8CFD8]">Delhi Units</span>
                  <span className="font-display font-bold text-white">
                    03 Locations
                  </span>
                </div>
              </div>
              <a
                href="#company-intro"
                className="mt-5 flex items-center justify-between border-t border-white/15 pt-3.5 text-xs font-semibold text-[#B2DC24] transition-colors hover:text-white"
              >
                <span>Scroll to explore</span>
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
