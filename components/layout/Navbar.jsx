"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ArrowRight } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { Logo } from "@/components/common/Logo";
import { Button } from "@/components/common/Button";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-all duration-200",
          isScrolled
            ? "glass-header shadow-[0_14px_38px_-16px_rgba(0,0,0,0.9)]"
            : "border-b border-white/[0.08] bg-[#080B12]/95 backdrop-blur-md"
        )}
      >
        <div className="mx-auto flex h-[78px] w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <Logo />

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {COMPANY_INFO.navigation.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative px-3.5 py-2 font-display text-[15px] font-bold uppercase tracking-[0.12em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#55B6FF]",
                    active
                      ? "text-[#F5F7FA]"
                      : "text-[#929EAE] hover:text-[#F5F7FA]"
                  )}
                >
                  {item.label}
                  {active && (
                    <span
                      className="absolute inset-x-3.5 -bottom-[1px] h-[3px] bg-[#3285FF]"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <Link
              href="/export-enquiry"
              className="font-display text-sm font-bold uppercase tracking-[0.14em] text-[#C8D0DC] transition-colors hover:text-[#55B6FF]"
            >
              Export
            </Link>
            <Button href="/contact" variant="primary" size="sm">
              <span>Get in Touch</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-white/15 bg-white/[0.04] text-[#F5F7FA] transition-colors hover:border-[#55B6FF] lg:hidden"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        pathname={pathname}
      />
    </>
  );
}
