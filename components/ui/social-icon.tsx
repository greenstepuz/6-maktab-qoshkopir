import type { SVGProps } from "react";

type SocialName = "send" | "instagram" | "youtube" | "facebook";

interface SocialIconProps extends SVGProps<SVGSVGElement> {
  name: SocialName;
}

/**
 * Small brand marks for social links. Lucide no longer ships brand icons,
 * so these are minimal inline glyphs keeping a consistent 24px grid.
 */
export function SocialIcon({ name, ...props }: SocialIconProps) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": true,
    ...props,
  } as const;

  switch (name) {
    case "send":
      return (
        <svg {...common}>
          <path d="M21.6 3.2 2.9 10.4c-.9.35-.87 1.62.05 1.9l4.55 1.4 1.72 5.38c.25.79 1.28.94 1.75.25l2.45-3.55 4.8 3.52c.63.46 1.53.12 1.7-.65l2.4-14.2c.16-.94-.75-1.7-1.67-1.36ZM9.5 13.6l8.1-6.5-6.35 7.15-.2 3.25L9.5 13.6Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth={1.8}>
          <rect x="3" y="3" width="18" height="18" rx="5.2" />
          <circle cx="12" cy="12" r="4.1" />
          <circle cx="17.2" cy="6.9" r="1.05" fill="currentColor" stroke="none" />
        </svg>
      );
    case "youtube":
      return (
        <svg {...common}>
          <path d="M21.6 7.2a2.8 2.8 0 0 0-1.97-1.98C17.9 4.75 12 4.75 12 4.75s-5.9 0-7.63.47A2.8 2.8 0 0 0 2.4 7.2C2 8.94 2 12 2 12s0 3.06.4 4.8a2.8 2.8 0 0 0 1.97 1.98c1.73.47 7.63.47 7.63.47s5.9 0 7.63-.47a2.8 2.8 0 0 0 1.97-1.98C22 15.06 22 12 22 12s0-3.06-.4-4.8ZM10 15.3V8.7l5.6 3.3-5.6 3.3Z" />
        </svg>
      );
    case "facebook":
      return (
        <svg {...common}>
          <path d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.87.24-1.46 1.5-1.46h1.6V4.36c-.28-.04-1.23-.12-2.34-.12-2.32 0-3.9 1.4-3.9 3.98v2.18H7.7v3h2.66V21h3.14Z" />
        </svg>
      );
  }
}
