"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}) {
  const prefersReducedMotion = useReducedMotion();
  const isCentered = align === "center";

  const Wrapper = prefersReducedMotion ? "div" : motion.div;
  const wrapperProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: "some" },
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <Wrapper
      {...wrapperProps}
      className={cn(
        "max-w-3xl",
        isCentered && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "mb-3 inline-flex items-center gap-3 font-display text-sm font-bold uppercase tracking-[0.22em] text-[#B2DC24]",
            isCentered && "justify-center"
          )}
        >
          <span className="h-[2px] w-7 bg-[#B2DC24]" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2 className="display-title text-3xl text-[#F5F7F9] sm:text-4xl lg:text-[2.95rem]">
        <span className="metallic-heading">{title}</span>
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#9AA3AE] sm:text-[17px]">
          {description}
        </p>
      )}
    </Wrapper>
  );
}
