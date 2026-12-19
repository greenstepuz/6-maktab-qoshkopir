"use client";

import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useSiteContent } from "@/lib/content-store";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { SocialIcon } from "@/components/ui/social-icon";

const inputClass =
  "w-full rounded-lg border border-[#dbe3f0] bg-white px-3.5 py-2.5 text-[0.88rem] text-ink placeholder:text-slate-ink/50 transition-colors focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/15";

export function Contact() {
  const { t } = useI18n();
  const { settings } = useSiteContent();
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");
  const [form, setForm] = useState({ name: "", contact: "", message: "" });
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.contact.trim() || !form.message.trim()) {
      setError(t.contact.required);
      return;
    }
    if (!consent) {
      setError(t.contact.consent);
      return;
    }
    const subject = encodeURIComponent(`Sayt orqali murojaat — ${form.name.trim()}`);
    const body = encodeURIComponent(
      `Ism: ${form.name.trim()}\nAloqa: ${form.contact.trim()}\n\n${form.message.trim()}`,
    );
    window.location.href = `mailto:${settings.email}?subject=${subject}&body=${body}`;
    setError(null);
    setStatus("sending");
    window.setTimeout(() => setStatus("success"), 900);
  };

  const resetForm = () => {
    setStatus("idle");
    setForm({ name: "", contact: "", message: "" });
    setConsent(false);
    setError(null);
  };

  const phoneHref = `tel:${settings.phone.replace(/[^\d+]/g, "")}`;
  const info = [
    { icon: MapPin, label: t.contact.addressLabel, value: settings.address },
    { icon: Phone, label: t.contact.phoneLabel, value: settings.phone, href: phoneHref },
    { icon: Mail, label: t.contact.emailLabel, value: settings.email, href: `mailto:${settings.email}` },
    { icon: Clock3, label: t.contact.hoursLabel, value: settings.hours },
  ];
  const socialLinks = [
    ["Telegram", settings.telegram, "send"],
    ["Instagram", settings.instagram, "instagram"],
    ["YouTube", settings.youtube, "youtube"],
    ["Facebook", settings.facebook, "facebook"],
  ] as const;

  return (
    <section className="bg-paper pb-16 sm:pb-20">
      <PageHeader
        label={t.contact.label}
        title={t.contact.title}
        accent={t.contact.accent}
        lead={t.contact.lead}
      />

      <div className="shell py-8 sm:py-10">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5"><Reveal>
            <div className="rounded-xl border border-[#e2e8f3] bg-white px-5">
              {info.map((item) => {
                const Icon = item.icon;
                const body = (
                  <>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-royal/[0.07] text-royal">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.64rem] font-semibold uppercase tracking-[0.12em] text-slate-ink">
                        {item.label}
                      </span>
                      <span className="mt-1 block text-[0.88rem] leading-snug text-ink">
                        {item.value}
                      </span>
                    </span>
                  </>
                );
                const rowClass =
                  "flex items-start gap-3.5 border-b border-[#e2e8f3] py-4 last:border-b-0";
                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    className={`${rowClass} transition-colors hover:text-royal`}
                  >
                    {body}
                  </a>
                ) : (
                  <div key={item.label} className={rowClass}>
                    {body}
                  </div>
                );
              })}
            </div>

            <div className="mt-4 rounded-xl border border-[#e2e8f3] bg-white p-5">
              <div className="text-[0.64rem] font-semibold uppercase tracking-[0.12em] text-slate-ink">
                {t.footer.followTitle}
              </div>
              <div className="mt-3 flex items-center gap-2">
                {socialLinks.map(([name, href, icon]) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={name}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#dbe3f0] text-slate-ink transition-colors hover:border-royal/40 hover:bg-paper hover:text-royal"
                  >
                    <SocialIcon name={icon} className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-[#e2e8f3] bg-white p-5">
              <div className="flex items-center gap-2 text-[0.64rem] font-semibold uppercase tracking-[0.12em] text-royal">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {t.contact.mapLabel}
              </div>
              <p className="mt-2 text-[0.84rem] font-medium text-ink">
                {settings.schoolName}
              </p>
              <p className="mt-1 text-[0.78rem] leading-relaxed text-slate-ink">
                {settings.address}
              </p>
              <iframe
                title={t.contact.mapLabel}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(settings.address)}&z=16&output=embed`}
                className="mt-3 h-52 w-full rounded-lg border border-[#dbe3f0] bg-[#e8eef8]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(settings.address)}`}
                target="_blank"
                rel="noreferrer"
                className="mt-2.5 inline-flex items-center gap-1.5 text-[0.76rem] font-semibold text-royal hover:underline"
              >
                {t.contact.mapNote}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div></Reveal>
          </div>

          <div className="lg:col-span-7"><Reveal delay={0.08}>
            <div className="rounded-xl border border-[#e2e8f3] bg-white p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-[1.35rem] font-bold tracking-[-0.03em] text-ink">
                    {t.contact.formTitle}
                  </h2>
                  <p className="mt-1.5 text-[0.8rem] text-slate-ink">
                    {t.contact.formNote}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                {status === "success" ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex min-h-[340px] flex-col items-center justify-center rounded-lg border border-[#d6f0e2] bg-[#f2fbf6] p-8 text-center"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1c8a5a] text-white">
                      <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-[1.25rem] font-semibold text-ink">
                      {t.contact.success}
                    </h3>
                    <p className="mt-2 max-w-sm text-[0.84rem] leading-relaxed text-slate-ink">
                      {t.contact.successNote}
                    </p>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-5 rounded-lg border border-[#dbe3f0] bg-white px-4 py-2 text-[0.78rem] font-semibold text-ink transition-colors hover:border-royal/40 hover:text-royal"
                    >
                      {t.contact.formTitle}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1.5 block text-[0.76rem] font-semibold text-ink"
                        >
                          {t.contact.name}
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder={t.contact.namePlaceholder}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-contact"
                          className="mb-1.5 block text-[0.76rem] font-semibold text-ink"
                        >
                          {t.contact.emailField}
                        </label>
                        <input
                          id="contact-contact"
                          name="contact"
                          type="text"
                          autoComplete="email"
                          value={form.contact}
                          onChange={(e) => setForm({ ...form, contact: e.target.value })}
                          placeholder={t.contact.emailPlaceholder}
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block text-[0.76rem] font-semibold text-ink"
                      >
                        {t.contact.message}
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder={t.contact.messagePlaceholder}
                        className={`${inputClass} resize-y`}
                      />
                    </div>

                    <label className="flex cursor-pointer items-start gap-2.5 text-[0.78rem] leading-relaxed text-slate-ink">
                      <input
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => setConsent(e.target.checked)}
                        className="mt-0.5 h-4 w-4 shrink-0 rounded border-[#cfd9ea] accent-[#1f4bff]"
                      />
                      <span>{t.contact.consent}</span>
                    </label>

                    {error && (
                      <p role="alert" className="text-[0.8rem] font-medium text-red-600">
                        {error}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="submit"
                        disabled={status === "sending"}
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-royal px-6 text-[0.82rem] font-semibold text-white transition-colors hover:bg-[#173ed6] disabled:cursor-wait disabled:opacity-70"
                      >
                        {status === "sending" ? t.contact.sending : t.contact.submit}
                        {status !== "sending" && (
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div></Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
