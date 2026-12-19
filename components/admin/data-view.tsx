"use client";

import { useRef, useState } from "react";
import {
  AlertTriangle,
  CloudDownload,
  CloudUpload,
  Database,
  FileJson,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { useContentStore } from "@/lib/content-store";
import {
  Button,
  ConfirmDialog,
  Field,
  TextArea,
  ViewHeader,
  useToast,
} from "./ui";

export function DataView() {
  const { content, exportContent, importContent, resetContent } = useContentStore();
  const { push } = useToast();
  const [raw, setRaw] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);
  const [confirmImport, setConfirmImport] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const json = exportContent();
  const sizeKb = Math.max(0.1, new Blob([json]).size / 1024).toFixed(1);

  const onExport = () => {
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `school6-content-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    push("JSON zaxira fayli yuklab olindi");
  };

  const onFile = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setRaw(String(reader.result ?? ""));
      setFileName(file.name);
    };
    reader.onerror = () => push("Faylni o‘qib bo‘lmadi", "error");
    reader.readAsText(file);
  };

  return (
    <div>
      <ViewHeader
        title="Ma’lumotlar"
        description="Kontentni JSON ko‘rinishida zaxiralang, boshqa qurilmadan import qiling yoki boshlang‘ich holatga qaytaring."
      />

      <div className="mb-4 grid gap-3 sm:grid-cols-3">
        {[
          { label: "JSON hajmi", value: `${sizeKb} KB`, icon: FileJson },
          {
            label: "Yozuvlar soni",
            value: String(
              content.news.length +
                content.teachers.length +
                content.events.length +
                content.gallery.length +
                content.stats.length +
                content.achievements.length,
            ),
            icon: Database,
          },
          {
            label: "Saqlash joyi",
            value: "Brauzer xotirasi",
            icon: ShieldCheck,
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="flex items-center gap-3 rounded-2xl border border-[#e6ecf8] bg-white p-4"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-royal/[0.08] text-royal">
                <Icon className="h-[18px] w-[18px]" />
              </span>
              <span className="min-w-0">
                <span className="block text-[0.6rem] uppercase tracking-[0.14em] text-slate-ink/50">
                  {item.label}
                </span>
                <span className="mt-0.5 block truncate text-[0.86rem] font-semibold text-ink">
                  {item.value}
                </span>
              </span>
            </div>
          );
        })}
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <section className="rounded-3xl border border-[#e6ecf8] bg-white p-5 shadow-[0_24px_60px_-46px_rgba(7,17,51,0.35)] sm:p-6">
          <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-royal/10 text-royal">
            <CloudDownload className="h-5 w-5" />
          </span>
          <h2 className="font-display text-[1.1rem] font-bold tracking-[-0.03em] text-ink">
            Zaxira nusxasini olish
          </h2>
          <p className="mt-1.5 text-[0.8rem] leading-relaxed text-slate-ink/65">
            Barcha yangiliklar, o‘qituvchilar, yutuqlar, tadbirlar, galereya, statistika va sozlamalar
            bitta JSON faylga yuklab olinadi.
          </p>
          <pre className="mt-4 max-h-40 overflow-auto rounded-2xl border border-[#e6ecf8] bg-[#fbfcff] p-3.5 text-[0.66rem] leading-relaxed text-slate-ink/70">
            {`{\n  "news": ${content.news.length} ta,\n  "teachers": ${content.teachers.length} ta,\n  "achievements": ${content.achievements.length} ta,\n  "events": ${content.events.length} ta,\n  "gallery": ${content.gallery.length} ta,\n  "stats": ${content.stats.length} ta,\n  "settings": { ... }\n}`}
          </pre>
          <Button className="mt-5" onClick={onExport}>
            <CloudDownload className="h-4 w-4" />
            JSON yuklab olish
          </Button>
        </section>

        <section className="rounded-3xl border border-[#e6ecf8] bg-white p-5 shadow-[0_24px_60px_-46px_rgba(7,17,51,0.35)] sm:p-6">
          <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan/15 text-[#0a7f95]">
            <CloudUpload className="h-5 w-5" />
          </span>
          <h2 className="font-display text-[1.1rem] font-bold tracking-[-0.03em] text-ink">
            Import qilish
          </h2>
          <p className="mt-1.5 text-[0.8rem] leading-relaxed text-slate-ink/65">
            Avval yuklab olingan JSON faylni tanlang yoki matnini quyidagi maydonga joylashtiring.
            Mavjud ma’lumotlar almashtiriladi.
          </p>

          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            className="sr-only"
            onChange={(event) => onFile(event.target.files?.[0])}
          />
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Button variant="secondary" onClick={() => fileRef.current?.click()}>
              <FileJson className="h-4 w-4" />
              JSON fayl tanlash
            </Button>
            {fileName && (
              <span className="truncate rounded-full bg-[#f1f5fd] px-3 py-1.5 text-[0.66rem] text-slate-ink">
                {fileName}
              </span>
            )}
          </div>

          <Field label="JSON matni" className="mt-4">
            <TextArea
              value={raw}
              onChange={(event) => setRaw(event.target.value)}
              rows={6}
              placeholder='{ "news": [ ... ], "settings": { ... } }'
              className="font-mono text-[0.7rem]"
            />
          </Field>
          <Button
            className="mt-4"
            disabled={!raw.trim()}
            onClick={() => setConfirmImport(true)}
          >
            <CloudUpload className="h-4 w-4" />
            Import qilish
          </Button>
        </section>
      </div>

      <section className="mt-4 flex flex-col gap-4 rounded-3xl border border-red-100 bg-white p-5 shadow-[0_24px_60px_-46px_rgba(7,17,51,0.35)] sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-red-600">
            <RotateCcw className="h-5 w-5" />
          </span>
          <div>
            <h2 className="font-display text-[1.04rem] font-bold tracking-[-0.03em] text-ink">
              Boshlang‘ich holatga qaytarish
            </h2>
            <p className="mt-1 max-w-xl text-[0.78rem] leading-relaxed text-slate-ink/65">
              Barcha o‘zgarishlar o‘chib, boshlang‘ich kontent qayta tiklanadi. Bu amalni
              bekor qilib bo‘lmaydi.
            </p>
          </div>
        </div>
        <Button variant="danger" className="shrink-0" onClick={() => setConfirmReset(true)}>
          <RotateCcw className="h-4 w-4" />
          Tiklash
        </Button>
      </section>

      <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-amber-200/70 bg-amber-50/70 p-4 text-[0.74rem] leading-relaxed text-amber-900">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
        <span>
          <strong>Eslatma:</strong> bu panel brauzerda ishlaydi. Ma’lumotlar serverga
          yuborilmaydi — faqat shu brauzerning localStorage xotirasida saqlanadi. Boshqa qurilma
          yoki brauzerda ko‘rinishi uchun JSON import qiling.
        </span>
      </div>

      <ConfirmDialog
        open={confirmImport}
        tone="primary"
        title="Ma’lumotlar import qilinsinmi?"
        description="Mavjud kontent import qilinayotgan fayl bilan almashtiriladi. Davom etamizmi?"
        confirmLabel="Import qilish"
        onCancel={() => setConfirmImport(false)}
        onConfirm={() => {
          const result = importContent(raw);
          setConfirmImport(false);
          if (result.ok) {
            push("Ma’lumotlar muvaffaqiyatli import qilindi");
            setRaw("");
            setFileName(null);
            if (fileRef.current) fileRef.current.value = "";
          } else {
            push(result.error ?? "Import amalga oshmadi", "error");
          }
        }}
      />

      <ConfirmDialog
        open={confirmReset}
        title="Hammasi boshlang‘ich holatga qaytarilsinmi?"
        description="Saytga kiritilgan barcha o‘zgarishlar o‘chadi va boshlang‘ich kontent tiklanadi."
        confirmLabel="Ha, tiklash"
        onCancel={() => setConfirmReset(false)}
        onConfirm={() => {
          resetContent();
          setConfirmReset(false);
          setRaw("");
          setFileName(null);
          push("Boshlang‘ich kontent tiklandi", "info");
        }}
      />
    </div>
  );
}
