"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useSiteContent } from "@/lib/content-store";
import { images } from "@/lib/data";
import { EASE, fadeUp, stagger } from "@/lib/motion";

export function Hero() {
  const { t } = useI18n();
  const { settings } = useSiteContent();

  return (
    <section id="home" className="bg-paper">
      <div className="shell py-10 sm:py-14">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            className="lg:col-span-7"
            variants={stagger}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={fadeUp} custom={0}>
              <div className="inline-flex items-center gap-2 rounded-lg border border-[#dbe3f0] bg-white px-3.5 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-royal">
                <span className="h-1.5 w-1.5 rounded-full bg-royal" aria-hidden="true" />
                {t.hero.eyebrow}
              </div>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              custom={0.08}
              className="mt-6 break-words hyphens-auto font-display text-[clamp(1.5rem,5.4vw,3.8rem)] font-extrabold leading-[1.08] tracking-[-0.04em] text-ink"
            >
              {t.hero.titleLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              <span className="block text-royal">{t.hero.accent}</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              custom={0.16}
              className="mt-6 max-w-2xl text-[0.98rem] leading-[1.75] text-slate-ink sm:text-[1.04rem]"
            >
              {t.hero.description}
            </motion.p>

            <motion.div
              variants={fadeUp}
              custom={0.24}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Link
                href="/about"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-royal px-5 text-[0.82rem] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#173ed6]"
              >
                {t.hero.ctaPrimary}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#cfd9ea] bg-white px-5 text-[0.82rem] font-semibold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-royal/40 hover:text-royal"
              >
                <Phone className="h-4 w-4 text-royal" aria-hidden="true" />
                {t.hero.ctaSecondary}
              </Link>
            </motion.div>

            <motion.dl
              variants={fadeUp}
              custom={0.32}
              className="mt-9 grid max-w-xl grid-cols-3 gap-4 border-t border-[#dbe3f0] pt-6"
            >
              {t.hero.mini.map((item) => (
                <div key={item.label}>
                  <dt className="text-[0.64rem] uppercase tracking-[0.08em] text-slate-ink">
                    {item.label}
                  </dt>
                  <dd className="mt-1 font-display text-[1.15rem] font-bold tracking-[-0.02em] text-ink sm:text-[1.3rem]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </motion.div>

          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.2, ease: EASE }}
          >
            <figure className="rounded-xl border border-[#dbe3f0] bg-white p-2.5 transition-shadow duration-300 hover:shadow-[0_24px_50px_-30px_rgba(7,17,51,0.45)]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#e8eef8]">
                <Image
                  src={images.heroMain}
                  alt={`${settings.schoolName} binosi`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 92vw, 460px"
                  className="object-cover"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-3 px-1.5 pb-1 pt-3 text-[0.72rem] text-slate-ink">
                <span>{settings.schoolName} · Toşkent</span>
                <span className="rounded-md bg-paper px-2 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.08em] text-royal">
                  {t.common.demo}
                </span>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
