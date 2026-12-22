import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className, showSubtitle = true }) {
  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#398BFF]",
        className
      )}
      aria-label="Poonam Industries Home"
    >
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] border border-[#398BFF]/50 bg-[#0D131D] transition-all duration-200 group-hover:bg-[#398BFF]/15">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 2L20.5 7V17L12 22L3.5 17V7L12 2Z"
            stroke="#398BFF"
            strokeWidth="1.8"
            strokeLinejoin="miter"
          />
          <path
            d="M8.5 16.5V7.5H13.3C15.1 7.5 16.2 8.5 16.2 10.2C16.2 11.9 15.1 12.9 13.3 12.9H10.9"
            stroke="#F5F7FA"
            strokeWidth="2.1"
            strokeLinecap="square"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-extrabold tracking-[-0.01em] text-[#F5F7FA] sm:text-[19px]">
          Poonam
          <span className="ml-1 font-semibold text-[#398BFF]">
            Industries
          </span>
        </span>
        {showSubtitle && (
          <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.26em] text-[#A0AAB8]">
            Precision Body Components
          </span>
        )}
      </span>
    </Link>
  );
}
