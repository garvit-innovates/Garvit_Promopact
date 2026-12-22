import { Container } from "@/components/common/Container";

export function PageHero({ eyebrow, title, description, children }) {
  return (
    <section className="relative overflow-hidden border-b border-white/[0.1] bg-[#15191E] py-16 lg:py-24">
      <div
        className="industrial-grid pointer-events-none absolute inset-0 opacity-45"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#B2DC24] via-[#B2DC24] to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 right-[5%] h-72 w-[520px] rounded-full bg-[#B2DC24]/12 blur-[110px]"
        aria-hidden="true"
      />
      <Container className="relative">
        <div className="max-w-4xl">
          {eyebrow && (
            <div className="mb-4 inline-flex items-center gap-3 font-display text-sm font-bold uppercase tracking-[0.24em] text-[#B2DC24]">
              <span className="h-[2px] w-7 bg-[#B2DC24]" aria-hidden="true" />
              <span>{eyebrow}</span>
            </div>
          )}
          <h1 className="display-title text-5xl text-[#F5F7F9] sm:text-6xl lg:text-[4.5rem]">
            <span className="metallic-heading">{title}</span>
          </h1>
          {description && (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#C8D0DC] sm:text-lg">
              {description}
            </p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </Container>
    </section>
  );
}
