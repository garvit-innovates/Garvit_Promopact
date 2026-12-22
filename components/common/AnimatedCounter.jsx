"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

export function AnimatedCounter({ target, suffix = "", pad = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: "some" });
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(
    pad ? String(target).padStart(pad, "0") : String(target)
  );

  useEffect(() => {
    if (!isInView || prefersReducedMotion) return;

    const startTime = performance.now();
    const duration = 900;
    let rafId;

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      setDisplay(pad ? String(current).padStart(pad, "0") : String(current));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, prefersReducedMotion, target, pad]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}
