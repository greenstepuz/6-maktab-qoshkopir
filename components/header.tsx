"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Globe2, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { navItems } from "@/lib/data";
import { LOCALES, useI18n } from "@/lib/i18n";
import { EASE } from "@/lib/motion";

export function Header() {
  const { t, locale, setLocale } = useI18n();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  useEffect(() => {
    setOpen(false);
    setLangOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setLangOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (langRef.current && !langRef.current.contains(target)) setLangOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  const activeLocale = LOCALES.find((l) => l.code === locale) ?? LOCALES[0];

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#e2e8f3] bg-white/95 backdrop-blur-md">
        <div className="shell flex h-[72px] items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="6-sonli maktab — bosh sahifa"
            className="shrink-0"
            onClick={() => setOpen(false)}
          >
            <Logo />
          </Link>

          <nav aria-label="Asosiy navigatsiya" className="hidden items-center gap-0.5 xl:flex">
            {navItems.map((item) => {
              const label = t.nav[item.key as keyof typeof t.nav] as string;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-lg px-3 py-2 text-[0.74rem] font-semibold transition-colors ${
                    active
                      ? "bg-royal/[0.08] text-royal"
                      : "text-slate-ink hover:bg-paper hover:text-ink"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div ref={langRef} className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => setLangOpen((v) => !v)}
                aria-expanded={langOpen}
                aria-haspopup="listbox"
                aria-label={t.nav.language}
                className="flex h-9 items-center gap-1.5 rounded-lg border border-[#dbe3f0] bg-white px-3 text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-slate-ink transition-colors hover:border-royal/40 hover:text-royal"
              >
                <Globe2 className="h-3.5 w-3.5" />
                {activeLocale.short}
                <ChevronDown
                  className={`h-3 w-3 transition-transform duration-200 ${
                    langOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    role="listbox"
                    aria-label={t.nav.language}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.18, ease: EASE }}
                    className="absolute right-0 top-full mt-2 w-48 overflow-hidden rounded-xl border border-[#dbe3f0] bg-white p-1.5 shadow-[0_18px_45px_-20px_rgba(7,17,51,0.35)]"
                  >
                    {LOCALES.map((l) => (
                      <button
                        key={l.code}
                        role="option"
                        aria-selected={locale === l.code}
                        onClick={() => {
                          setLocale(l.code);
                          setLangOpen(false);
                        }}
                        className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-[0.8rem] text-slate-ink transition-colors hover:bg-paper hover:text-ink"
                      >
                        <span className="flex items-center gap-2.5">
                          <span className="w-5 font-mono text-[0.58rem] text-royal/70">
                            {l.short}
                          </span>
                          {l.native}
                        </span>
                        {locale === l.code && <Check className="h-3.5 w-3.5 text-royal" />}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={t.common.openMenu}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#dbe3f0] text-ink transition-colors hover:border-royal/40 hover:text-royal xl:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-white xl:hidden"
          >
            <div className="shell flex h-[72px] shrink-0 items-center justify-between border-b border-[#e2e8f3]">
              <Link href="/" onClick={() => setOpen(false)}>
                <Logo />
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t.common.closeMenu}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#dbe3f0] text-ink transition-colors hover:border-royal/40 hover:text-royal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobil navigatsiya" className="shell flex flex-1 flex-col py-5">
              {navItems.map((item) => {
                const label = t.nav[item.key as keyof typeof t.nav] as string;
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between border-b border-[#edf1f8] py-4 font-display text-[1.25rem] font-semibold tracking-[-0.025em] transition-colors ${
                      active ? "text-royal" : "text-ink hover:text-royal"
                    }`}
                  >
                    {label}
                  </Link>
                );
              })}

              <div className="mt-7">
                <div className="mb-2 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-slate-ink/60">
                  {t.nav.language}
                </div>
                <div className="flex flex-wrap gap-2">
                  {LOCALES.map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      onClick={() => setLocale(l.code)}
                      className={`rounded-lg border px-3.5 py-2 text-[0.78rem] transition-colors ${
                        locale === l.code
                          ? "border-royal/40 bg-royal/[0.07] text-royal"
                          : "border-[#dbe3f0] text-slate-ink hover:border-royal/30"
                      }`}
                    >
                      {l.short} · {l.native}
                    </button>
                  ))}
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
