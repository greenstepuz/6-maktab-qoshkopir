"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export function ScrollUI() {
  const { t } = useI18n();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label={t.common.backToTop}
      initial={false}
      animate={
        visible
          ? { opacity: 1, y: 0, pointerEvents: "auto" }
          : { opacity: 0, y: 12, pointerEvents: "none" }
      }
      transition={{ duration: 0.2 }}
      className="fixed bottom-5 right-5 z-[60] flex h-11 w-11 items-center justify-center rounded-lg border border-[#dbe3f0] bg-white text-ink shadow-[0_12px_30px_-16px_rgba(7,17,51,0.45)] transition-colors hover:border-royal/40 hover:text-royal"
    >
      <ArrowUp className="h-4 w-4" />
    </motion.button>
  );
}
