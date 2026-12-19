"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CalendarDays,
  CheckCircle2,
  Database,
  ExternalLink,
  History,
  Images,
  Newspaper,
  Pencil,
  Plus,
  RotateCcw,
  Settings,
  Sparkles,
  Trash2,
  Users,
} from "lucide-react";
import { useContentStore, type ActivityRecord } from "@/lib/content-store";
import { Button, ViewHeader, cx, useToast } from "./ui";
import type { AdminView } from "./types";

const EASE = [0.16, 1, 0.3, 1] as const;

function formatActivityTime(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const months = [
    "yan",
    "fev",
    "mar",
    "apr",
    "may",
    "iyn",
    "iyl",
    "avg",
    "sen",
    "okt",
    "noy",
    "dek",
  ];
  const hh = String(date.getHours()).padStart(2, "0");
  const mm = String(date.getMinutes()).padStart(2, "0");
  return `${date.getDate()}-${months[date.getMonth()]}, ${hh}:${mm}`;
}

const activityStyles: Record<
  ActivityRecord["type"],
  { icon: typeof History; tone: string }
> = {
  create: { icon: Plus, tone: "bg-emerald-50 text-emerald-700" },
  update: { icon: Pencil, tone: "bg-royal/10 text-royal" },
  delete: { icon: Trash2, tone: "bg-red-50 text-red-600" },
  bulk: { icon: CheckCircle2, tone: "bg-royal/10 text-royal" },
  settings: { icon: Settings, tone: "bg-amber-50 text-amber-700" },
  import: { icon: Database, tone: "bg-cyan/15 text-[#0a7f95]" },
  reset: { icon: RotateCcw, tone: "bg-slate-100 text-slate-ink" },
};

export function DashboardView({
  onNavigate,
}: {
  onNavigate: (view: AdminView) => void;
}) {
  const { content, activity, clearActivity } = useContentStore();
  const { push } = useToast();
  const [dateLabel, setDateLabel] = useState("");
  const [greeting, setGreeting] = useState("Xayrli kun");

  useEffect(() => {
    const now = new Date();
    const hour = now.getHours();
    setGreeting(hour < 6 ? "Tinch tun" : hour < 12 ? "Xayrli tong" : hour < 18 ? "Xayrli kun" : "Xayrli kech");
    const weekdays = [
      "Yakshanba",
      "Dushanba",
      "Seshanba",
      "Chorshanba",
      "Payshanba",
      "Juma",
      "Shanba",
    ];
    const months = [
      "yanvar",
      "fevral",
      "mart",
      "aprel",
      "may",
      "iyun",
      "iyul",
      "avgust",
      "sentabr",
      "oktabr",
      "noyabr",
      "dekabr",
    ];
    setDateLabel(
      `${weekdays[now.getDay()]}, ${now.getDate()}-${months[now.getMonth()]} ${now.getFullYear()}`,
    );
  }, []);

  const published = content.news.filter((item) => item.published).length;
  const drafts = content.news.length - published;

  const cards: {
    label: string;
    value: number;
    note: string;
    icon: typeof Newspaper;
    tone: string;
    light?: boolean;
    view: AdminView;
  }[] = [
    {
      label: "Yangiliklar",
      value: content.news.length,
      note: `${published} chop etilgan${drafts ? ` · ${drafts} qoralama` : ""}`,
      icon: Newspaper,
      tone: "bg-royal text-white",
      view: "news",
    },
    {
      label: "O‘qituvchilar",
      value: content.teachers.length,
      note: "Profil kartochkalari",
      icon: Users,
      tone: "bg-[#071133] text-white",
      view: "teachers",
    },
    {
      label: "Yutuqlar",
      value: content.achievements.length,
      note: "Olimpiada, sport, ijod",
      icon: Award,
      tone: "bg-[#eef4ff] text-royal border border-[#dbe5fb]",
      light: true,
      view: "achievements",
    },
    {
      label: "Tadbirlar",
      value: content.events.length,
      note: "Taqvim yozuvlari",
      icon: CalendarDays,
      tone: "bg-cyan/80 text-[#040817]",
      view: "events",
    },
    {
      label: "Galereya",
      value: content.gallery.length,
      note: "Demo fotosuratlar",
      icon: Images,
      tone: "bg-white text-ink border border-[#e6ecf8]",
      light: true,
      view: "gallery",
    },
  ];

  const maxCount = Math.max(
    content.news.length,
    content.teachers.length,
    content.events.length,
    content.gallery.length,
    content.stats.length,
    content.achievements.length,
    1,
  );

  const health = [
    { label: "Yangiliklar", value: content.news.length, view: "news" as AdminView },
    { label: "O‘qituvchilar", value: content.teachers.length, view: "teachers" as AdminView },
    { label: "Yutuqlar", value: content.achievements.length, view: "achievements" as AdminView },
    { label: "Tadbirlar", value: content.events.length, view: "events" as AdminView },
    { label: "Galereya", value: content.gallery.length, view: "gallery" as AdminView },
    { label: "Statistika", value: content.stats.length, view: "stats" as AdminView },
  ];

  return (
    <div>
      <ViewHeader
        title={`${greeting}, direktor!`}
        description={dateLabel || "Bugungi maktab kontenti bilan tanishing."}
      >
        <a href="/" target="_blank" rel="noreferrer">
          <Button variant="secondary">
            <ExternalLink className="h-4 w-4" />
            Saytni ko‘rish
          </Button>
        </a>
        <Button onClick={() => onNavigate("news")}>
          <Plus className="h-4 w-4" />
          Yangilik qo‘shish
        </Button>
      </ViewHeader>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <motion.button
              key={card.label}
              type="button"
              onClick={() => onNavigate(card.view)}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.06, ease: EASE }}
              className={cx(
                "group relative overflow-hidden rounded-3xl p-5 text-left shadow-[0_24px_50px_-36px_rgba(7,17,51,0.5)] transition-transform duration-300 hover:-translate-y-1",
                card.tone,
              )}
            >
              <div className="flex items-start justify-between">
                <span
                  className={cx(
                    "flex h-10 w-10 items-center justify-center rounded-2xl",
                    card.light
                      ? "bg-royal/10 text-royal"
                      : "bg-white/15 text-current",
                  )}
                >
                  <Icon className="h-[18px] w-[18px]" />
                </span>
                <ArrowUpRight className="h-4 w-4 opacity-40 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
              </div>
              <div className="mt-5 font-display text-[2.2rem] font-bold leading-none tracking-[-0.05em]">
                {card.value}
              </div>
              <div className="mt-2 text-[0.78rem] font-semibold">{card.label}</div>
              <div className="mt-0.5 truncate text-[0.66rem] opacity-60">{card.note}</div>
            </motion.button>
          );
        })}
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-12">
        {/* Recent news */}
        <section className="rounded-3xl border border-[#e6ecf8] bg-white p-5 shadow-[0_24px_60px_-46px_rgba(7,17,51,0.35)] min-w-0 xl:col-span-7">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-[1.05rem] font-bold tracking-[-0.03em] text-ink">
                So‘nggi yangiliklar
              </h2>
              <p className="mt-0.5 text-[0.7rem] text-slate-ink/55">
                Saytda ko‘rinadigan so‘nggi materiallar
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("news")}
              className="inline-flex items-center gap-1.5 text-[0.68rem] font-semibold text-royal transition-colors hover:text-[#173ed6]"
            >
              Barchasi
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
          {content.news.length === 0 ? (
            <p className="rounded-2xl bg-[#f6f9ff] p-5 text-sm text-slate-ink/60">
              Hozircha yangiliklar yo‘q. “Yangi qo‘shish” tugmasi orqali birinchi yangilikni
              yarating.
            </p>
          ) : (
            <ul className="flex flex-col divide-y divide-[#eef2fb]">
              {content.news.slice(0, 4).map((item) => (
                <li key={item.id} className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0">
                  <div className="h-12 w-16 shrink-0 overflow-hidden rounded-xl bg-[#eef3fd]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image} alt="" className="h-full w-full object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[0.8rem] font-semibold text-ink">{item.title}</p>
                    <p className="mt-0.5 truncate text-[0.64rem] text-slate-ink/50">
                      {item.category} · {item.date}
                    </p>
                  </div>
                  <span
                    className={cx(
                      "hidden shrink-0 rounded-full px-2.5 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.08em] sm:inline-flex",
                      item.published
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-amber-50 text-amber-700",
                    )}
                  >
                    {item.published ? "Chop etilgan" : "Qoralama"}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Health */}
        <section className="rounded-3xl border border-[#e6ecf8] bg-white p-5 shadow-[0_24px_60px_-46px_rgba(7,17,51,0.35)] min-w-0 xl:col-span-5">
          <div className="mb-4 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-royal" />
            <h2 className="font-display text-[1.05rem] font-bold tracking-[-0.03em] text-ink">
              Kontent tarkibi
            </h2>
          </div>
          <ul className="flex flex-col gap-3.5">
            {health.map((row) => (
              <li key={row.label}>
                <div className="mb-1.5 flex items-center justify-between text-[0.72rem]">
                  <span className="font-medium text-slate-ink">{row.label}</span>
                  <span className="font-semibold text-ink">{row.value}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-[#edf2fc]">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.round((row.value / maxCount) * 100)}%` }}
                    transition={{ duration: 0.8, ease: EASE }}
                    className="h-full rounded-full bg-gradient-to-r from-royal to-cyan"
                  />
                </div>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => onNavigate("data")}
            className="mt-5 flex w-full items-center justify-between rounded-2xl border border-[#e6ecf8] bg-[#fbfcff] px-4 py-3 text-left transition-colors hover:border-royal/30"
          >
            <span className="flex items-center gap-2.5">
              <Database className="h-4 w-4 text-royal" />
              <span className="text-[0.74rem] font-semibold text-ink">Zaxira va import</span>
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-slate-ink/40" />
          </button>
        </section>
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-12">
        {/* Quick actions */}
        <section className="rounded-3xl border border-[#e6ecf8] bg-white p-5 shadow-[0_24px_60px_-46px_rgba(7,17,51,0.35)] min-w-0 xl:col-span-5">
          <div className="mb-4 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-royal" />
            <h2 className="font-display text-[1.05rem] font-bold tracking-[-0.03em] text-ink">
              Tezkor amallar
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {(
              [
                { label: "Yangilik", icon: Newspaper, view: "news" as AdminView },
                { label: "O‘qituvchi", icon: Users, view: "teachers" as AdminView },
                { label: "Yutuq", icon: Award, view: "achievements" as AdminView },
                { label: "Tadbir", icon: CalendarDays, view: "events" as AdminView },
                { label: "Rasm", icon: Images, view: "gallery" as AdminView },
                { label: "Statistika", icon: CheckCircle2, view: "stats" as AdminView },
                { label: "Sozlamalar", icon: Settings, view: "settings" as AdminView },
                { label: "Zaxira", icon: Database, view: "data" as AdminView },
              ] as const
            ).map((action) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.label}
                  type="button"
                  onClick={() => onNavigate(action.view)}
                  className="flex items-center gap-2.5 rounded-2xl border border-[#e6ecf8] bg-[#fbfcff] px-3.5 py-3 text-left transition-all hover:-translate-y-0.5 hover:border-royal/30 hover:bg-white hover:shadow-[0_16px_30px_-22px_rgba(7,17,51,0.4)]"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-royal/[0.08] text-royal">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-[0.72rem] font-semibold text-ink">{action.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Upcoming events */}
        <section className="rounded-3xl border border-[#e6ecf8] bg-white p-5 shadow-[0_24px_60px_-46px_rgba(7,17,51,0.35)] min-w-0 xl:col-span-7">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-[1.05rem] font-bold tracking-[-0.03em] text-ink">
                Yaqin tadbirlar
              </h2>
              <p className="mt-0.5 text-[0.7rem] text-slate-ink/55">
                Saytdagi tadbirlar ro‘yxati
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate("events")}
              className="inline-flex items-center gap-1.5 text-[0.68rem] font-semibold text-royal transition-colors hover:text-[#173ed6]"
            >
              Boshqarish
              <Pencil className="h-3.5 w-3.5" />
            </button>
          </div>
          {content.events.length === 0 ? (
            <p className="rounded-2xl bg-[#f6f9ff] p-5 text-sm text-slate-ink/60">
              Tadbirlar qo‘shilmagan.
            </p>
          ) : (
            <ul className="flex flex-col gap-2.5">
              {content.events.slice(0, 3).map((event) => (
                <li
                  key={event.id}
                  className="flex items-center gap-3 rounded-2xl border border-[#eef2fb] bg-[#fbfcff] p-3"
                >
                  <span className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-full bg-royal text-white">
                    <span className="font-display text-[0.85rem] font-bold leading-none">
                      {event.day}
                    </span>
                    <span className="mt-0.5 text-[0.42rem] uppercase tracking-[0.08em] text-white/75">
                      {event.month}
                    </span>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[0.78rem] font-semibold text-ink">
                      {event.title}
                    </span>
                    <span className="mt-0.5 block truncate text-[0.64rem] text-slate-ink/55">
                      {event.time} · {event.location}
                    </span>
                  </span>
                  <span className="hidden shrink-0 rounded-full border border-[#dfe6f5] px-2.5 py-1 text-[0.55rem] uppercase tracking-[0.1em] text-royal sm:inline-flex">
                    {event.tag}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* Activity log */}
      <section className="mt-4 rounded-3xl border border-[#e6ecf8] bg-white p-5 shadow-[0_24px_60px_-46px_rgba(7,17,51,0.35)]">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <History className="h-4 w-4 text-royal" />
            <div>
              <h2 className="font-display text-[1.05rem] font-bold tracking-[-0.03em] text-ink">
                So‘nggi harakatlar
              </h2>
              <p className="mt-0.5 text-[0.7rem] text-slate-ink/55">
                Panelda bajarilgan oxirgi o‘zgarishlar
              </p>
            </div>
          </div>
          {activity.length > 0 && (
            <button
              type="button"
              onClick={() => {
                clearActivity();
                push("Harakatlar tarixi tozalandi", "info");
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#dfe6f5] px-2.5 py-1.5 text-[0.66rem] font-semibold text-slate-ink/60 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Tozalash
            </button>
          )}
        </div>
        {activity.length === 0 ? (
          <p className="rounded-2xl bg-[#f6f9ff] p-5 text-sm text-slate-ink/60">
            Hozircha harakatlar yo‘q. Biror bo‘limda o‘zgarish kiritsangiz, shu yerda ko‘rinadi.
          </p>
        ) : (
          <ul className="flex flex-col divide-y divide-[#eef2fb]">
            {activity.slice(0, 8).map((entry) => {
              const style = activityStyles[entry.type];
              const Icon = style.icon;
              return (
                <li
                  key={entry.id}
                  className="flex items-start gap-3 py-2.5 first:pt-0 last:pb-0"
                >
                  <span
                    className={cx(
                      "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg",
                      style.tone,
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="break-words text-[0.78rem] font-medium text-ink">
                      {entry.message}
                    </p>
                    <p className="mt-0.5 text-[0.62rem] text-slate-ink/50">
                      {formatActivityTime(entry.at)}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
