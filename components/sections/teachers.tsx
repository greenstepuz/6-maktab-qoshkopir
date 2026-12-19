"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useSiteContent } from "@/lib/content-store";
import { PageHeader, DemoNote, EmptyState } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";

interface LightboxState {
  teacherName: string;
  works: string[];
  index: number;
}

export function Teachers() {
  const { t } = useI18n();
  const { teachers } = useSiteContent();
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [mounted, setMounted] = useState(false);
  const lastFocused = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setMounted(true), []);

  const close = useCallback(() => {
    setLightbox(null);
    lastFocused.current?.focus();
  }, []);

  const step = useCallback(
    (dir: number) => {
      setLightbox((current) => {
        if (!current || current.works.length === 0) return current;
        return {
          ...current,
          index: (current.index + dir + current.works.length) % current.works.length,
        };
      });
    },
    [],
  );

  useEffect(() => {
    if (!lightbox) return;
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
  }, [lightbox !== null, close, step]);

  const activeSrc = lightbox ? lightbox.works[lightbox.index] : null;

  return (
    <section className="bg-paper pb-16 sm:pb-20">
      <PageHeader
        label={t.teachers.label}
        title={t.teachers.title}
        accent={t.teachers.accent}
        lead={t.teachers.lead}
      />

      <div className="shell py-8 sm:py-10">
        {teachers.length === 0 ? (
          <EmptyState>{t.common.noData}</EmptyState>
        ) : (
          <Reveal><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {teachers.map((teacher) => (
              <article
                key={teacher.id}
                className="flex flex-col rounded-xl border border-[#e2e8f3] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_45px_-30px_rgba(7,17,51,0.45)]"
              >
                <div className="flex items-center gap-4">
                  {teacher.photo ? (
                    <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-[#e8eef8]">
                      <Image
                        src={teacher.photo}
                        alt={teacher.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </span>
                  ) : (
                    <span
                      aria-hidden="true"
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-royal/[0.08] font-display text-[1.05rem] font-bold text-royal"
                    >
                      {teacher.initials}
                    </span>
                  )}
                  <div className="min-w-0">
                    <h2 className="font-display text-[1.02rem] font-semibold leading-tight tracking-[-0.02em] text-ink">
                      {teacher.name}
                    </h2>
                    <p className="mt-1 text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-royal">
                      {teacher.subject}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-[0.84rem] font-medium text-ink">{teacher.role}</p>
                <p className="mt-1 text-[0.76rem] text-slate-ink">{teacher.experience}</p>

                <blockquote className="mt-4 border-t border-[#e2e8f3] pt-4 text-[0.84rem] leading-relaxed text-slate-ink">
                  “{teacher.quote}”
                </blockquote>

                {teacher.works.length > 0 && (
                  <div className="mt-4 border-t border-[#e2e8f3] pt-4">
                    <p className="text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-slate-ink">
                      {t.teachers.worksLabel}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {teacher.works.map((src, i) => (
                        <button
                          key={`${src}-${i}`}
                          type="button"
                          onClick={() => {
                            lastFocused.current = document.activeElement as HTMLElement;
                            setLightbox({
                              teacherName: teacher.name,
                              works: teacher.works,
                              index: i,
                            });
                          }}
                          aria-label={`${t.gallery.open}: ${teacher.name} — ${i + 1}`}
                          className="group relative h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-[#e8eef8]"
                        >
                          <Image
                            src={src}
                            alt={`${teacher.name} — ${i + 1}`}
                            fill
                            sizes="80px"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div></Reveal>
        )}

        <DemoNote>{t.teachers.note}</DemoNote>
      </div>

      {mounted &&
        createPortal(
          lightbox && activeSrc ? (
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`${lightbox.teacherName} — ${t.teachers.worksLabel}`}
              className="fixed inset-0 z-[100] flex flex-col bg-[#040817]/92 backdrop-blur-sm"
              onClick={(e) => {
                if (e.target === e.currentTarget) close();
              }}
            >
              <div className="flex items-center justify-between px-4 py-4 sm:px-8">
                <span className="font-mono text-[0.72rem] text-white/70">
                  {String(lightbox.index + 1).padStart(2, "0")} /{" "}
                  {String(lightbox.works.length).padStart(2, "0")}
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
                {lightbox.works.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => step(-1)}
                      aria-label={t.common.prev}
                      className="absolute left-2 z-10 flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-black/30 text-white transition-colors hover:border-white/50 sm:left-6"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => step(1)}
                      aria-label={t.common.next}
                      className="absolute right-2 z-10 flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-black/30 text-white transition-colors hover:border-white/50 sm:right-6"
                    >
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </>
                )}

                <div className="relative h-[72vh] w-full max-w-5xl">
                  <Image
                    src={activeSrc}
                    alt={`${lightbox.teacherName} — ${lightbox.index + 1}`}
                    fill
                    sizes="90vw"
                    className="object-contain"
                    priority
                  />
                </div>
              </div>

              <div className="border-t border-white/15 px-5 py-4 sm:px-8">
                <div className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-white/60">
                  {t.teachers.worksLabel}
                </div>
                <div className="mt-1 font-display text-[1rem] font-semibold text-white">
                  {lightbox.teacherName}
                </div>
              </div>
            </div>
          ) : null,
          document.body,
        )}
    </section>
  );
}
