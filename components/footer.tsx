"use client";

import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useSiteContent } from "@/lib/content-store";
import { navItems } from "@/lib/data";
import { Logo } from "@/components/ui/logo";
import { SocialIcon } from "@/components/ui/social-icon";

export function Footer() {
  const { t, locale } = useI18n();
  const { settings } = useSiteContent();
  const tagline = locale === "uz" ? settings.tagline : t.footer.tagline;

  const socialLinks = [
    { name: "Telegram", href: settings.telegram, icon: "send" },
    { name: "Instagram", href: settings.instagram, icon: "instagram" },
    { name: "YouTube", href: settings.youtube, icon: "youtube" },
    { name: "Facebook", href: settings.facebook, icon: "facebook" },
  ] as const;

  return (
    <footer className="relative border-t border-[#e2e8f3] bg-white">
      <div className="shell py-12 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-5 max-w-sm text-[0.86rem] leading-relaxed text-slate-ink">
              {tagline}
            </p>
            <div className="mt-5 flex items-center gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#dbe3f0] text-slate-ink transition-colors hover:border-royal/40 hover:bg-paper hover:text-royal"
                >
                  <SocialIcon name={social.icon} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <div className="mb-4 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-ink">
                {t.footer.navTitle}
              </div>
              <ul className="flex flex-col gap-2.5">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      className="text-[0.82rem] text-slate-ink transition-colors hover:text-royal"
                    >
                      {t.nav[item.key as keyof typeof t.nav] as string}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="mb-4 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-ink">
                {t.footer.contactTitle}
              </div>
              <ul className="flex flex-col gap-3.5 text-[0.8rem] text-slate-ink">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-royal/70" />
                  <span className="leading-relaxed">{settings.address}</span>
                </li>
                <li>
                  <a
                    href={`tel:${settings.phone.replace(/[^\d+]/g, "")}`}
                    className="flex items-center gap-2.5 transition-colors hover:text-royal"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-royal/70" />
                    {settings.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${settings.email}`}
                    className="flex items-center gap-2.5 transition-colors hover:text-royal"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-royal/70" />
                    {settings.email}
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <div className="mb-4 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-ink">
                {t.contact.hoursLabel}
              </div>
              <p className="text-[0.8rem] leading-relaxed text-slate-ink">{settings.hours}</p>
              <p className="mt-4 rounded-lg border border-[#e2e8f3] bg-paper px-3 py-2 text-[0.68rem] leading-relaxed text-slate-ink">
                {t.footer.demoNote}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-[#e2e8f3] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1 text-[0.7rem] text-slate-ink/75">
            <span>{t.footer.rights}</span>
            <span>{t.footer.credits}</span>
          </div>
          <Link
            href="/admin"
            className="inline-flex w-fit items-center gap-2 rounded-lg border border-[#dbe3f0] px-3.5 py-2 text-[0.68rem] font-semibold text-slate-ink transition-colors hover:border-royal/40 hover:text-royal"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            Admin panel
          </Link>
        </div>
      </div>
    </footer>
  );
}
