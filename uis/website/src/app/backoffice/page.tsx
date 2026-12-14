"use client";

import dynamic from "next/dynamic";
import { useI18n } from "@/lib/i18n";

function DashboardLoading() {
  const { t } = useI18n();
  return (
    <div className="flex items-center justify-center py-20 text-sm text-slate-400">
      {t("bo.home.loading")}
    </div>
  );
}

const DashboardMetrics = dynamic(
  () => import("@/components/DashboardMetrics"),
  {
    loading: DashboardLoading,
  },
);

export default function BackofficeHomePage() {
  const { t } = useI18n();
  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden rounded-3xl border border-cyan-300/20 bg-gradient-to-br from-slate-900 via-cyan-950 to-orange-900 p-6 sm:p-8">
        <div className="absolute -right-16 -top-8 h-48 w-48 rounded-full bg-cyan-400/20 blur-3xl" aria-hidden="true" />
        <div className="absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-orange-400/20 blur-3xl" aria-hidden="true" />

        <div className="relative z-10 max-w-3xl space-y-4">
          <p className="inline-flex rounded-full border border-cyan-200/40 bg-cyan-200/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-100">
            {t("bo.home.badge")}
          </p>
          <h1 className="text-2xl font-black leading-tight text-white sm:text-3xl lg:text-4xl">
            {t("bo.home.title")}
          </h1>
          <p className="max-w-2xl text-sm text-slate-200 sm:text-base">
            {t("bo.home.description")}
          </p>
        </div>
      </section>

      <DashboardMetrics />
    </div>
  );
}
