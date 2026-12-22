"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/common/Button";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [spotlight, setSpotlight] = useState({ x: 70, y: 40 });

  const handleMouseMove = (event) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative flex min-h-[calc(100vh-114px)] max-h-[860px] items-center overflow-hidden bg-[#07090D]"
    >
      {/* Full-width Cinematic Industrial Background */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-manufacturing.jpg"
          alt="Illustrative precision plastic injection molding manufacturing facility"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-80 brightness-110"
        />
        {/* Left-focused dark obsidian scrim so headline pops effortlessly */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(95deg, rgba(7,9,13,0.97) 0%, rgba(7,9,13,0.90) 36%, rgba(7,9,13,0.62) 58%, rgba(7,9,13,0.22) 82%, rgba(7,9,13,0.14) 100%)",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#07090D] via-transparent to-[#07090D]/40"
          aria-hidden="true"
        />
        {/* Subtle ambient automotive blue lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-[12%] h-[440px] w-[440px] rounded-full bg-[#398BFF]/[0.14] blur-[120px]"
        />
        {!prefersReducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-500"
            style={{
              background: `radial-gradient(560px circle at ${spotlight.x}% ${spotlight.y}%, rgba(57, 139, 255, 0.12), transparent 65%)`,
            }}
          />
        )}
      </div>

      <Container className="relative z-10 py-16 lg:py-24">
        <div className="grid items-end gap-12 lg:grid-cols-[1.24fr_0.76fr]">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.92, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <div className="mb-5 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#7DB9FF]">
              <span className="h-[2px] w-7 bg-[#398BFF]" aria-hidden="true" />
              <span>Poonam Industries · New Delhi · Est. 1988</span>
            </div>

            <h1 className="display-title text-4xl font-extrabold text-[#F5F7FA] drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)] sm:text-5xl lg:text-[4.1rem] lg:leading-[1.06]">
              <span className="block">Precision in Every Part.</span>
              <span className="mt-1.5 block text-[#7DB9FF]">
                Excellence in Every Detail.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#C6CFDA] drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)] sm:text-lg">
              Delivering precision-engineered two-wheeler body components
              through advanced manufacturing processes, refined finishing and a
              commitment to dependable quality.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button href="/products" variant="primary" size="lg">
                <span>Explore Products</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="/manufacturing" variant="secondary" size="lg">
                <span>Discover Our Capabilities</span>
              </Button>
            </div>
          </motion.div>

          {/* Subtle Elevated Overview Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.9, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block lg:justify-self-end"
          >
            <div className="w-[310px] border border-[#C6CFDA]/18 bg-[#0D131D]/82 p-6 backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-[#C6CFDA]/12 pb-3.5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7DB9FF]">
                  Manufacturing Snapshot
                </span>
                <span className="h-2 w-2 bg-[#398BFF]" aria-hidden="true" />
              </div>
              <div className="mt-4 space-y-3.5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[#A0AAB8]">Origin</span>
                  <span className="font-display font-bold text-[#F5F7FA]">
                    Est. 1988
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#A0AAB8]">Product Families</span>
                  <span className="font-display font-bold text-[#F5F7FA]">
                    06 Lines
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#A0AAB8]">Surface Finishing</span>
                  <span className="font-display font-bold text-[#F5F7FA]">
                    PU Paint Shop
                  </span>
                </div>
              </div>
              <a
                href="#company-intro"
                className="mt-5 flex items-center justify-between border-t border-[#C6CFDA]/12 pt-3.5 text-xs font-semibold text-[#7DB9FF] transition-colors hover:text-[#F5F7FA]"
              >
                <span>Scroll to explore</span>
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </Container>

      {/* Bottom centered scroll indicator for mobile/tablet */}
      <a
        href="#company-intro"
        aria-label="Scroll to company introduction"
        className="absolute bottom-5 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#A0AAB8] lg:hidden"
      >
        <span>Scroll</span>
        <ChevronDown className="h-4 w-4 text-[#7DB9FF]" aria-hidden="true" />
      </a>
    </section>
  );
}
