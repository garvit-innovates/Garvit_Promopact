import Link from "next/link";
import { cn } from "@/lib/utils";

const VARIANTS = {
  primary:
    "bg-[#3285FF] text-[#080B12] font-bold border border-[#55B6FF]/60 hover:bg-[#55B6FF] hover:text-[#080B12] hover:shadow-[0_10px_28px_-10px_rgba(85,182,255,0.65)]",
  dark:
    "bg-[#080B12] text-[#F5F7FA] font-bold border border-[#080B12] hover:bg-[#131C29] hover:border-white/20",
  secondary:
    "bg-transparent text-[#F5F7FA] font-semibold border border-white/25 hover:bg-white/[0.08] hover:border-[#55B6FF]",
  subtle:
    "bg-[#131C29] text-[#F5F7FA] font-semibold border border-white/15 hover:border-[#55B6FF]/70 hover:bg-[#182334]",
  ghost:
    "bg-transparent text-[#C8D0DC] border border-transparent hover:text-[#F5F7FA] hover:bg-white/[0.06]",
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
    "inline-flex items-center justify-center gap-2.5 rounded-[2px] font-display uppercase transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#55B6FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080B12] disabled:cursor-not-allowed disabled:opacity-60",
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
