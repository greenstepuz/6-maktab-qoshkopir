"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useSiteContent } from "@/lib/content-store";
import { PageHeader, DemoNote, EmptyState } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";

export function Gallery() {
  const { t } = useI18n();
  const { gallery } = useSiteContent();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const lastFocused = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setMounted(true), []);

  const close = useCallback(() => {
    setOpenIndex(null);
    lastFocused.current?.focus();
  }, []);

  const step = useCallback(
    (dir: number) => {
      setOpenIndex((current) => {
        if (current === null || gallery.length === 0) return current;
        return (current + dir + gallery.length) % gallery.length;
      });
    },
    [gallery.length],
  );

  useEffect(() => {
    if (openIndex === null) return;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => closeRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [openIndex, close, step]);

  const active = openIndex === null ? null : gallery[openIndex];

  return (
    <section className="bg-paper pb-16 sm:pb-20">
      <PageHeader
        label={t.gallery.label}
        title={t.gallery.title}
        accent={t.gallery.accent}
        lead={t.gallery.lead}
      />

      <div className="shell py-8 sm:py-10">
        {gallery.length === 0 ? (
          <EmptyState>{t.common.noData}</EmptyState>
        ) : (
          <Reveal><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {gallery.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  lastFocused.current = document.activeElement as HTMLElement;
                  setOpenIndex(i);
                }}
                aria-label={`${t.gallery.open}: ${item.title}`}
                className="group overflow-hidden rounded-xl border border-[#e2e8f3] bg-white text-left"
              >
                <div className="relative aspect-[4/3] bg-[#e8eef8]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, (max-width: 1280px) 30vw, 23vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 px-4 py-3">
                  <div className="min-w-0">
                    <div className="text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-royal">
                      {item.album}
                    </div>
                    <div className="mt-0.5 truncate font-display text-[0.9rem] font-semibold text-ink">
                      {item.title}
                    </div>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#dbe3f0] text-slate-ink transition-colors group-hover:border-royal/40 group-hover:text-royal">
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            ))}
          </div></Reveal>
        )}

        <DemoNote>{t.gallery.note}</DemoNote>
      </div>

      {mounted &&
        createPortal(
          active && openIndex !== null ? (
            <div
              role="dialog"
              aria-modal="true"
              aria-label={active.title}
              className="fixed inset-0 z-[100] flex flex-col bg-[#040817]/92 backdrop-blur-sm"
              onClick={(e) => {
                if (e.target === e.currentTarget) close();
              }}
            >
              <div className="flex items-center justify-between px-4 py-4 sm:px-8">
                <span className="font-mono text-[0.72rem] text-white/70">
                  {String(openIndex + 1).padStart(2, "0")} /{" "}
                  {String(gallery.length).padStart(2, "0")}
                </span>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  aria-label={t.common.close}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white transition-colors hover:border-white/50"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="relative flex flex-1 items-center justify-center px-4 pb-4 sm:px-16">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label={t.common.prev}
                  className="absolute left-2 z-10 flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-black/30 text-white transition-colors hover:border-white/50 sm:left-6"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>

                <div className="relative h-[72vh] w-full max-w-5xl">
                  <Image
                    src={active.image}
                    alt={active.alt}
                    fill
                    sizes="90vw"
                    className="object-contain"
                    priority
                  />
                </div>

                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label={t.common.next}
                  className="absolute right-2 z-10 flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-black/30 text-white transition-colors hover:border-white/50 sm:right-6"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="border-t border-white/15 px-5 py-4 sm:px-8">
                <div className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-white/60">
                  {active.album}
                </div>
                <div className="mt-1 font-display text-[1rem] font-semibold text-white">
                  {active.title}
                </div>
              </div>
            </div>
          ) : null,
          document.body,
        )}
    </section>
  );
}
