import Link from "next/link";

import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      className={className}
      fill="none"
      viewBox="0 0 40 46"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4 39V11.5L14 22.5 20 5l6 17.5 10-11V39"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.4"
      />
      <path
        d="M4 39h32"
        opacity="0.45"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1"
      />
      <path
        d="M13 39V29.5l7-9 7 9V39"
        opacity="0.38"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1"
      />
    </svg>
  );
}

type LogoProps = {
  className?: string;
  compact?: boolean;
  href?: string;
};

export function Logo({ className, compact = false, href = "/" }: LogoProps) {
  return (
    <Link
      aria-label="Mizaan Group — home"
      className={cn(
        "group inline-flex items-center gap-3 rounded-sm",
        className,
      )}
      href={href}
    >
      <span className="text-gold transition-colors duration-500 group-hover:text-gold-light">
        <LogoMark className={compact ? "h-8 w-7" : "h-10 w-9"} />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-serif uppercase text-ivory",
            compact
              ? "text-[1.05rem] tracking-[0.14em]"
              : "text-[1.32rem] tracking-[0.16em]",
          )}
        >
          Mizaan
        </span>
        <span
          className={cn(
            "mt-1 font-sans uppercase text-gold/90",
            compact
              ? "text-[0.46rem] tracking-[0.44em]"
              : "text-[0.52rem] tracking-[0.54em]",
          )}
        >
          Group
        </span>
      </span>
    </Link>
  );
}
