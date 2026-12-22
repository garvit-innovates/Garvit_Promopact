"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ArrowRight, Globe2, MapPin } from "lucide-react";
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
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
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
      {/* Subtle Corporate Utility Bar — No Invented Contact Info */}
      <div className="hidden border-b border-[#C6CFDA]/[0.09] bg-[#07090D] text-[11px] text-[#A0AAB8] md:block">
        <div className="mx-auto flex h-9 w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-2 text-[#C6CFDA]">
              <MapPin className="h-3 w-3 text-[#7DB9FF]" aria-hidden="true" />
              Est. {COMPANY_INFO.foundedYear} · {COMPANY_INFO.region}
            </span>
            <span className="text-[#C6CFDA]/20">|</span>
            <span>Two-Wheeler Plastic Painted Body Components</span>
          </div>

          <div className="flex items-center gap-5">
            <Link
              href="/contact"
              className="transition-colors hover:text-[#F5F7FA]"
            >
              Business Enquiry
            </Link>
            <Link
              href="/export-enquiry"
              className="inline-flex items-center gap-1.5 font-medium text-[#7DB9FF] transition-colors hover:text-[#F5F7FA]"
            >
              <Globe2 className="h-3 w-3" aria-hidden="true" />
              <span>Export Desk</span>
            </Link>
          </div>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-all duration-200",
          isScrolled
            ? "glass-header shadow-[0_14px_40px_-20px_rgba(0,0,0,0.9)]"
            : "border-b border-[#C6CFDA]/[0.09] bg-[#07090D]/90 backdrop-blur-md"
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
                    "relative px-3.5 py-2 text-[14px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DB9FF]",
                    active
                      ? "text-[#F5F7FA]"
                      : "text-[#A0AAB8] hover:text-[#F5F7FA]"
                  )}
                >
                  {item.label}
                  {active && (
                    <span
                      className="absolute inset-x-3.5 -bottom-[1px] h-[2px] bg-[#398BFF]"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Button href="/contact" variant="primary" size="sm">
              <span>Get in Touch</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-[#C6CFDA]/20 bg-[#141D29]/70 text-[#F5F7FA] transition-colors hover:border-[#7DB9FF] lg:hidden"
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
