"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight, Info, Inbox } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { EASE } from "@/lib/motion";

interface PageHeaderProps {
  label: string;
  title: string;
  accent: string;
  lead?: string;
  children?: ReactNode;
}

export function PageHeader({ label, title, accent, lead, children }: PageHeaderProps) {
  const { t } = useI18n();

  return (
    <header className="border-b border-[#e2e8f3] bg-white">
      <motion.div
        className="shell py-8 sm:py-10"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-[0.72rem] text-slate-ink"
        >
          <Link href="/" className="transition-colors hover:text-royal">
            {t.nav.home}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-ink/50" aria-hidden="true" />
          <span className="font-medium text-ink">{label}</span>
        </nav>

        <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-royal">
              {label}
            </p>
            <h1 className="mt-2 break-words hyphens-auto font-display text-[clamp(1.75rem,3.7vw,2.85rem)] font-bold leading-[1.14] tracking-[-0.035em] text-ink">
              {title} <span className="text-royal">{accent}</span>
            </h1>
            {lead && (
              <p className="mt-3 max-w-2xl text-[0.94rem] leading-relaxed text-slate-ink">
                {lead}
              </p>
            )}
          </div>
          {children && <div className="shrink-0">{children}</div>}
        </div>
      </motion.div>
    </header>
  );
}

export function DemoNote({ children }: { children: ReactNode }) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, ease: EASE }}
      className="mt-8 flex items-start gap-2 rounded-lg border border-[#e2e8f3] bg-white px-4 py-3 text-[0.75rem] leading-relaxed text-slate-ink"
    >
      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-ink/60" aria-hidden="true" />
      <span>{children}</span>
    </motion.p>
  );
}

export function EmptyState({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, ease: EASE }}
      className="flex flex-col items-center gap-3 rounded-xl border border-[#e2e8f3] bg-white px-6 py-14 text-center"
    >
      <Inbox className="h-6 w-6 text-royal/70" aria-hidden="true" />
      <p className="max-w-md text-[0.88rem] leading-relaxed text-slate-ink">{children}</p>
    </motion.div>
  );
}
