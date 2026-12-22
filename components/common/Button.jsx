import Link from "next/link";
import { cn } from "@/lib/utils";

const VARIANTS = {
  primary:
    "bg-[#B2DC24] text-[#0F1215] font-extrabold border border-[#B2DC24] hover:bg-[#C4EB38] hover:text-[#0F1215] hover:shadow-[0_10px_28px_-10px_rgba(178,220,36,0.55)]",
  dark:
    "bg-[#0F1215] text-[#F5F7F9] font-bold border border-[#0F1215] hover:bg-[#1B2026] hover:border-white/20",
  secondary:
    "bg-transparent text-[#F5F7F9] font-semibold border border-white/25 hover:bg-white/[0.08] hover:border-[#B2DC24]",
  subtle:
    "bg-[#1B2026] text-[#F5F7F9] font-semibold border border-white/15 hover:border-[#B2DC24]/70 hover:bg-[#222830]",
  ghost:
    "bg-transparent text-[#C8D0DC] border border-transparent hover:text-[#F5F7F9] hover:bg-white/[0.06]",
};

const SIZES = {
  sm: "px-5 py-2.5 text-xs tracking-[0.12em]",
  md: "px-6 py-3 text-[13px] tracking-[0.11em]",
  lg: "px-8 py-4 text-sm tracking-[0.12em]",
};

export function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  type = "button",
  disabled = false,
  ...props
}) {
  const baseClasses = cn(
    "inline-flex items-center justify-center gap-2.5 rounded-[2px] font-display uppercase transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B2DC24] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F1215] disabled:cursor-not-allowed disabled:opacity-60",
    VARIANTS[variant] || VARIANTS.primary,
    SIZES[size] || SIZES.md,
    className
  );

  if (href) {
    return (
      <Link href={href} className={baseClasses} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} disabled={disabled} className={baseClasses} {...props}>
      {children}
    </button>
  );
}
