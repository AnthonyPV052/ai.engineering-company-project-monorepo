"use client";

import Link from "next/link";
import LogoutButton from "@/components/auth/LogoutButton";
import ProfileNavigation from "@/components/auth/ProfileNavigation";
import { useI18n } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";

export default function BackofficeHeader() {
  const { t, locale, setLocale } = useI18n();

  const toggleLocale = () => {
    const next: Locale = locale === "en" ? "es" : "en";
    setLocale(next);
  };

  return (
    <header className="border-b border-slate-800 bg-slate-950/90">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-orange-200">{t("bo.layout.title")}</p>
        <div className="flex items-center gap-3">
          <Link
            href="/backoffice"
            aria-label={t("bo.layout.backToHome")}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-600 text-slate-100 transition hover:border-orange-300 hover:text-orange-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-300"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
              <path d="m4 11 8-7 8 7v8a1 1 0 0 1-1 1h-4v-5H9v5H5a1 1 0 0 1-1-1z" strokeLinejoin="round" />
            </svg>
          </Link>
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={t("bo.layout.switchLanguage")}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-600 text-slate-100 transition hover:border-cyan-300 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-5 w-5"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M3.6 9h16.8M3.6 15h16.8" />
              <path d="M12 3a15.5 15.5 0 0 1 0 18 15.5 15.5 0 0 1 0-18Z" />
            </svg>
          </button>
          <ProfileNavigation />
          <LogoutButton />
        </div>
      </div>
    </header>
  );
}
