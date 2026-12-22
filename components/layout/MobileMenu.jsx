"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowRight, Globe2 } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { Logo } from "@/components/common/Logo";
import { Button } from "@/components/common/Button";
import { cn } from "@/lib/utils";

export function MobileMenu({ isOpen, onClose, pathname }) {
  useEffect(() => {
    if (!isOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#04060A]/85 backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-0 flex h-full w-full max-w-sm flex-col border-l border-[#C6CFDA]/15 bg-[#0D131D] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#C6CFDA]/10 px-6 py-5">
              <Logo showSubtitle={false} />
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 items-center justify-center border border-[#C6CFDA]/20 bg-[#141D29] text-[#F5F7FA] hover:border-[#7DB9FF]"
                aria-label="Close navigation menu"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-4 py-6">
              <ul className="space-y-1.5">
                {COMPANY_INFO.navigation.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className={cn(
                          "flex items-center justify-between border px-4 py-3 text-sm font-semibold transition-colors",
                          active
                            ? "border-[#398BFF]/60 bg-[#398BFF]/15 text-[#7DB9FF]"
                            : "border-transparent text-[#C6CFDA] hover:border-[#C6CFDA]/10 hover:bg-[#141D29] hover:text-[#F5F7FA]"
                        )}
                      >
                        <span>{item.label}</span>
                        {active && <span className="h-2 w-2 bg-[#398BFF]" />}
                      </Link>
                    </li>
                  );
                })}
                <li>
                  <Link
                    href="/export-enquiry"
                    onClick={onClose}
                    className={cn(
                      "flex items-center justify-between border px-4 py-3 text-sm font-semibold transition-colors",
                      isActive("/export-enquiry")
                        ? "border-[#398BFF]/60 bg-[#398BFF]/15 text-[#7DB9FF]"
                        : "border-transparent text-[#C6CFDA] hover:border-[#C6CFDA]/10 hover:bg-[#141D29] hover:text-[#F5F7FA]"
                    )}
                  >
                    <span className="inline-flex items-center gap-2">
                      <Globe2 className="h-4 w-4 text-[#7DB9FF]" aria-hidden="true" />
                      Export Enquiry
                    </span>
                  </Link>
                </li>
              </ul>
            </nav>

            <div className="space-y-2.5 border-t border-[#C6CFDA]/10 bg-[#07090D] px-6 py-5">
              <Button
                href="/contact"
                variant="primary"
                size="md"
                className="w-full"
                onClick={onClose}
              >
                <span>Business Enquiry</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                href="/export-enquiry"
                variant="secondary"
                size="sm"
                className="w-full"
                onClick={onClose}
              >
                <Globe2 className="h-3.5 w-3.5 text-[#7DB9FF]" aria-hidden="true" />
                <span>Export Enquiry</span>
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
