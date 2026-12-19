"use client";

import { useMemo, useState } from "react";
import { Award, Medal, Star } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useSiteContent } from "@/lib/content-store";
import { PageHeader, DemoNote, EmptyState } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";

export function Achievements() {
  const { t } = useI18n();
  const { achievements } = useSiteContent();
  const [active, setActive] = useState(0);

  const categories = useMemo(() => {
    const used = new Set(achievements.map((item) => item.category));
    const ordered = t.achievements.categories.filter((cat) => used.has(cat));
    const extras = Array.from(
      new Set(
        achievements
          .map((item) => item.category)
          .filter((cat) => !t.achievements.categories.includes(cat)),
      ),
    );
    return [...ordered, ...extras];
  }, [achievements, t.achievements.categories]);

  const safeActive = active < categories.length ? active : 0;
  const category = categories[safeActive];
  const items = achievements.filter((item) => item.category === category);

  return (
    <section className="bg-paper pb-16 sm:pb-20">
      <PageHeader
        label={t.achievements.label}
        title={t.achievements.title}
        accent={t.achievements.accent}
        lead={t.achievements.lead}
      >
        <div className="flex max-w-xs items-start gap-2.5 rounded-lg border border-[#e2e8f3] bg-white px-4 py-3">
          <Award className="mt-0.5 h-4 w-4 shrink-0 text-royal" aria-hidden="true" />
          <p className="text-[0.74rem] leading-relaxed text-slate-ink">
            {t.achievements.note}
          </p>
        </div>
      </PageHeader>

      <div className="shell py-8 sm:py-10">
        {achievements.length === 0 ? (
          <EmptyState>{t.common.noData}</EmptyState>
        ) : (
          <>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label={t.achievements.label}>
              {categories.map((cat, i) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={safeActive === i}
                  onClick={() => setActive(i)}
                  className={`rounded-lg border px-4 py-2 text-[0.78rem] font-semibold transition-colors ${
                    safeActive === i
                      ? "border-royal bg-royal text-white"
                      : "border-[#dbe3f0] bg-white text-slate-ink hover:border-royal/40 hover:text-royal"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <Reveal key={category}><div className="mt-6 grid gap-4 md:grid-cols-2">
              {items.map((item) => (
                <article
                  key={item.id}
                  className="rounded-xl border border-[#e2e8f3] bg-white p-5 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-md bg-royal/[0.08] px-2.5 py-1 text-[0.66rem] font-semibold uppercase tracking-[0.08em] text-royal">
                      {item.category}
                    </span>
                    <span className="font-mono text-[0.72rem] text-slate-ink">{item.year}</span>
                  </div>
                  <h2 className="mt-3 font-display text-[1.12rem] font-semibold leading-snug tracking-[-0.02em] text-ink">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-[0.86rem] leading-relaxed text-slate-ink">
                    {item.text}
                  </p>
                  <div className="mt-4 flex items-center gap-2 border-t border-[#e2e8f3] pt-3 text-[0.72rem] text-slate-ink">
                    <Star className="h-3.5 w-3.5 text-royal/70" aria-hidden="true" />
                    {item.meta}
                  </div>
                </article>
              ))}
            </div></Reveal>
          </>
        )}

        <Reveal><div className="mt-6 flex items-start gap-3 rounded-xl border border-[#e2e8f3] bg-white p-5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-royal/[0.08] text-royal">
            <Medal className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <div className="text-[0.66rem] font-semibold uppercase tracking-[0.1em] text-slate-ink">
              {t.achievements.certificate.label}
            </div>
            <div className="mt-0.5 font-display text-[0.98rem] font-semibold text-ink">
              {t.achievements.certificate.title}
            </div>
            <p className="mt-1 text-[0.82rem] leading-relaxed text-slate-ink">
              {t.achievements.certificate.text}
            </p>
          </div>
        </div></Reveal>

        <DemoNote>{t.achievements.note}</DemoNote>
      </div>
    </section>
  );
}
