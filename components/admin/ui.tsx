"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ButtonHTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, Check, ImagePlus, X } from "lucide-react";
import { images } from "@/lib/data";

export function cx(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

export const imageOptions = Array.from(
  new Set<string>([
    images.heroMain,
    images.heroSecondary,
    images.aboutMain,
    images.aboutSecondary,
    images.achievement,
    ...images.news,
    ...images.gallery,
    ...images.events,
    ...images.teacherPhotos,
  ]),
);

/* ------------------------------- Toasts -------------------------------- */

export type ToastTone = "success" | "error" | "info";
interface ToastItem {
  id: number;
  message: string;
  tone: ToastTone;
}

const ToastContext = createContext<{
  push: (message: string, tone?: ToastTone) => void;
} | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const push = useCallback((message: string, tone: ToastTone = "success") => {
    const id = Date.now() + Math.random();
    setItems((prev) => [...prev.slice(-2), { id, message, tone }]);
    window.setTimeout(() => {
      setItems((prev) => prev.filter((item) => item.id !== id));
    }, 3200);
  }, []);

  const value = useMemo(() => ({ push }), [push]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      {mounted
        ? createPortal(
            <div className="pointer-events-none fixed bottom-24 left-1/2 z-[130] flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 flex-col items-center gap-2 lg:bottom-7 lg:left-auto lg:right-7 lg:translate-x-0 lg:items-end">
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 16, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    role="status"
                    className={cx(
                      "flex w-full items-center gap-2.5 rounded-2xl border px-4 py-3 text-sm font-medium shadow-[0_24px_50px_-20px_rgba(7,17,51,0.5)] backdrop-blur-xl lg:w-auto",
                      item.tone === "success" &&
                        "border-emerald-200 bg-white/95 text-emerald-700",
                      item.tone === "error" &&
                        "border-red-200 bg-white/95 text-red-700",
                      item.tone === "info" && "border-[#dfe6f5] bg-white/95 text-ink",
                    )}
                  >
                    {item.tone === "success" && (
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                    )}
                    {item.tone === "error" && (
                      <AlertTriangle className="h-4 w-4 shrink-0 text-red-500" />
                    )}
                    {item.message}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>,
            document.body,
          )
        : null}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside ToastProvider");
  return ctx;
}

/* ------------------------------- Buttons ------------------------------- */

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "dark";
  size?: "sm" | "md";
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cx(
        "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-royal/20 disabled:cursor-not-allowed disabled:opacity-50 active:scale-[0.98]",
        size === "sm" ? "px-3 py-2 text-[0.72rem]" : "px-4 py-2.5 text-[0.8rem]",
        variant === "primary" &&
          "bg-royal text-white shadow-[0_14px_30px_-14px_rgba(31,75,255,0.9)] hover:bg-[#173ed6]",
        variant === "secondary" &&
          "border border-[#dfe6f5] bg-white text-ink hover:border-royal/40 hover:text-royal",
        variant === "ghost" && "text-slate-ink hover:bg-ink/[0.05] hover:text-ink",
        variant === "danger" &&
          "border border-red-200 bg-red-50 text-red-600 hover:bg-red-100",
        variant === "dark" && "bg-[#071133] text-white hover:bg-[#0d1e57]",
        className,
      )}
      {...props}
    />
  );
}

/* -------------------------------- Form --------------------------------- */

export function Field({
  label,
  hint,
  required,
  children,
  className,
}: {
  label: string;
  hint?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={cx("flex flex-col gap-1.5", className)}>
      <span className="flex items-baseline justify-between gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-slate-ink">
        <span>
          {label}
          {required && <span className="ml-1 text-royal">*</span>}
        </span>
        {hint && (
          <span className="text-[0.6rem] font-normal normal-case tracking-normal text-slate-ink/50">
            {hint}
          </span>
        )}
      </span>
      {children}
    </label>
  );
}

const controlClass =
  "w-full rounded-xl border border-[#dfe6f5] bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition placeholder:text-slate-ink/35 focus:border-royal focus:ring-4 focus:ring-royal/10";

export function TextInput({
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cx(controlClass, className)} {...props} />;
}

export function TextArea({
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cx(controlClass, "min-h-[100px] resize-y leading-relaxed", className)}
      {...props}
    />
  );
}

export function Select({
  className,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select className={cx(controlClass, "appearance-none", className)} {...props}>
      {children}
    </select>
  );
}

export function Toggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between gap-4 rounded-xl border border-[#dfe6f5] bg-white px-4 py-3 text-left transition-colors hover:border-royal/30"
    >
      <span>
        <span className="block text-sm font-semibold text-ink">{label}</span>
        {description && (
          <span className="mt-0.5 block text-[0.72rem] text-slate-ink/60">{description}</span>
        )}
      </span>
      <span
        className={cx(
          "relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200",
          checked ? "bg-royal" : "bg-[#d7e0f2]",
        )}
      >
        <span
          className={cx(
            "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all duration-200",
            checked ? "left-[22px]" : "left-0.5",
          )}
        />
      </span>
    </button>
  );
}

export function ImagePicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (next: string) => void;
}) {
  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-[#dfe6f5] bg-[#eef3fd]">
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="Tanlangan rasm" className="h-full w-full object-cover" />
        ) : (
          <span className="flex h-full items-center justify-center text-slate-ink/40">
            <ImagePlus className="h-8 w-8" />
          </span>
        )}
        <span className="absolute bottom-2 left-2 rounded-full bg-black/45 px-2.5 py-1 text-[0.55rem] uppercase tracking-[0.14em] text-white backdrop-blur">
          Demo rasm
        </span>
      </div>
      <div className="grid max-h-40 grid-cols-4 gap-2 overflow-y-auto rounded-2xl border border-[#e6ecf8] bg-[#fbfcff] p-2 sm:grid-cols-5">
        {imageOptions.map((src) => (
          <button
            key={src}
            type="button"
            onClick={() => onChange(src)}
            aria-label={`Rasm tanlash: ${src.split("/").pop()}`}
            className={cx(
              "relative aspect-[4/3] overflow-hidden rounded-lg border-2 transition-all",
              value === src
                ? "border-royal ring-2 ring-royal/20"
                : "border-transparent opacity-75 hover:opacity-100",
            )}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
          </button>
        ))}
      </div>
      <TextInput
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="yoki rasm manzili (URL)"
        aria-label="Rasm manzili"
      />
    </div>
  );
}

/* ------------------------------ Overlays ------------------------------- */

export function Drawer({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#040817]/55 backdrop-blur-sm"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="relative flex h-full w-full max-w-xl flex-col bg-white shadow-[0_0_80px_-20px_rgba(4,8,23,0.6)]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#e8eefb] px-5 py-4 sm:px-7 sm:py-5">
              <div>
                <h2 className="font-display text-[1.25rem] font-bold tracking-[-0.03em] text-ink">
                  {title}
                </h2>
                {subtitle && (
                  <p className="mt-1 text-[0.76rem] text-slate-ink/60">{subtitle}</p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Yopish"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#dfe6f5] text-slate-ink transition-colors hover:border-royal/40 hover:text-royal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">{children}</div>
            {footer && (
              <div className="border-t border-[#e8eefb] bg-[#fbfcff] px-5 py-4 sm:px-7">{footer}</div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = "O‘chirish",
  cancelLabel = "Bekor qilish",
  tone = "danger",
  onCancel,
  onConfirm,
}: {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  tone?: "danger" | "primary";
  onCancel: () => void;
  onConfirm: () => void;
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCancel();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onCancel]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCancel}
            className="absolute inset-0 bg-[#040817]/60 backdrop-blur-sm"
          />
          <motion.div
            role="alertdialog"
            aria-modal="true"
            aria-label={title}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            className="relative w-full max-w-md rounded-[1.6rem] bg-white p-6 shadow-[0_40px_80px_-30px_rgba(4,8,23,0.6)]"
          >
            <span
              className={cx(
                "mb-4 flex h-11 w-11 items-center justify-center rounded-2xl",
                tone === "danger" ? "bg-red-50 text-red-600" : "bg-royal/10 text-royal",
              )}
            >
              <AlertTriangle className="h-5 w-5" />
            </span>
            <h2 className="font-display text-[1.2rem] font-bold tracking-[-0.03em] text-ink">
              {title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-ink">{description}</p>
            <div className="mt-6 flex justify-end gap-2">
              <Button variant="secondary" onClick={onCancel}>
                {cancelLabel}
              </Button>
              <Button variant={tone === "danger" ? "danger" : "primary"} onClick={onConfirm}>
                {confirmLabel}
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

/* ------------------------------- Layout -------------------------------- */

export function ViewHeader({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="font-display text-[1.7rem] font-bold leading-tight tracking-[-0.04em] text-ink sm:text-[2rem]">
          {title}
        </h1>
        {description && (
          <p className="mt-1.5 max-w-2xl text-[0.84rem] leading-relaxed text-slate-ink/70">
            {description}
          </p>
        )}
      </div>
      {children && <div className="flex shrink-0 flex-wrap items-center gap-2">{children}</div>}
    </div>
  );
}

export function EmptyState({
  icon,
  title,
  text,
  action,
}: {
  icon: ReactNode;
  title: string;
  text: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#d5e0f4] bg-white/70 px-6 py-14 text-center">
      <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-royal/[0.07] text-royal">
        {icon}
      </span>
      <h3 className="font-display text-lg font-bold tracking-[-0.03em] text-ink">{title}</h3>
      <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-slate-ink/65">{text}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
