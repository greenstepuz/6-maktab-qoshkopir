"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BarChart3,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Database,
  ExternalLink,
  Eye,
  EyeOff,
  Images,
  LayoutDashboard,
  Lock,
  LogOut,
  MoreHorizontal,
  Newspaper,
  Settings,
  ShieldCheck,
  Users,
} from "lucide-react";
import { ContentProvider, useContentStore } from "@/lib/content-store";
import { LogoMark } from "@/components/ui/logo";
import { EASE } from "@/lib/motion";
import { ToastProvider, ViewHeader, cx } from "./ui";
import type { AdminView } from "./types";
import { DashboardView } from "./dashboard-view";
import { DataView } from "./data-view";
import { SettingsView } from "./settings-view";
import {
  AchievementsView,
  EventsView,
  GalleryView,
  NewsView,
  StatsView,
  TeachersView,
} from "./collections";

const SESSION_KEY = "school6-admin-session";
const PASSCODE = "school6";

const DESKTOP_NAV = [
  { id: "dashboard", label: "Boshqaruv", icon: LayoutDashboard, group: "Asosiy" },
  { id: "news", label: "Yangiliklar", icon: Newspaper, group: "Kontent" },
  { id: "teachers", label: "O‘qituvchilar", icon: Users, group: "Kontent" },
  { id: "achievements", label: "Yutuqlar", icon: Award, group: "Kontent" },
  { id: "events", label: "Tadbirlar", icon: CalendarDays, group: "Kontent" },
  { id: "gallery", label: "Galereya", icon: Images, group: "Kontent" },
  { id: "stats", label: "Statistika", icon: BarChart3, group: "Kontent" },
  { id: "settings", label: "Sozlamalar", icon: Settings, group: "Tizim" },
  { id: "data", label: "Ma’lumotlar", icon: Database, group: "Tizim" },
] as const;

const NAV_GROUPS = ["Asosiy", "Kontent", "Tizim"] as const;

const MOBILE_NAV = [
  { id: "dashboard", label: "Boshqaruv", icon: LayoutDashboard },
  { id: "news", label: "Yangilik", icon: Newspaper },
  { id: "teachers", label: "Ustozlar", icon: Users },
  { id: "gallery", label: "Galereya", icon: Images },
  { id: "more", label: "Yana", icon: MoreHorizontal },
] as const;

const MORE_VIEWS: AdminView[] = [
  "events",
  "achievements",
  "stats",
  "settings",
  "data",
  "more",
];

export function AdminApp() {
  return (
    <ContentProvider>
      <ToastProvider>
        <AdminGate />
      </ToastProvider>
    </ContentProvider>
  );
}

function AdminGate() {
  const [stage, setStage] = useState<"boot" | "login" | "intro" | "app">("boot");

  useEffect(() => {
    let active = false;
    try {
      active = window.sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      active = false;
    }
    setStage(active ? "app" : "login");
  }, []);

  useEffect(() => {
    if (stage !== "intro") return;
    const timer = window.setTimeout(() => setStage("app"), 1500);
    return () => window.clearTimeout(timer);
  }, [stage]);

  const handleLogin = () => {
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* private mode */
    }
    setStage("intro");
  };

  const handleLogout = () => {
    try {
      window.sessionStorage.removeItem(SESSION_KEY);
    } catch {
      /* private mode */
    }
    setStage("login");
  };

  return (
    <div className="min-h-[100svh] bg-[#040817]">
      <AnimatePresence mode="wait">
        {stage === "boot" && (
        <motion.div
          key="boot"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex min-h-[100svh] items-center justify-center bg-[#040817]"
        >
          <LogoMark className="h-14 w-14" />
        </motion.div>
      )}
      {stage === "login" && (
        <motion.div key="login" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <LoginScreen onSuccess={handleLogin} />
        </motion.div>
      )}
      {stage === "intro" && (
        <motion.div key="intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <IntroSplash />
        </motion.div>
      )}
        {stage === "app" && (
          <motion.div key="app" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <AdminShell onLogout={handleLogout} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function LoginScreen({ onSuccess }: { onSuccess: () => void }) {
  const [passcode, setPasscode] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (passcode.trim().toLowerCase() === PASSCODE) {
      setError(null);
      onSuccess();
      return;
    }
    setError("Parol noto‘g‘ri. Demo parol: school6");
  };

  const features = [
    "Yangiliklar, tadbirlar va qoralamalar",
    "O‘qituvchilar va yutuqlar kartochkalari",
    "Galereya, statistika va ommaviy amallar",
    "Sayt sozlamalari, JSON zaxira va harakatlar tarixi",
  ];

  return (
    <div className="relative min-h-[100svh] overflow-hidden bg-[#040817] text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-0 h-[520px] w-[520px] rounded-full bg-royal/25 blur-[130px]" />
        <div className="absolute bottom-0 right-0 h-[480px] w-[480px] rounded-full bg-cyan/10 blur-[130px]" />
        <div className="grid-lines absolute inset-0 opacity-40" />
      </div>

      <div className="relative mx-auto flex min-h-[100svh] w-full max-w-[1180px] flex-col lg:grid lg:grid-cols-2 lg:items-center lg:gap-14 lg:px-8 lg:py-10">
        {/* brand */}
        <div className="px-6 pb-4 pt-10 sm:px-10 lg:px-0 lg:py-0">
          <div className="flex items-center gap-3">
            <LogoMark className="h-11 w-11" />
            <div className="flex flex-col leading-none">
              <span className="font-display text-[1.05rem] font-extrabold tracking-[-0.04em]">
                6-MAKTAB
              </span>
              <span className="mt-1 text-[0.55rem] font-semibold uppercase tracking-[0.28em] text-cyan/80">
                Toshkent · 1986
              </span>
            </div>
          </div>

          <span className="mt-8 hidden items-center gap-2 rounded-full border border-cyan/20 bg-cyan/[0.06] px-3.5 py-1.5 text-[0.58rem] uppercase tracking-[0.2em] text-cyan/80 lg:inline-flex">
            <ShieldCheck className="h-3.5 w-3.5" />
            Admin panel · Demo
          </span>

          <h1 className="mt-5 font-display text-[2.3rem] font-extrabold leading-[1.03] tracking-[-0.05em] sm:text-[2.9rem] lg:mt-6 lg:text-[3.5rem]">
            Maktab boshqaruvi —{" "}
            <span className="font-accent font-normal italic text-cyan">bir joyda.</span>
          </h1>
          <p className="mt-4 max-w-md text-[0.9rem] leading-relaxed text-white/50">
            Yangiliklar, o‘qituvchilar, tadbirlar, galereya va sayt sozlamalarini bir necha
            bosishda tahrirlang.
          </p>

          <ul className="mt-7 hidden flex-col gap-2.5 text-[0.8rem] text-white/60 sm:flex lg:mt-9">
            {features.map((feature) => (
              <li key={feature} className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan/80" />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        {/* form */}
        <div className="px-5 pb-10 pt-4 sm:px-10 lg:px-0 lg:py-0">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="relative mx-auto w-full max-w-md overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-[0_40px_100px_-40px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:p-8"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-royal/25 blur-3xl" />
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[0.55rem] uppercase tracking-[0.18em] text-white/45">
                <Lock className="h-3 w-3 text-cyan/80" />
                Himoyalangan kirish
              </span>
              <h2 className="mt-4 font-display text-[1.6rem] font-bold tracking-[-0.04em]">
                Panelga kirish
              </h2>
              <p className="mt-1.5 text-[0.78rem] leading-relaxed text-white/45">
                Demo parolni kiriting va boshqaruv paneliga o‘ting.
              </p>

              <form onSubmit={submit} className="mt-6" noValidate>
                <label
                  htmlFor="admin-passcode"
                  className="mb-2 block text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-white/50"
                >
                  Demo parol
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
                  <input
                    id="admin-passcode"
                    type={show ? "text" : "password"}
                    value={passcode}
                    onChange={(event) => {
                      setPasscode(event.target.value);
                      if (error) setError(null);
                    }}
                    autoFocus
                    autoComplete="current-password"
                    placeholder="Parolni kiriting"
                    className="w-full rounded-2xl border border-white/12 bg-white/[0.05] py-3.5 pl-11 pr-12 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-cyan/50 focus:ring-4 focus:ring-cyan/10"
                  />
                  <button
                    type="button"
                    onClick={() => setShow((prev) => !prev)}
                    aria-label={show ? "Parolni yashirish" : "Parolni ko‘rsatish"}
                    className="absolute right-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl text-white/35 transition-colors hover:text-cyan"
                  >
                    {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>

                {error && (
                  <p
                    role="alert"
                    className="mt-3 rounded-xl border border-red-400/30 bg-red-400/10 px-3.5 py-2.5 text-[0.75rem] text-red-200"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-royal px-5 py-3.5 text-sm font-semibold text-white shadow-[0_20px_40px_-16px_rgba(31,75,255,0.9)] transition-all hover:bg-[#173ed6] active:scale-[0.99]"
                >
                  Panelga kirish
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>

              <div className="mt-4 rounded-2xl border border-cyan/15 bg-cyan/[0.05] px-4 py-3 text-[0.72rem] leading-relaxed text-white/50">
                <span className="font-semibold text-cyan/85">Demo parol:</span>{" "}
                <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[0.72rem] text-white">
                  school6
                </code>
                <span className="mt-1 block">
                  Bu shartli himoya — ma’lumotlar brauzerda saqlanadi, server yo‘q.
                </span>
              </div>

              <Link
                href="/"
                className="mt-5 inline-flex items-center gap-2 text-[0.72rem] font-semibold text-white/45 transition-colors hover:text-cyan"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Saytga qaytish
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function IntroSplash() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[150] flex flex-col items-center justify-center overflow-hidden bg-[#040817] px-6 text-white"
      role="status"
      aria-label="Boshqaruv paneli ochilmoqda"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-royal/25 blur-[120px]" />
        <div className="grid-lines absolute inset-0 opacity-40" />
      </div>
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="relative"
      >
        <LogoMark className="h-16 w-16" />
      </motion.div>
      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.5, ease: EASE }}
        className="relative mt-6 font-display text-[1.65rem] font-bold tracking-[-0.04em]"
      >
        Boshqaruv paneli
      </motion.h1>
      <p className="relative mt-1.5 text-[0.68rem] uppercase tracking-[0.24em] text-cyan/70">
        6-sonli maktab · Demo
      </p>
      <div className="relative mt-8 h-1 w-48 overflow-hidden rounded-full bg-white/10">
        <motion.div
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="h-full rounded-full bg-gradient-to-r from-royal via-electric to-cyan"
        />
      </div>
    </motion.div>
  );
}

function MoreView({
  navigate,
  onLogout,
}: {
  navigate: (view: AdminView) => void;
  onLogout: () => void;
}) {
  const { content } = useContentStore();
  const items = [
    {
      id: "achievements" as AdminView,
      label: "Yutuqlar",
      desc: "Olimpiada, sport va ijodiy natijalar",
      count: content.achievements.length,
      icon: Award,
    },
    {
      id: "events" as AdminView,
      label: "Tadbirlar",
      desc: "Taqvim va tadbirlar ro‘yxati",
      count: content.events.length,
      icon: CalendarDays,
    },
    {
      id: "stats" as AdminView,
      label: "Statistika",
      desc: "Raqamlar va ko‘rsatkichlar",
      count: content.stats.length,
      icon: BarChart3,
    },
    {
      id: "settings" as AdminView,
      label: "Sozlamalar",
      desc: "Aloqa, tagline, ijtimoiy tarmoqlar",
      icon: Settings,
    },
    {
      id: "data" as AdminView,
      label: "Ma’lumotlar",
      desc: "JSON eksport, import va tiklash",
      icon: Database,
    },
  ];

  return (
    <div>
      <ViewHeader title="Yana" description="Qolgan bo‘limlar va tizim amallari." />
      <div className="flex flex-col gap-2.5">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.id)}
              className="flex items-center gap-3.5 rounded-3xl border border-[#e6ecf8] bg-white p-4 text-left shadow-[0_24px_60px_-48px_rgba(7,17,51,0.35)] transition-all hover:-translate-y-0.5 hover:border-royal/30"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-royal/[0.08] text-royal">
                <Icon className="h-[18px] w-[18px]" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2">
                  <span className="text-[0.84rem] font-semibold text-ink">{item.label}</span>
                  {typeof item.count === "number" && (
                    <span className="rounded-full bg-[#eef3fd] px-2 py-0.5 text-[0.58rem] font-semibold text-slate-ink/60">
                      {item.count}
                    </span>
                  )}
                </span>
                <span className="mt-0.5 block truncate text-[0.68rem] text-slate-ink/55">
                  {item.desc}
                </span>
              </span>
              <ChevronRight className="h-4 w-4 shrink-0 text-slate-ink/35" />
            </button>
          );
        })}
      </div>

      <div className="mt-4 overflow-hidden rounded-3xl border border-[#e6ecf8] bg-white">
        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-3 border-b border-[#eef2fb] px-4 py-3.5 text-[0.78rem] font-semibold text-ink transition-colors hover:bg-[#f8faff]"
        >
          <ExternalLink className="h-4 w-4 text-royal" />
          Saytni yangi oynada ochish
          <ArrowRight className="ml-auto h-3.5 w-3.5 text-slate-ink/35" />
        </a>
        <button
          type="button"
          onClick={onLogout}
          className="flex w-full items-center gap-3 px-4 py-3.5 text-left text-[0.78rem] font-semibold text-red-600 transition-colors hover:bg-red-50"
        >
          <LogOut className="h-4 w-4" />
          Paneldan chiqish
        </button>
      </div>
    </div>
  );
}

function AdminShell({ onLogout }: { onLogout: () => void }) {
  const { content } = useContentStore();
  const [view, setView] = useState<AdminView>("dashboard");
  const mainRef = useRef<HTMLElement>(null);

  const navigate = useCallback((next: AdminView) => {
    setView(next);
    mainRef.current?.scrollTo({ top: 0, behavior: "auto" });
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const counts: Partial<Record<AdminView, number>> = {
    news: content.news.length,
    teachers: content.teachers.length,
    achievements: content.achievements.length,
    events: content.events.length,
    gallery: content.gallery.length,
    stats: content.stats.length,
  };

  const renderView = () => {
    switch (view) {
      case "news":
        return <NewsView />;
      case "teachers":
        return <TeachersView />;
      case "achievements":
        return <AchievementsView />;
      case "events":
        return <EventsView />;
      case "gallery":
        return <GalleryView />;
      case "stats":
        return <StatsView />;
      case "settings":
        return <SettingsView />;
      case "data":
        return <DataView />;
      case "more":
        return <MoreView navigate={navigate} onLogout={onLogout} />;
      default:
        return <DashboardView onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-[100svh] bg-[#f4f7fd] text-ink lg:flex lg:h-[100svh] lg:overflow-hidden">
      {/* Desktop sidebar */}
      <aside className="relative hidden w-[268px] shrink-0 flex-col overflow-hidden bg-[#071133] text-white lg:sticky lg:top-0 lg:flex lg:h-[100svh]">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-royal/30 blur-[90px]" />
          <div className="absolute bottom-0 right-0 h-56 w-56 rounded-full bg-cyan/10 blur-[90px]" />
          <div className="grid-lines absolute inset-0 opacity-20" />
        </div>

        <div className="relative flex items-center gap-3 px-6 pb-6 pt-7">
          <LogoMark className="h-10 w-10" />
          <div className="leading-none">
            <div className="font-display text-[1rem] font-extrabold tracking-[-0.04em]">
              6-MAKTAB
            </div>
            <div className="mt-1 text-[0.5rem] font-semibold uppercase tracking-[0.24em] text-cyan/75">
              Admin panel
            </div>
          </div>
        </div>

        <nav className="relative flex-1 overflow-y-auto px-4 pb-4" aria-label="Admin bo‘limlari">
          {NAV_GROUPS.map((group) => (
            <div key={group} className="mb-5">
              <div className="mb-2 px-3 text-[0.52rem] font-semibold uppercase tracking-[0.2em] text-white/25">
                {group}
              </div>
              <ul className="flex flex-col gap-1">
                {DESKTOP_NAV.filter((item) => item.group === group).map((item) => {
                  const Icon = item.icon;
                  const active = view === item.id;
                  const count = counts[item.id];
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => navigate(item.id)}
                        aria-current={active ? "page" : undefined}
                        className={cx(
                          "flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left text-[0.78rem] font-medium transition-all duration-200",
                          active
                            ? "bg-white text-[#071133] shadow-[0_16px_30px_-18px_rgba(0,0,0,0.7)]"
                            : "text-white/55 hover:bg-white/[0.06] hover:text-white",
                        )}
                      >
                        <Icon
                          className={cx(
                            "h-4 w-4 shrink-0",
                            active ? "text-royal" : "text-white/40",
                          )}
                        />
                        <span className="flex-1">{item.label}</span>
                        {typeof count === "number" && (
                          <span
                            className={cx(
                              "rounded-full px-2 py-0.5 text-[0.58rem] font-semibold",
                              active
                                ? "bg-royal/10 text-royal"
                                : "bg-white/[0.07] text-white/45",
                            )}
                          >
                            {count}
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="relative border-t border-white/10 p-4">
          <div className="mb-3 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-royal to-cyan font-display text-[0.7rem] font-bold text-white">
              DA
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[0.74rem] font-semibold text-white">
                Direktor
              </span>
              <span className="block truncate text-[0.56rem] uppercase tracking-[0.14em] text-white/35">
                Demo admin
              </span>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/12 px-3 py-2.5 text-[0.66rem] font-semibold text-white/65 transition hover:border-cyan/40 hover:text-cyan"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Sayt
            </a>
            <button
              type="button"
              onClick={onLogout}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/12 px-3 py-2.5 text-[0.66rem] font-semibold text-white/65 transition hover:border-red-400/40 hover:text-red-300"
            >
              <LogOut className="h-3.5 w-3.5" />
              Chiqish
            </button>
          </div>
        </div>
      </aside>

      <div className="flex min-h-[100svh] min-w-0 flex-1 flex-col lg:h-[100svh]">
        {/* Mobile top bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#e6ecf8] bg-white/85 px-4 py-3 backdrop-blur-xl lg:hidden">
          <div className="flex items-center gap-2.5">
            <LogoMark className="h-8 w-8" />
            <div className="leading-none">
              <div className="font-display text-[0.85rem] font-extrabold tracking-[-0.04em] text-ink">
                6-MAKTAB
              </div>
              <div className="mt-1 text-[0.46rem] font-semibold uppercase tracking-[0.2em] text-royal/70">
                Admin panel
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              aria-label="Saytni ko‘rish"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#e2e9f7] text-slate-ink/60 transition hover:text-royal"
            >
              <ExternalLink className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={onLogout}
              aria-label="Chiqish"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#e2e9f7] text-slate-ink/60 transition hover:border-red-200 hover:text-red-600"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </header>

        <main ref={mainRef} className="min-w-0 flex-1 lg:overflow-y-auto">
          <div className="mx-auto w-full max-w-[1180px] px-4 pb-28 pt-5 sm:px-6 lg:px-8 lg:pb-10 lg:pt-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={view}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
              >
                {renderView()}
              </motion.div>
            </AnimatePresence>
            <p className="mt-6 text-center text-[0.62rem] text-slate-ink/40 lg:text-left">
              Demo admin panel · ma’lumotlar faqat shu brauzerda saqlanadi · 6-sonli maktab
            </p>
          </div>
        </main>

        {/* Mobile bottom navigation */}
        <nav
          aria-label="Admin bo‘limlari"
          className="fixed inset-x-0 bottom-0 z-40 border-t border-[#e1e8f6] bg-white/92 backdrop-blur-xl lg:hidden"
          style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        >
          <div className="mx-auto grid max-w-lg grid-cols-5 px-2">
            {MOBILE_NAV.map((item) => {
              const Icon = item.icon;
              const active =
                item.id === "more" ? MORE_VIEWS.includes(view) : view === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  aria-current={active ? "page" : undefined}
                  className={cx(
                    "flex flex-col items-center gap-1 py-2 text-[0.55rem] font-semibold transition-colors",
                    active ? "text-royal" : "text-slate-ink/50",
                  )}
                >
                  <span
                    className={cx(
                      "flex h-7 w-11 items-center justify-center rounded-full transition-colors",
                      active ? "bg-royal/10 text-royal" : "text-slate-ink/45",
                    )}
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}
