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
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative flex min-h-[calc(100vh-114px)] max-h-[860px] items-center overflow-hidden bg-[#0F1215]"
    >
      {/* Full-bleed Industrial Background */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-manufacturing.jpg"
          alt="Illustrative dark-lit precision plastic injection molding manufacturing facility"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-82"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0F1215]/96 via-[#0F1215]/70 to-[#0F1215]/18"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0F1215] via-transparent to-[#0F1215]/45"
          aria-hidden="true"
        />
        {/* Subtle interactive pointer spotlight */}
        {!prefersReducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-500"
            style={{
              background: `radial-gradient(520px circle at ${spotlight.x}% ${spotlight.y}%, rgba(178, 220, 36, 0.11), transparent 65%)`,
            }}
          />
        )}
      </div>

      {/* Subtle architectural corner markers */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-5 top-5 hidden h-5 w-5 border-l-2 border-t-2 border-[#B2DC24]/50 lg:block"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-5 top-5 hidden h-5 w-5 border-r-2 border-t-2 border-[#B2DC24]/50 lg:block"
      />

      <Container className="relative z-10 py-16 lg:py-22">
        <div className="grid items-end gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.div {...containerMotion} className="max-w-4xl">
            <div className="mb-5 inline-flex items-center gap-3 font-display text-sm font-bold uppercase tracking-[0.26em] text-[#B2DC24]">
              <span className="h-[2px] w-8 bg-[#B2DC24]" aria-hidden="true" />
              <span>Poonam Industries · New Delhi · Est. 1988</span>
            </div>

            <h1 className="display-title text-[2.6rem] text-[#F5F7F9] sm:text-[3.75rem] lg:text-[4.5rem]">
              <span className="block">ENGINEERING</span>
              <span className="block">EXCELLENCE.</span>
              <span className="block text-[#B2DC24]">BUILT FOR</span>
              <span className="block text-[#B2DC24]">THE FUTURE.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#E2E8F0]/90 sm:text-lg">
              Precision injection-molded, PU-painted plastic body components for
              two-wheelers — built for fitment accuracy, surface durability, and
              dependable domestic &amp; export supply.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button href="/products" variant="primary" size="lg">
                <span>Explore Our Products</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/about" variant="secondary" size="lg">
                <span>Discover Our Company</span>
              </Button>
            </div>
          </motion.div>

          {/* Architectural Right Feature Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:justify-self-end lg:block"
          >
            <div className="w-[300px] border border-white/15 bg-[#0F1215]/85 p-5 backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-white/[0.1] pb-3">
                <span className="font-display text-xs font-extrabold uppercase tracking-[0.2em] text-[#B2DC24]">
                  Live Division Snapshot
                </span>
                <span className="h-2 w-2 bg-[#B2DC24]" aria-hidden="true" />
              </div>
              <div className="mt-4 space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[#9AA3AE] uppercase tracking-[0.1em]">
                    Core Lines
                  </span>
                  <span className="font-display text-base font-extrabold text-[#F5F7F9]">
                    06 Families
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#9AA3AE] uppercase tracking-[0.1em]">
                    Surface Finish
                  </span>
                  <span className="font-display text-base font-extrabold text-[#F5F7F9]">
                    PU Paint Shop
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#9AA3AE] uppercase tracking-[0.1em]">
                    Delhi Units
                  </span>
                  <span className="font-display text-base font-extrabold text-[#F5F7F9]">
                    03 Locations
                  </span>
                </div>
              </div>
              <a
                href="#company-intro"
                className="mt-5 flex items-center justify-between border-t border-white/[0.1] pt-3 font-display text-xs font-bold uppercase tracking-[0.18em] text-[#B2DC24] hover:text-[#F5F7F9]"
              >
                <span>Scroll to Explore</span>
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
