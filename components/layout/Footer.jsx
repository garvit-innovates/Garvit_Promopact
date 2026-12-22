import Link from "next/link";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";
import { PRODUCTS } from "@/data/products";
import { Logo } from "@/components/common/Logo";
import { Container } from "@/components/common/Container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.1] bg-[#0B0D10]">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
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
            <p className="max-w-xs text-sm leading-relaxed text-[#9AA3AE]">
              Originating in {COMPANY_INFO.foundedYear} in Delhi as{" "}
              {COMPANY_INFO.formerName}, manufacturing and exporting plastic
              painted body components for motorcycles and scooters.
            </p>
            <p className="border-l-2 border-[#B2DC24] pl-3 font-display text-xs font-bold uppercase tracking-[0.12em] text-[#C8D0DC]">
              Injection Molding · PU Paint Shop · Export Supply
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="font-display text-sm font-extrabold uppercase tracking-[0.2em] text-[#F5F7F9]">
              Quick Links
            </h4>
            <ul className="mt-5 space-y-2.5 text-sm text-[#9AA3AE]">
              {COMPANY_INFO.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#B2DC24]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/export-enquiry"
                  className="transition-colors hover:text-[#B2DC24]"
                >
                  Export Enquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-display text-sm font-extrabold uppercase tracking-[0.2em] text-[#F5F7F9]">
              Products
            </h4>
            <ul className="mt-5 space-y-2.5 text-sm text-[#9AA3AE]">
              {PRODUCTS.map((product) => (
                <li key={product.slug}>
                  <Link
                    href={`/products/${product.slug}`}
                    className="transition-colors hover:text-[#B2DC24]"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-sm font-extrabold uppercase tracking-[0.2em] text-[#F5F7F9]">
              Contact
            </h4>
            <ul className="mt-5 space-y-3.5 text-sm text-[#9AA3AE]">
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#B2DC24]"
                  aria-hidden="true"
                />
                <span>{COMPANY_INFO.contact.locations[0].address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#B2DC24]"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-1">
                  {COMPANY_INFO.contact.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/[^+\d]/g, "")}`}
                      className="transition-colors hover:text-[#F5F7F9]"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#B2DC24]"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${COMPANY_INFO.contact.email}`}
                  className="break-all transition-colors hover:text-[#F5F7F9]"
                >
                  {COMPANY_INFO.contact.email}
                </a>
              </li>
            </ul>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-[0.14em] text-[#B2DC24] transition-colors hover:text-[#F5F7F9]"
            >
              <span>Request a Quote</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/[0.08] pt-8 text-xs text-[#9AA3AE] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-[#F5F7F9]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="transition-colors hover:text-[#F5F7F9]"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
