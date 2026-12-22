"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ArrowRight, Phone, Mail, Globe2 } from "lucide-react";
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
      {/* Enterprise Top Utility Bar */}
      <div className="hidden border-b border-white/[0.08] bg-[#0B0D10] text-[11px] text-[#9AA3AE] md:block">
        <div className="mx-auto flex h-9 w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          <div className="flex items-center gap-4 uppercase tracking-[0.18em]">
            <span className="inline-flex items-center gap-2 text-[#C8CFD8]">
              <span className="h-1.5 w-1.5 bg-[#B2DC24]" aria-hidden="true" />
              Est. 1988 · New Delhi, India
            </span>
            <span className="text-white/15">|</span>
            <span>Two-Wheeler Plastic Painted Body Components</span>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={`tel:${COMPANY_INFO.contact.phones[0].replace(/[^+\d]/g, "")}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#B2DC24]"
            >
              <Phone className="h-3 w-3 text-[#B2DC24]" aria-hidden="true" />
              <span>{COMPANY_INFO.contact.phones[0]}</span>
            </a>
            <a
              href={`mailto:${COMPANY_INFO.contact.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#B2DC24]"
            >
              <Mail className="h-3 w-3 text-[#B2DC24]" aria-hidden="true" />
              <span>{COMPANY_INFO.contact.email}</span>
            </a>
            <Link
              href="/export-enquiry"
              className="inline-flex items-center gap-1 font-semibold uppercase tracking-[0.14em] text-[#B2DC24] transition-colors hover:text-[#F5F7F9]"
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
            ? "glass-header shadow-[0_14px_38px_-16px_rgba(0,0,0,0.9)]"
            : "border-b border-white/[0.08] bg-[#0F1215]/95 backdrop-blur-md"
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
                    "relative px-3.5 py-2 font-display text-[15px] font-bold uppercase tracking-[0.12em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B2DC24]",
                    active
                      ? "text-[#F5F7F9]"
                      : "text-[#9AA3AE] hover:text-[#F5F7F9]"
                  )}
                >
                  {item.label}
                  {active && (
                    <span
                      className="absolute inset-x-3.5 -bottom-[1px] h-[3px] bg-[#B2DC24]"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <Button href="/contact" variant="primary" size="sm">
              <span>Get in Touch</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-white/15 bg-white/[0.04] text-[#F5F7F9] transition-colors hover:border-[#B2DC24] lg:hidden"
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
