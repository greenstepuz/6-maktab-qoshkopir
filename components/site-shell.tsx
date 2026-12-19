"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { I18nProvider } from "@/lib/i18n";
import { ContentProvider } from "@/lib/content-store";
import { Header } from "@/components/header";
import { SectionMenu } from "@/components/section-menu";
import { ScrollUI } from "@/components/scroll-ui";
import { Footer } from "@/components/footer";
import { EASE } from "@/lib/motion";

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <I18nProvider>
      <ContentProvider>
        <a
          href="#main"
          className="sr-only z-[120] rounded-lg bg-white px-4 py-2 text-sm font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Asosiy kontentga ötiş
        </a>
        <Header />
        <main id="main" className="min-h-[62vh] pt-[72px]">
          <SectionMenu />
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
        <Footer />
        <ScrollUI />
      </ContentProvider>
    </I18nProvider>
  );
}
