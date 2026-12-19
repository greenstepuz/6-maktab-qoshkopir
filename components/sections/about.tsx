"use client";

import Image from "next/image";
import { Quote } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useSiteContent } from "@/lib/content-store";
import { images } from "@/lib/data";
import { PageHeader, DemoNote } from "@/components/ui/page-header";
import { Counter, Reveal } from "@/components/ui/reveal";

export function About() {
  const { t } = useI18n();
  const { stats } = useSiteContent();

  return (
    <section className="bg-paper pb-16 sm:pb-20">
      <PageHeader
        label={t.about.label}
        title={t.about.title}
        accent={t.about.accent}
        lead={t.about.lead}
      />

      <div className="shell py-8 sm:py-10">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal><div className="rounded-xl border border-[#e2e8f3] bg-white p-6 sm:p-8">
              <p className="text-[0.95rem] leading-[1.8] text-slate-ink">{t.about.body}</p>

              <div className="mt-6 rounded-lg border border-[#e2e8f3] bg-paper p-4 sm:p-5">
                <Quote className="h-4 w-4 text-royal" aria-hidden="true" />
                <blockquote className="mt-2 font-display text-[1.05rem] font-medium leading-relaxed text-ink">
                  “{t.about.quote}”
                </blockquote>
                <div className="mt-3 text-[0.78rem] text-slate-ink">
                  <span className="font-semibold text-ink">{t.about.signature.name}</span> —{" "}
                  {t.about.signature.role}
                </div>
              </div>
            </div></Reveal>

            <div className="mt-6">
              <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-slate-ink">
                {t.about.valuesLabel}
              </h2>
              <Reveal><div className="mt-3 grid gap-4 sm:grid-cols-3">
                {t.about.pillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-xl border border-[#e2e8f3] bg-white p-5"
                  >
                    <span className="font-mono text-[0.65rem] text-royal">{pillar.tag}</span>
                    <h3 className="mt-2 font-display text-[1rem] font-semibold text-ink">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-[0.82rem] leading-relaxed text-slate-ink">
                      {pillar.text}
                    </p>
                  </div>
                ))}
              </div></Reveal>
            </div>
          </div>

          <div className="lg:col-span-5"><Reveal delay={0.08}>
            <figure className="rounded-xl border border-[#e2e8f3] bg-white p-2.5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#e8eef8]">
                <Image
                  src={images.aboutMain}
                  alt={t.about.imageCaption}
                  fill
                  sizes="(max-width: 1024px) 92vw, 40vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-1.5 pb-1 pt-3 text-[0.72rem] text-slate-ink">
                {t.about.imageCaption}
              </figcaption>
            </figure>
            <figure className="mt-4 rounded-xl border border-[#e2e8f3] bg-white p-2.5">
              <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-[#e8eef8]">
                <Image
                  src={images.aboutSecondary}
                  alt={t.about.secondaryCaption}
                  fill
                  sizes="(max-width: 1024px) 92vw, 40vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="px-1.5 pb-1 pt-3 text-[0.72rem] text-slate-ink">
                {t.about.secondaryCaption}
              </figcaption>
            </figure></Reveal>
          </div>
        </div>

        <div className="mt-10">
          <h2 className="font-display text-[1.35rem] font-bold tracking-[-0.03em] text-ink">
            {t.nav.aboutMenu.history}
          </h2>
          <Reveal><div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.about.history.map((item) => (
              <div key={item.year} className="rounded-xl border border-[#e2e8f3] bg-white p-5">
                <div className="font-display text-[1.5rem] font-bold tracking-[-0.04em] text-royal">
                  {item.year}
                </div>
                <p className="mt-2 text-[0.84rem] leading-relaxed text-slate-ink">
                  {item.text}
                </p>
              </div>
            ))}
          </div></Reveal>
        </div>

        <div className="mt-10">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-display text-[1.35rem] font-bold tracking-[-0.03em] text-ink">
              {t.stats.label}
            </h2>
            <p className="max-w-xl text-[0.75rem] leading-relaxed text-slate-ink">
              {t.stats.note}
            </p>
          </div>
          <Reveal><div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((item) => (
              <div key={item.id} className="rounded-xl border border-[#e2e8f3] bg-white p-5">
                <div className="font-display text-[2.1rem] font-bold leading-none tracking-[-0.04em] text-ink">
                  <Counter value={item.value} suffix={item.suffix} />
                </div>
                <div className="mt-2 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-royal">
                  {item.label}
                </div>
                <p className="mt-2 text-[0.8rem] leading-relaxed text-slate-ink">
                  {item.text}
                </p>
              </div>
            ))}
          </div></Reveal>
        </div>

        <DemoNote>{t.footer.demoNote}</DemoNote>
      </div>
    </section>
  );
}
