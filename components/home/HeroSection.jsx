"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/common/Button";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  const containerMotion = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <section className="relative flex min-h-[calc(100vh-78px)] max-h-[860px] items-center overflow-hidden bg-[#0F1215]">
      {/* Full-bleed Industrial Background */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-manufacturing.jpg"
          alt="Illustrative dark-lit precision plastic injection molding manufacturing facility"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-78"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0F1215]/95 via-[#0F1215]/72 to-[#0F1215]/20"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0F1215] via-transparent to-[#0F1215]/55"
          aria-hidden="true"
        />
      </div>

      <Container className="relative z-10 py-20 lg:py-24">
        <motion.div {...containerMotion} className="max-w-4xl">
          <div className="mb-5 inline-flex items-center gap-3 font-display text-sm font-bold uppercase tracking-[0.26em] text-[#B2DC24]">
            <span className="h-[2px] w-8 bg-[#B2DC24]" aria-hidden="true" />
            <span>Poonam Industries · New Delhi · Est. 1988</span>
          </div>

          <h1 className="display-title text-[3.4rem] text-[#F5F7F9] sm:text-[4.9rem] lg:text-[6.1rem]">
            <span className="block">ENGINEERING</span>
            <span className="block">EXCELLENCE.</span>
            <span className="block text-[#B2DC24]">BUILT FOR THE</span>
            <span className="block text-[#B2DC24]">FUTURE.</span>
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
      </Container>
    </section>
  );
}
