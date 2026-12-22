import Link from "next/link";
import { MapPin, ArrowRight, Globe2 } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { PRODUCTS } from "@/data/products";
import { Logo } from "@/components/common/Logo";
import { Container } from "@/components/common/Container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-[#C6CFDA]/12 bg-[#07090D]">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        aria-hidden="true"
        style={{
          backgroundImage: "url('/images/bg-about-heritage.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "bottom center",
        }}
      />
      <Container className="relative z-10 py-16 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.85fr_0.95fr_1.25fr]">
          {/* Brand */}
          <div className="space-y-5">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-[#A0AAB8]">
              Originating in {COMPANY_INFO.foundedYear} in {COMPANY_INFO.region}{" "}
              as {COMPANY_INFO.formerName}, manufacturing and exporting plastic
              painted body components for two-wheelers.
            </p>
            <p className="border-l-2 border-[#398BFF] pl-3 text-xs font-medium tracking-[0.04em] text-[#C6CFDA]">
              Injection Molding · PU Paint Shop · Export Supply
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="font-display text-sm font-bold text-[#F5F7FA]">
              Quick Links
            </h4>
            <ul className="mt-5 space-y-2.5 text-sm text-[#A0AAB8]">
              {COMPANY_INFO.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#7DB9FF]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/export-enquiry"
                  className="transition-colors hover:text-[#7DB9FF]"
                >
                  Export Enquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-display text-sm font-bold text-[#F5F7FA]">
              Products
            </h4>
            <ul className="mt-5 space-y-2.5 text-sm text-[#A0AAB8]">
              {PRODUCTS.map((product) => (
                <li key={product.slug}>
                  <Link
                    href={`/products/${product.slug}`}
                    className="transition-colors hover:text-[#7DB9FF]"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Enquiry Channels (No Invented Details) */}
          <div>
            <h4 className="font-display text-sm font-bold text-[#F5F7FA]">
              Connect With Us
            </h4>
            <div className="mt-5 space-y-4 text-sm text-[#A0AAB8]">
              <p className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#7DB9FF]"
                  aria-hidden="true"
                />
                <span>{COMPANY_INFO.contact.regionLabel}</span>
              </p>
              <p className="text-xs leading-relaxed text-[#A0AAB8]">
                {COMPANY_INFO.contact.directChannelNote}
              </p>
              <div className="flex flex-col gap-2.5 pt-1">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#7DB9FF] transition-colors hover:text-[#F5F7FA]"
                >
                  <span>Business Enquiry</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/export-enquiry"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#C6CFDA] transition-colors hover:text-[#7DB9FF]"
                >
                  <Globe2 className="h-4 w-4 text-[#398BFF]" aria-hidden="true" />
                  <span>International Export Desk</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-[#C6CFDA]/10 pt-8 text-xs text-[#A0AAB8] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-[#F5F7FA]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="transition-colors hover:text-[#F5F7FA]"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
