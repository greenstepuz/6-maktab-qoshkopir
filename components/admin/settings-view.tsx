"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { AtSign, Clock3, Globe2, Mail, MapPin, Phone, Save, ShieldCheck } from "lucide-react";
import { useContentStore, type SiteSettings } from "@/lib/content-store";
import { Button, Field, TextArea, TextInput, ViewHeader, useToast } from "./ui";

const EMPTY: SiteSettings = {
  schoolName: "",
  tagline: "",
  address: "",
  phone: "",
  email: "",
  hours: "",
  telegram: "",
  instagram: "",
  youtube: "",
  facebook: "",
};

export function SettingsView() {
  const { content, hydrated, updateSettings } = useContentStore();
  const { push } = useToast();
  const [form, setForm] = useState<SiteSettings>(EMPTY);

  useEffect(() => {
    if (hydrated) setForm(content.settings);
  }, [hydrated, content.settings]);

  const dirty = useMemo(
    () => JSON.stringify(form) !== JSON.stringify(content.settings),
    [form, content.settings],
  );

  const set = (key: keyof SiteSettings, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!form.schoolName.trim() || !form.phone.trim() || !form.email.trim()) {
      push("Maktab nomi, telefon va email majburiy.", "error");
      return;
    }
    updateSettings(form);
    push("Sozlamalar saqlandi");
  };

  const socialFields: { key: keyof SiteSettings; label: string; icon: typeof Globe2; placeholder: string }[] = [
    { key: "telegram", label: "Telegram", icon: Globe2, placeholder: "https://t.me/..." },
    { key: "instagram", label: "Instagram", icon: AtSign, placeholder: "https://instagram.com/..." },
    { key: "youtube", label: "YouTube", icon: Globe2, placeholder: "https://youtube.com/..." },
    { key: "facebook", label: "Facebook", icon: Globe2, placeholder: "https://facebook.com/..." },
  ];

  return (
    <form onSubmit={onSubmit}>
      <ViewHeader
        title="Sozlamalar"
        description="Maktab nomi, qisqa taqdimot va aloqa ma’lumotlari — saytning aloqa bo‘limi va footerida ko‘rinadi."
      >
        <Button type="submit" disabled={!dirty}>
          <Save className="h-4 w-4" />
          {dirty ? "O‘zgarishlarni saqlash" : "Saqlangan"}
        </Button>
      </ViewHeader>

      <div className="grid gap-4 xl:grid-cols-12">
        <div className="flex flex-col gap-4 xl:col-span-7">
          <section className="rounded-3xl border border-[#e6ecf8] bg-white p-5 shadow-[0_24px_60px_-46px_rgba(7,17,51,0.35)] sm:p-6">
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-royal/[0.08] text-royal">
                <ShieldCheck className="h-4 w-4" />
              </span>
              <div>
                <h2 className="font-display text-[1.02rem] font-bold tracking-[-0.03em] text-ink">
                  Umumiy ma’lumot
                </h2>
                <p className="text-[0.68rem] text-slate-ink/55">Brend va tavsif</p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Maktab nomi" required>
                <TextInput
                  value={form.schoolName}
                  onChange={(event) => set("schoolName", event.target.value)}
                  placeholder="6-sonli maktab"
                />
              </Field>
              <Field label="Ish vaqti" className="sm:col-span-1">
                <TextInput
                  value={form.hours}
                  onChange={(event) => set("hours", event.target.value)}
                  placeholder="Dushanba–Shanba, 08:00–18:00"
                />
              </Field>
              <Field label="Qisqa taqdimot (tagline)" className="sm:col-span-2">
                <TextArea
                  value={form.tagline}
                  onChange={(event) => set("tagline", event.target.value)}
                  rows={3}
                  placeholder="Maktab haqidagi bir-ikki jumla"
                />
              </Field>
            </div>
          </section>

          <section className="rounded-3xl border border-[#e6ecf8] bg-white p-5 shadow-[0_24px_60px_-46px_rgba(7,17,51,0.35)] sm:p-6">
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-royal/[0.08] text-royal">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <h2 className="font-display text-[1.02rem] font-bold tracking-[-0.03em] text-ink">
                  Aloqa ma’lumotlari
                </h2>
                <p className="text-[0.68rem] text-slate-ink/55">
                  Demo manzil va kontaktlar
                </p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Manzil" className="sm:col-span-2">
                <TextInput
                  value={form.address}
                  onChange={(event) => set("address", event.target.value)}
                  placeholder="Toshkent shahri, ..."
                />
              </Field>
              <Field label="Telefon" required>
                <TextInput
                  value={form.phone}
                  onChange={(event) => set("phone", event.target.value)}
                  placeholder="+998 71 000 00 06"
                />
              </Field>
              <Field label="Email" required>
                <TextInput
                  type="email"
                  value={form.email}
                  onChange={(event) => set("email", event.target.value)}
                  placeholder="info@school6.uz"
                />
              </Field>
            </div>
          </section>

          <section className="rounded-3xl border border-[#e6ecf8] bg-white p-5 shadow-[0_24px_60px_-46px_rgba(7,17,51,0.35)] sm:p-6">
            <div className="mb-4 flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-royal/[0.08] text-royal">
                <Globe2 className="h-4 w-4" />
              </span>
              <div>
                <h2 className="font-display text-[1.02rem] font-bold tracking-[-0.03em] text-ink">
                  Ijtimoiy tarmoqlar
                </h2>
                <p className="text-[0.68rem] text-slate-ink/55">
                  Havolalar sayt footerida ochiladi
                </p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {socialFields.map((field) => (
                <Field key={field.key} label={field.label}>
                  <TextInput
                    value={form[field.key]}
                    onChange={(event) => set(field.key, event.target.value)}
                    placeholder={field.placeholder}
                  />
                </Field>
              ))}
            </div>
          </section>
        </div>

        {/* Live preview */}
        <aside className="xl:col-span-5">
          <div className="sticky top-4 overflow-hidden rounded-3xl bg-[#071133] p-6 text-white shadow-[0_30px_70px_-36px_rgba(7,17,51,0.7)]">
            <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-royal/40 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-10 h-44 w-44 rounded-full bg-cyan/15 blur-3xl" />
            <div className="relative">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[0.55rem] uppercase tracking-[0.22em] text-cyan/70">
                  Saytdagi ko‘rinish
                </span>
                <span className="rounded-full border border-white/15 px-2.5 py-1 text-[0.5rem] uppercase tracking-[0.14em] text-white/45">
                  Demo
                </span>
              </div>
              <h2 className="mt-5 font-display text-[1.7rem] font-bold leading-tight tracking-[-0.04em]">
                {form.schoolName || "Maktab nomi"}
              </h2>
              <p className="mt-2.5 text-[0.82rem] leading-relaxed text-white/55">
                {form.tagline || "Qisqa taqdimot shu yerda ko‘rinadi."}
              </p>

              <ul className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-5 text-[0.78rem] text-white/70">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                  <span>{form.address || "Manzil ko‘rsatilmagan"}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-cyan" />
                  <span>{form.phone || "Telefon ko‘rsatilmagan"}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-cyan" />
                  <span className="break-all">{form.email || "Email ko‘rsatilmagan"}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock3 className="h-4 w-4 shrink-0 text-cyan" />
                  <span>{form.hours || "Ish vaqti ko‘rsatilmagan"}</span>
                </li>
              </ul>

              <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 text-[0.68rem] leading-relaxed text-white/40">
                Bu oldindan ko‘rish. Saqlaganingizdan so‘ng aloqa bo‘limi va footer avtomatik
                yangilanadi.
              </div>
            </div>
          </div>
        </aside>
      </div>
    </form>
  );
}
