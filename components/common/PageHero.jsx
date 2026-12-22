import Image from "next/image";
import { Container } from "@/components/common/Container";

export function PageHero({
  eyebrow,
  title,
  description,
  backgroundImage = "/images/hero-manufacturing.jpg",
  backgroundAlt = "Illustrative dark industrial manufacturing environment",
  children,
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.12] bg-[#07090D] py-16 lg:py-24">
      {/* Cinematic Reflective Background Photo */}
      <div className="absolute inset-0">
        <Image
          src={backgroundImage}
          alt={backgroundAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-42"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#07090D]/95 via-[#07090D]/78 to-[#07090D]/45"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#07090D] via-transparent to-[#07090D]/55"
          aria-hidden="true"
        />
        <div
          className="metallic-sheen pointer-events-none absolute inset-0"
          aria-hidden="true"
        />
        <div
          className="industrial-grid pointer-events-none absolute inset-0 opacity-35"
          aria-hidden="true"
        />
      </div>

      {/* Crisp Top Volt Accent Bar & Subtle Blueprint Gear Reflection */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#398BFF] via-[#398BFF]/50 to-transparent"
        aria-hidden="true"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 240 240"
        className="pointer-events-none absolute -right-14 -top-12 h-72 w-72 text-[#398BFF]/[0.07] hidden md:block"
        fill="none"
      >
        <circle cx="120" cy="120" r="88" stroke="currentColor" strokeWidth="1.5" strokeDasharray="10 8" />
        <circle cx="120" cy="120" r="62" stroke="currentColor" strokeWidth="1" />
        <circle cx="120" cy="120" r="24" stroke="currentColor" strokeWidth="1.5" />
        <path d="M120 12V228M12 120H228" stroke="currentColor" strokeWidth="0.8" />
      </svg>

      <Container className="relative z-10">
        <div className="max-w-4xl">
          {eyebrow && (
            <div className="mb-4 inline-flex items-center gap-3 font-display text-xs font-bold uppercase tracking-[0.26em] text-[#398BFF] sm:text-sm">
              <span className="h-[2px] w-7 bg-[#398BFF]" aria-hidden="true" />
              <span>{eyebrow}</span>
            </div>
          )}
          <h1 className="display-title text-4xl text-[#F5F7FA] sm:text-5xl lg:text-[3.8rem]">
            <span className="metallic-heading">{title}</span>
          </h1>
          {description && (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#C6CFDA] sm:text-lg">
              {description}
            </p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </Container>
    </section>
  );
}
