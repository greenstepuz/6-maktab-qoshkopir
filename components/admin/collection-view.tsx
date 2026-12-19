"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Check, Eye, EyeOff, ImagePlus, Inbox, Pencil, Play, Plus, Search, Trash2, X } from "lucide-react";
import { newId, type CollectionKey, type MediaItem } from "@/lib/content-store";
import {
  Button,
  ConfirmDialog,
  Drawer,
  EmptyState,
  Field,
  ImagePicker,
  Select,
  TextArea,
  TextInput,
  Toggle,
  ViewHeader,
  cx,
  imageOptions,
  useToast,
} from "./ui";

export type AdminFieldType =
  | "text"
  | "textarea"
  | "number"
  | "image"
  | "images"
  | "media"
  | "toggle"
  | "select";

export interface AdminFieldDef {
  key: string;
  label: string;
  type?: AdminFieldType;
  placeholder?: string;
  hint?: string;
  options?: string[];
  required?: boolean;
  wide?: boolean;
}

export interface CollectionConfig<T extends { id: string }> {
  kind: CollectionKey;
  title: string;
  description: string;
  singular: string;
  searchPlaceholder: string;
  fields: AdminFieldDef[];
  primary: (item: T) => string;
  secondary: (item: T) => string;
  meta?: (item: T) => string;
  image?: (item: T) => string;
  status?: (item: T) => boolean | null;
  searchText: (item: T) => string;
}

function makeBlank(fields: AdminFieldDef[]): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const field of fields) {
    const type = field.type ?? "text";
    if (type === "number") out[field.key] = 0;
    else if (type === "toggle") out[field.key] = true;
    else if (type === "select") out[field.key] = field.options?.[0] ?? "";
    else if (type === "image") out[field.key] = imageOptions[0] ?? "";
    else if (type === "images" || type === "media") out[field.key] = [];
    else out[field.key] = "";
  }
  return out;
}

/** Multi-select image picker: toggle library thumbnails + add custom URLs. */
function MultiImagePicker({
  value,
  onChange,
}: {
  value: string[];
  onChange: (next: string[]) => void;
}) {
  const [url, setUrl] = useState("");
  const selected = value.filter((src) => typeof src === "string" && src);

  const toggle = (src: string) => {
    onChange(
      selected.includes(src)
        ? selected.filter((entry) => entry !== src)
        : [...selected, src],
    );
  };

  const addUrl = () => {
    const trimmed = url.trim();
    if (!trimmed || selected.includes(trimmed)) return;
    onChange([...selected, trimmed]);
    setUrl("");
  };

  return (
    <div className="flex flex-col gap-3">
      {selected.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {selected.map((src) => (
            <span key={src} className="relative h-16 w-24 overflow-hidden rounded-xl border border-[#dfe6f5] bg-[#eef3fd]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => toggle(src)}
                aria-label="Rasmni olib tashlash"
                className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-red-600"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </span>
          ))}
        </div>
      ) : (
        <p className="rounded-xl border border-dashed border-[#dfe6f5] bg-[#fbfcff] px-4 py-3 text-[0.72rem] text-slate-ink/60">
          Hozircha rasm tanlanmagan. Quyidan bir nechtasini belgilang.
        </p>
      )}

      <div className="grid max-h-44 grid-cols-4 gap-2 overflow-y-auto rounded-2xl border border-[#e6ecf8] bg-[#fbfcff] p-2 sm:grid-cols-5">
        {imageOptions.map((src) => {
          const active = selected.includes(src);
          return (
            <button
              key={src}
              type="button"
              onClick={() => toggle(src)}
              aria-pressed={active}
              aria-label={`Ish rasmini tanlash: ${src.split("/").pop()}`}
              className={cx(
                "relative aspect-[4/3] overflow-hidden rounded-lg border-2 transition-all",
                active
                  ? "border-royal ring-2 ring-royal/20"
                  : "border-transparent opacity-75 hover:opacity-100",
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
              {active && (
                <span className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-royal text-white">
                  <Check className="h-3 w-3" />
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-2">
        <TextInput
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              addUrl();
            }
          }}
          placeholder="yoki o‘z rasmingiz manzili (URL)"
          aria-label="Ish rasmi manzili (URL)"
          className="flex-1"
        />
        <Button type="button" variant="secondary" onClick={addUrl} disabled={!url.trim()}>
          <Plus className="h-4 w-4" />
          Qo‘shish
        </Button>
      </div>
    </div>
  );
}

/** Multi-media picker (images + videos) for post galleries. */
function MultiMediaPicker({
  value,
  onChange,
}: {
  value: MediaItem[];
  onChange: (next: MediaItem[]) => void;
}) {
  const [url, setUrl] = useState("");

  const isSelected = (src: string) =>
    value.some((entry) => entry.src === src);

  const toggleImage = (src: string) => {
    onChange(
      isSelected(src)
        ? value.filter((entry) => entry.src !== src)
        : [...value, { type: "image", src }],
    );
  };

  const removeAt = (index: number) =>
    onChange(value.filter((_, i) => i !== index));

  const detectType = (src: string): MediaItem["type"] =>
    /\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(src) ? "video" : "image";

  const addUrl = () => {
    const trimmed = url.trim();
    if (!trimmed || isSelected(trimmed)) return;
    onChange([...value, { type: detectType(trimmed), src: trimmed }]);
    setUrl("");
  };

  return (
    <div className="flex flex-col gap-3">
      {value.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {value.map((item, i) => (
            <span
              key={`${item.src}-${i}`}
              className="relative h-16 w-24 overflow-hidden rounded-xl border border-[#dfe6f5] bg-[#eef3fd]"
            >
              {item.type === "video" ? (
                <>
                  <video
                    src={item.src}
                    muted
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute bottom-1 left-1 inline-flex items-center gap-1 rounded-full bg-black/55 px-1.5 py-0.5 text-[0.52rem] font-semibold uppercase text-white">
                    <Play className="h-2.5 w-2.5" aria-hidden="true" />
                    Video
                  </span>
                </>
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.src} alt="" className="h-full w-full object-cover" />
              )}
              <button
                type="button"
                onClick={() => removeAt(i)}
                aria-label="Mediani olib tashlash"
                className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-black/55 text-white transition-colors hover:bg-red-600"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </span>
          ))}
        </div>
      ) : (
        <p className="rounded-xl border border-dashed border-[#dfe6f5] bg-[#fbfcff] px-4 py-3 text-[0.72rem] text-slate-ink/60">
          Hozircha media yo‘q. Quyidan rasmlar tanlang yoki video havolasini qo‘shing.
        </p>
      )}

      <div className="grid max-h-44 grid-cols-4 gap-2 overflow-y-auto rounded-2xl border border-[#e6ecf8] bg-[#fbfcff] p-2 sm:grid-cols-5">
        {imageOptions.map((src) => {
          const active = isSelected(src);
          return (
            <button
              key={src}
              type="button"
              onClick={() => toggleImage(src)}
              aria-pressed={active}
              aria-label={`Media tanlash: ${src.split("/").pop()}`}
              className={cx(
                "relative aspect-[4/3] overflow-hidden rounded-lg border-2 transition-all",
                active
                  ? "border-royal ring-2 ring-royal/20"
                  : "border-transparent opacity-75 hover:opacity-100",
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
              {active && (
                <span className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-royal text-white">
                  <Check className="h-3 w-3" />
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-2">
        <TextInput
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              addUrl();
            }
          }}
          placeholder="Rasm yoki video URL: https://.../video.mp4"
          aria-label="Rasm yoki video manzili (URL)"
          className="flex-1"
        />
        <Button type="button" variant="secondary" onClick={addUrl} disabled={!url.trim()}>
          <ImagePlus className="h-4 w-4" />
          Qo‘shish
        </Button>
      </div>
    </div>
  );
}

interface CollectionViewProps<T extends { id: string }> {
  config: CollectionConfig<T>;
  items: T[];
  onSave: (item: T) => void;
  onSaveMany?: (items: T[]) => void;
  onRemove: (id: string) => void;
  onRemoveMany?: (ids: string[]) => void;
}

export function CollectionView<T extends { id: string }>({
  config,
  items,
  onSave,
  onSaveMany,
  onRemove,
  onRemoveMany,
}: CollectionViewProps<T>) {
  const { push } = useToast();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "published" | "draft">("all");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<T | null>(null);
  const [form, setForm] = useState<Record<string, unknown>>({});
  const [error, setError] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [bulkDeleteOpen, setBulkDeleteOpen] = useState(false);

  const hasStatus = Boolean(config.status);

  useEffect(() => {
    setSelected(new Set());
  }, [query, statusFilter]);

  useEffect(() => {
    setSelected((prev) => {
      if (prev.size === 0) return prev;
      const ids = new Set(items.map((item) => item.id));
      const next = new Set(Array.from(prev).filter((id) => ids.has(id)));
      return next.size === prev.size ? prev : next;
    });
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (q && !config.searchText(item).toLowerCase().includes(q)) return false;
      if (hasStatus && config.status && statusFilter !== "all") {
        const published = config.status(item);
        if (statusFilter === "published" && !published) return false;
        if (statusFilter === "draft" && published) return false;
      }
      return true;
    });
  }, [items, query, statusFilter, config, hasStatus]);

  const openCreate = () => {
    setEditing(null);
    setForm(makeBlank(config.fields));
    setError(null);
    setOpen(true);
  };

  const openEdit = (item: T) => {
    const record = item as unknown as Record<string, unknown>;
    const next: Record<string, unknown> = {};
    for (const field of config.fields) {
      next[field.key] =
        record[field.key] ?? (field.type === "images" || field.type === "media" ? [] : "");
    }
    setEditing(item);
    setForm(next);
    setError(null);
    setOpen(true);
  };

  const close = () => {
    setOpen(false);
    setError(null);
  };

  const setField = (key: string, value: unknown) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const submit = () => {
    for (const field of config.fields) {
      if (!field.required) continue;
      const value = form[field.key];
      if (typeof value === "string" && !value.trim()) {
        setError(`“${field.label}” maydonini to‘ldiring.`);
        return;
      }
    }
    const base = editing ?? { id: newId(config.kind) };
    const next = { ...base, ...form } as unknown as T;
    onSave(next);
    push(editing ? `${config.singular} yangilandi` : `${config.singular} qo‘shildi`);
    setOpen(false);
  };

  const togglePublish = (item: T) => {
    if (!config.status) return;
    const current = config.status(item);
    const next = { ...item, published: !current } as unknown as T;
    onSave(next);
    push(current ? "Chop etishdan olindi (qoralama)" : "Chop etildi", "info");
  };

  const toggleSelect = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const clearSelection = () => setSelected(new Set());

  const allFilteredSelected =
    filtered.length > 0 && filtered.every((item) => selected.has(item.id));

  const toggleAll = () => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (filtered.length > 0 && filtered.every((item) => next.has(item.id))) {
        filtered.forEach((item) => next.delete(item.id));
      } else {
        filtered.forEach((item) => next.add(item.id));
      }
      return next;
    });
  };

  const selectedItems = useMemo(
    () => items.filter((item) => selected.has(item.id)),
    [items, selected],
  );

  const bulkPublish = (published: boolean) => {
    if (!config.status || selectedItems.length === 0) return;
    const updates = selectedItems.map(
      (item) => ({ ...item, published }) as unknown as T,
    );
    if (onSaveMany) onSaveMany(updates);
    else updates.forEach(onSave);
    push(
      `${updates.length} ta ${config.singular.toLowerCase()} ${
        published ? "chop etildi" : "qoralamaga o‘tkazildi"
      }`,
      "info",
    );
    clearSelection();
  };

  const bulkDelete = () => {
    if (selectedItems.length === 0) return;
    const ids = selectedItems.map((item) => item.id);
    if (onRemoveMany) onRemoveMany(ids);
    else ids.forEach(onRemove);
    push(`${ids.length} ta ${config.singular.toLowerCase()} o‘chirildi`, "info");
    clearSelection();
    setBulkDeleteOpen(false);
  };

  const deleteTarget = items.find((item) => item.id === deleteId) ?? null;

  return (
    <div>
      <ViewHeader title={config.title} description={config.description}>
        <span className="hidden items-center rounded-full border border-[#dfe6f5] bg-white px-3.5 py-2 text-[0.68rem] font-semibold text-slate-ink sm:inline-flex">
          Jami: {items.length}
        </span>
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" />
          Yangi qo‘shish
        </Button>
      </ViewHeader>

      <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-ink/40" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={config.searchPlaceholder}
            aria-label="Qidirish"
            className="w-full rounded-xl border border-[#dfe6f5] bg-white py-2.5 pl-10 pr-4 text-sm text-ink outline-none transition placeholder:text-slate-ink/40 focus:border-royal focus:ring-4 focus:ring-royal/10"
          />
        </div>
        {hasStatus && (
          <div className="flex items-center gap-1 rounded-xl border border-[#dfe6f5] bg-white p-1">
            {(
              [
                ["all", "Barchasi"],
                ["published", "Chop etilgan"],
                ["draft", "Qoralama"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setStatusFilter(value)}
                className={cx(
                  "rounded-lg px-3 py-1.5 text-[0.68rem] font-semibold transition-colors",
                  statusFilter === value
                    ? "bg-[#071133] text-white"
                    : "text-slate-ink/60 hover:text-ink",
                )}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>

      {filtered.length > 0 && (
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#dfe6f5] bg-white px-3 py-2 text-[0.7rem] font-semibold text-slate-ink transition-colors hover:border-royal/40">
            <input
              type="checkbox"
              checked={allFilteredSelected}
              onChange={toggleAll}
              className="h-3.5 w-3.5 accent-[#1f4bff]"
            />
            Barchasini tanlash
          </label>
          {selectedItems.length > 0 && (
            <>
              <span className="rounded-full bg-royal/10 px-2.5 py-1 text-[0.64rem] font-semibold text-royal">
                {selectedItems.length} ta tanlandi
              </span>
              {hasStatus && (
                <>
                  <button
                    type="button"
                    onClick={() => bulkPublish(true)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-[0.66rem] font-semibold text-emerald-700 transition-colors hover:bg-emerald-100"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Chop etish
                  </button>
                  <button
                    type="button"
                    onClick={() => bulkPublish(false)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-[0.66rem] font-semibold text-amber-700 transition-colors hover:bg-amber-100"
                  >
                    <EyeOff className="h-3.5 w-3.5" />
                    Qoralama
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={() => setBulkDeleteOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-[0.66rem] font-semibold text-red-600 transition-colors hover:bg-red-100"
              >
                <Trash2 className="h-3.5 w-3.5" />
                O‘chirish
              </button>
              <button
                type="button"
                onClick={clearSelection}
                className="rounded-lg px-2 py-1.5 text-[0.66rem] font-semibold text-slate-ink/60 transition-colors hover:text-ink"
              >
                Bekor qilish
              </button>
            </>
          )}
        </div>
      )}

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Inbox className="h-6 w-6" />}
          title={items.length === 0 ? "Hozircha bo‘sh" : "Natija topilmadi"}
          text={
            items.length === 0
              ? `Birinchi ${config.singular.toLowerCase()}ni qo‘shing — u darhol saytda paydo bo‘ladi.`
              : "Qidiruv so‘zini o‘zgartirib ko‘ring yoki filtrni tozalang."
          }
          action={
            items.length === 0 ? (
              <Button onClick={openCreate}>
                <Plus className="h-4 w-4" />
                {config.singular} qo‘shish
              </Button>
            ) : undefined
          }
        />
      ) : (
        <div className="overflow-hidden rounded-3xl border border-[#e6ecf8] bg-white shadow-[0_24px_60px_-42px_rgba(7,17,51,0.35)]">
          {filtered.map((item) => {
            const published = config.status ? config.status(item) : null;
            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="group flex items-center gap-3 border-b border-[#eef2fb] p-3 last:border-0 sm:gap-4 sm:p-4"
              >
                <input
                  type="checkbox"
                  checked={selected.has(item.id)}
                  onChange={() => toggleSelect(item.id)}
                  aria-label={`Tanlash: ${config.primary(item)}`}
                  className="h-4 w-4 shrink-0 cursor-pointer accent-[#1f4bff]"
                />
                {config.image && config.image(item) && (
                  <div className="h-14 w-20 shrink-0 overflow-hidden rounded-xl bg-[#eef3fd] sm:h-16 sm:w-24">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={config.image(item)}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="line-clamp-2 text-[0.86rem] font-semibold leading-snug text-ink">
                      {config.primary(item)}
                    </h3>
                    {published !== null && (
                      <span
                        className={cx(
                          "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[0.55rem] font-semibold uppercase tracking-[0.08em]",
                          published
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-700",
                        )}
                      >
                        <span
                          className={cx(
                            "h-1.5 w-1.5 rounded-full",
                            published ? "bg-emerald-500" : "bg-amber-500",
                          )}
                        />
                        {published ? "Chop etilgan" : "Qoralama"}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 truncate text-[0.72rem] text-slate-ink/60">
                    {config.secondary(item)}
                  </p>
                  {config.meta && (
                    <p className="mt-0.5 hidden truncate text-[0.66rem] text-slate-ink/45 sm:block">
                      {config.meta(item)}
                    </p>
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  {published !== null && (
                    <button
                      type="button"
                      onClick={() => togglePublish(item)}
                      aria-label={published ? "Chop etishdan olish" : "Chop etish"}
                      title={published ? "Chop etishdan olish" : "Chop etish"}
                      className="hidden h-9 w-9 items-center justify-center rounded-xl text-slate-ink/55 transition-colors hover:bg-royal/[0.07] hover:text-royal sm:flex"
                    >
                      {published ? (
                        <Eye className="h-4 w-4" />
                      ) : (
                        <EyeOff className="h-4 w-4" />
                      )}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => openEdit(item)}
                    aria-label="Tahrirlash"
                    title="Tahrirlash"
                    className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-ink/55 transition-colors hover:bg-royal/[0.07] hover:text-royal"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteId(item.id)}
                    aria-label="O‘chirish"
                    title="O‘chirish"
                    className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-ink/55 transition-colors hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      <Drawer
        open={open}
        onClose={close}
        title={editing ? `${config.singular}ni tahrirlash` : `Yangi ${config.singular.toLowerCase()}`}
        subtitle="O‘zgarishlar saqlangach saytda darhol ko‘rinadi (o‘zbekcha versiyada)."
        footer={
          <div className="flex items-center justify-between gap-3">
            <span className="hidden text-[0.64rem] text-slate-ink/45 sm:block">
              Demo ma’lumot · brauzer xotirasida saqlanadi
            </span>
            <div className="flex w-full justify-end gap-2 sm:w-auto">
              <Button variant="secondary" onClick={close}>
                Bekor qilish
              </Button>
              <Button type="submit" form="collection-form">
                {editing ? "Saqlash" : "Qo‘shish"}
              </Button>
            </div>
          </div>
        }
      >
        <form
          id="collection-form"
          onSubmit={(event) => {
            event.preventDefault();
            submit();
          }}
          className="grid gap-4 sm:grid-cols-2"
        >
          {error && (
            <p
              role="alert"
              className="sm:col-span-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[0.78rem] font-medium text-red-700"
            >
              {error}
            </p>
          )}
          {config.fields.map((field) => {
            const type = field.type ?? "text";
            const value = form[field.key];
            const wide =
              field.wide ||
              type === "textarea" ||
              type === "image" ||
              type === "images" ||
              type === "media" ||
              type === "toggle";
            const content = (() => {
              if (type === "textarea") {
                return (
                  <TextArea
                    value={String(value ?? "")}
                    onChange={(event) => setField(field.key, event.target.value)}
                    placeholder={field.placeholder}
                    rows={4}
                  />
                );
              }
              if (type === "number") {
                return (
                  <TextInput
                    type="number"
                    value={Number(value ?? 0)}
                    onChange={(event) =>
                      setField(
                        field.key,
                        event.target.value === "" ? 0 : Number(event.target.value),
                      )
                    }
                  />
                );
              }
              if (type === "select") {
                return (
                  <Select
                    value={String(value ?? "")}
                    onChange={(event) => setField(field.key, event.target.value)}
                  >
                    {(field.options ?? []).map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </Select>
                );
              }
              if (type === "toggle") {
                return (
                  <Toggle
                    checked={Boolean(value)}
                    onChange={(next) => setField(field.key, next)}
                    label={field.label}
                    description={field.hint}
                  />
                );
              }
              if (type === "image") {
                return (
                  <ImagePicker
                    value={String(value ?? "")}
                    onChange={(next) => setField(field.key, next)}
                  />
                );
              }
              if (type === "images") {
                return (
                  <MultiImagePicker
                    value={
                      Array.isArray(value)
                        ? value.filter((src): src is string => typeof src === "string")
                        : []
                    }
                    onChange={(next) => setField(field.key, next)}
                  />
                );
              }
              if (type === "media") {
                return (
                  <MultiMediaPicker
                    value={
                      Array.isArray(value)
                        ? value.filter(
                            (entry): entry is MediaItem =>
                              !!entry &&
                              typeof entry === "object" &&
                              ((entry as MediaItem).type === "image" ||
                                (entry as MediaItem).type === "video") &&
                              typeof (entry as MediaItem).src === "string",
                          )
                        : []
                    }
                    onChange={(next) => setField(field.key, next)}
                  />
                );
              }
              return (
                <TextInput
                  value={String(value ?? "")}
                  onChange={(event) => setField(field.key, event.target.value)}
                  placeholder={field.placeholder}
                />
              );
            })();

            if (type === "toggle" || type === "image" || type === "images" || type === "media") {
              return (
                <div key={field.key} className={wide ? "sm:col-span-2" : undefined}>
                  {(type === "image" || type === "images" || type === "media") && (
                    <span className="mb-1.5 block text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-slate-ink">
                      {field.label}
                    </span>
                  )}
                  {content}
                </div>
              );
            }

            return (
              <Field
                key={field.key}
                label={field.label}
                hint={field.hint}
                required={field.required}
                className={wide ? "sm:col-span-2" : undefined}
              >
                {content}
              </Field>
            );
          })}
        </form>
      </Drawer>

      <ConfirmDialog
        open={deleteId !== null}
        title={`${config.singular} o‘chirilsinmi?`}
        description={
          deleteTarget
            ? `“${config.primary(deleteTarget)}” butunlay o‘chiriladi. Bu amalni bekor qilish mumkin emas.`
            : "Bu amalni bekor qilish mumkin emas."
        }
        onCancel={() => setDeleteId(null)}
        onConfirm={() => {
          if (deleteId) {
            onRemove(deleteId);
            push(`${config.singular} o‘chirildi`, "info");
          }
          setDeleteId(null);
        }}
      />

      <ConfirmDialog
        open={bulkDeleteOpen}
        title={`${selectedItems.length} ta ${config.singular.toLowerCase()} o‘chirilsinmi?`}
        description="Tanlangan barcha yozuvlar butunlay o‘chiriladi. Bu amalni bekor qilib bo‘lmaydi."
        confirmLabel="Ha, o‘chirish"
        onCancel={() => setBulkDeleteOpen(false)}
        onConfirm={bulkDelete}
      />
    </div>
  );
}
