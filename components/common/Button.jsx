import Link from "next/link";
import { cn } from "@/lib/utils";

const VARIANTS = {
  primary:
    "bg-[#398BFF] text-[#F5F7FA] font-semibold border border-[#7DB9FF]/40 hover:bg-[#4E98FF] hover:shadow-[0_10px_28px_-10px_rgba(57,139,255,0.55)]",
  dark:
    "bg-[#07090D] text-[#F5F7FA] font-semibold border border-[#C6CFDA]/20 hover:bg-[#141D29] hover:border-[#7DB9FF]/50",
  secondary:
    "bg-[#141D29]/60 text-[#F5F7FA] font-semibold border border-[#C6CFDA]/25 hover:bg-[#1A2635] hover:border-[#7DB9FF]",
  subtle:
    "bg-[#141D29] text-[#F5F7FA] font-semibold border border-[#C6CFDA]/15 hover:border-[#398BFF]/70 hover:bg-[#1A2635]",
  ghost:
    "bg-transparent text-[#C6CFDA] border border-transparent hover:text-[#F5F7FA] hover:bg-white/[0.06]",
};

const SIZES = {
  sm: "px-4 py-2 text-[13px]",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-[15px]",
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
    "inline-flex items-center justify-center gap-2 rounded-[2px] font-display tracking-[0.005em] transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7DB9FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07090D] disabled:cursor-not-allowed disabled:opacity-60",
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
