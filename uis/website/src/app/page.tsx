"use client";

import Link from "next/link";
import Navbar from "../components/Navbar";
import { useI18n } from "@/lib/i18n";

export default function Home() {
  const { t } = useI18n();

  return (
    <div className="min-h-screen w-full bg-stone-950 font-sans text-stone-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:text-stone-900"
      >
        {t("skipToContent")}
      </a>

      <Navbar mode="home" />

      <main id="main-content">
        <section
          id="nosotros"
          className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-stone-900 via-amber-950 to-ember-900"
        >
          <div className="absolute -right-24 -top-10 h-72 w-72 rounded-full bg-amber-400/25 blur-3xl" aria-hidden="true" />
          <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-orange-500/25 blur-3xl" aria-hidden="true" />
          <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-2 lg:px-8 lg:py-32">
            <div className="space-y-8">
              <p className="inline-flex rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-widest text-amber-200">
                {t("hero.badge")}
              </p>
              <h1 className="text-4xl font-extrabold leading-snug sm:text-5xl lg:text-6xl">
                {t("hero.title")}
                <br />
                <span className="text-amber-300">{t("hero.titleHighlight")}</span>
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-stone-200 sm:text-lg">
                {t("hero.description")}
              </p>
              <ul className="grid gap-3 text-sm text-stone-200 sm:grid-cols-2" aria-label={t("hero.badge")}>
                <li className="rounded-xl border border-white/20 bg-white/10 px-3 py-2">{t("hero.value1")}</li>
                <li className="rounded-xl border border-white/20 bg-white/10 px-3 py-2">{t("hero.value2")}</li>
                <li className="rounded-xl border border-white/20 bg-white/10 px-3 py-2">{t("hero.value3")}</li>
                <li className="rounded-xl border border-white/20 bg-white/10 px-3 py-2">{t("hero.value4")}</li>
              </ul>
              <div className="flex flex-wrap gap-4">
                <a
                  href="/apply/"
                  className="rounded-full bg-amber-300 px-6 py-3 text-sm font-bold uppercase tracking-wide text-stone-900 transition hover:bg-amber-200"
                >
                  {t("hero.ctaApply")}
                </a>
                <a
                  href="#beneficios"
                  className="rounded-full border border-white/35 px-6 py-3 text-sm font-semibold transition hover:bg-white/10"
                >
                  {t("hero.ctaBenefits")}
                </a>
              </div>
            </div>

            <article className="rounded-3xl border border-white/20 bg-black/20 p-6 shadow-2xl backdrop-blur">
              <h2 className="text-lg font-semibold text-amber-200">{t("stats.title")}</h2>
              <dl className="mt-6 grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white/10 p-4">
                  <dt className="text-xs uppercase tracking-widest text-stone-300">{t("stats.restaurants")}</dt>
                  <dd className="mt-2 text-3xl font-extrabold">14</dd>
                </div>
                <div className="rounded-2xl bg-white/10 p-4">
                  <dt className="text-xs uppercase tracking-widest text-stone-300">{t("stats.countries")}</dt>
                  <dd className="mt-2 text-3xl font-extrabold">2</dd>
                </div>
                <div className="rounded-2xl bg-white/10 p-4">
                  <dt className="text-xs uppercase tracking-widest text-stone-300">{t("stats.team")}</dt>
                  <dd className="mt-2 text-3xl font-extrabold">115+</dd>
                </div>
                <div className="rounded-2xl bg-white/10 p-4">
                  <dt className="text-xs uppercase tracking-widest text-stone-300">{t("stats.revenue")}</dt>
                  <dd className="mt-2 text-3xl font-extrabold">$6M</dd>
                </div>
              </dl>
            </article>
          </div>
        </section>

        <section id="beneficios" className="bg-stone-100 py-20 text-stone-900">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ember-700">{t("benefits.sectionLabel")}</p>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">{t("benefits.title")}</h2>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <article className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
                <h3 className="text-xl font-bold">{t("benefits.card1Title")}</h3>
                <p className="mt-3 text-stone-600">{t("benefits.card1Desc")}</p>
              </article>
              <article className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
                <h3 className="text-xl font-bold">{t("benefits.card2Title")}</h3>
                <p className="mt-3 text-stone-600">{t("benefits.card2Desc")}</p>
              </article>
              <article className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm">
                <h3 className="text-xl font-bold">{t("benefits.card3Title")}</h3>
                <p className="mt-3 text-stone-600">{t("benefits.card3Desc")}</p>
              </article>
            </div>
          </div>
        </section>

        <section id="contacto" className="bg-stone-900 py-20">
          <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
            <article className="rounded-3xl border border-amber-300/30 bg-gradient-to-r from-ember-900/70 to-amber-700/40 p-8 text-center sm:p-10">
              <h2 className="text-3xl font-extrabold sm:text-4xl">{t("contact.title")}</h2>
              <p className="mx-auto mt-4 max-w-2xl text-stone-200">{t("contact.description")}</p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/Form"
                  className="rounded-full bg-amber-300 px-7 py-3 text-sm font-bold uppercase tracking-wide text-stone-900 transition hover:bg-amber-200"
                >
                  {t("contact.cta")}
                </Link>
                <a
                  href="mailto:hola@brasaland.com"
                  className="rounded-full border border-white/35 px-7 py-3 text-sm font-semibold transition hover:bg-white/10"
                >
                  {t("contact.email")}
                </a>
              </div>
            </article>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-stone-950">
        <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-8 text-sm text-stone-400 sm:px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
          <div className="space-y-1">
            <p>&copy; 2026 Brasaland. {t("footer.rights")}</p>
            <p>Medell&iacute;n, Colombia &middot; Miami, Florida</p>
          </div>
          <div className="space-y-1">
            <p className="font-semibold text-stone-200">{t("footer.contact")}</p>
            <p>
              Email:{" "}
              <a href="mailto:hola@brasaland.com" className="transition hover:text-amber-300">
                hola@brasaland.com
              </a>
            </p>
            <p>
              Tel:{" "}
              <a href="tel:+573001112233" className="transition hover:text-amber-300">
                +57 300 111 2233
              </a>
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-semibold text-stone-200">{t("footer.hours")}</p>
            <p>{t("footer.hoursWeekdays")}</p>
            <p>{t("footer.hoursSaturdays")}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
