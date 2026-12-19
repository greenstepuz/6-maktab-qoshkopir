"use client";

import Image from "next/image";

interface LogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
  className?: string;
}

/** School emblem (user-provided logo), shown as a big round badge. */
export function LogoMark({ className = "h-14 w-14" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-block shrink-0 overflow-hidden rounded-full bg-white shadow-[0_10px_24px_-12px_rgba(7,17,51,0.5)] ring-1 ring-[#dbe3f0] ${className}`}
    >
      <Image
        src="/images/school-logo.jpg"
        alt=""
        fill
        sizes="160px"
        priority={false}
        className="object-cover"
      />
    </span>
  );
}

export function Logo({ variant = "dark", compact = false, className = "" }: LogoProps) {
  const light = variant === "light";
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark className="h-[60px] w-[60px] shrink-0 sm:h-16 sm:w-16" />
      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display text-[1.08rem] font-extrabold tracking-[-0.03em] sm:text-[1.18rem] ${
              light ? "text-white" : "text-ink"
            }`}
          >
            6-sonli maktab
          </span>
          <span
            className={`mt-1 text-[0.55rem] font-semibold uppercase tracking-[0.18em] ${
              light ? "text-cyan/80" : "text-royal/80"
            }`}
          >
            Xorazm viloyati
          </span>
        </span>
      )}
    </span>
  );
}
