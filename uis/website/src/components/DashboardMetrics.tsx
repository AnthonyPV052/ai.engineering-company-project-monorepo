"use client";

import { useMemo } from "react";
import type { WasteRecord } from "@repo/types/model";
import { sampleLocations, sampleMenuItems, sampleSales } from "@repo/data/sample";
import { filterActiveLocations, sortMenuItemsByPrice } from "@repo/utils/collections";
import { findLocationById, findMenuItemByName } from "@repo/utils/search";
import {
  calculateAverageTicket,
  calculateDailyRevenue,
  calculateCountryComparison,
  findTopSellingItems,
  rankLocationsByPerformance,
} from "@repo/utils/transformations";
import { validateLocation, validateMenuItem, validateSaleTransaction } from "@repo/utils/validation";
import { useI18n } from "@/lib/i18n";

export default function DashboardMetrics() {
  const { t } = useI18n();
  const referenceDate = useMemo(() => new Date("2024-03-15T00:00:00"), []);
  const wasteRecords: WasteRecord[] = [];

  const activeLocations = useMemo(
    () => filterActiveLocations(sampleLocations),
    [],
  );

  const sortedMenuByUsd = useMemo(
    () => sortMenuItemsByPrice(sampleMenuItems, "USD", "desc"),
    [],
  );

  const dailyRevenueUSD = useMemo(
    () => calculateDailyRevenue(sampleSales, referenceDate, "USD"),
    [referenceDate],
  );

  const averageTicketUSD = useMemo(
    () => calculateAverageTicket(sampleSales, "USD"),
    [],
  );

  const topSelling = useMemo(
    () => findTopSellingItems(sampleSales, sampleMenuItems, 3),
    [],
  );

  const countryComparison = useMemo(
    () => calculateCountryComparison(sampleSales, sampleLocations, sampleMenuItems),
    [],
  );

  const locationRanking = useMemo(
    () => rankLocationsByPerformance(sampleLocations, sampleSales, wasteRecords, sampleMenuItems),
    [],
  );

  const sampleLocation = useMemo(
    () => findLocationById(sampleLocations, "LOC-MEDELLIN-01"),
    [],
  );

  const sampleItem = useMemo(
    () => findMenuItemByName(sampleMenuItems, "Picanha 250g"),
    [],
  );

  const isDataValid = useMemo(
    () =>
      sampleMenuItems.every((item) => validateMenuItem(item).valid) &&
      sampleSales.every((sale) => validateSaleTransaction(sale).valid) &&
      sampleLocations.every((location) => validateLocation(location).valid),
    [],
  );

  return (
    <section id="dashboard" className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <article className="rounded-2xl border border-slate-700 bg-slate-900 p-4">
          <p className="text-xs uppercase tracking-wider text-slate-400">{t("dashboard.dailyRevenue")}</p>
          <p className="mt-2 text-3xl font-extrabold text-cyan-300">${dailyRevenueUSD.toFixed(2)}</p>
        </article>
        <article className="rounded-2xl border border-slate-700 bg-slate-900 p-4">
          <p className="text-xs uppercase tracking-wider text-slate-400">{t("dashboard.avgTicket")}</p>
          <p className="mt-2 text-3xl font-extrabold text-cyan-300">${averageTicketUSD.toFixed(2)}</p>
        </article>
        <article className="rounded-2xl border border-slate-700 bg-slate-900 p-4">
          <p className="text-xs uppercase tracking-wider text-slate-400">{t("dashboard.activeLocations")}</p>
          <p className="mt-2 text-3xl font-extrabold text-cyan-300">{activeLocations.length}</p>
        </article>
        <article className="rounded-2xl border border-slate-700 bg-slate-900 p-4">
          <p className="text-xs uppercase tracking-wider text-slate-400">{t("dashboard.dataIntegrity")}</p>
          <p className="mt-2 text-3xl font-extrabold text-emerald-300">{isDataValid ? t("dashboard.ok") : t("dashboard.error")}</p>
        </article>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <article className="rounded-2xl border border-slate-700 bg-slate-900 p-5">
          <h2 className="text-xl font-bold text-white">{t("dashboard.topItems")}</h2>
          <ul className="mt-4 space-y-3">
            {topSelling.map((entry) => (
              <li key={entry.item.id} className="flex items-center justify-between rounded-xl bg-slate-800 px-3 py-2">
                <span className="text-slate-200">{entry.item.name}</span>
                <span className="font-semibold text-cyan-300">{entry.totalSold} {t("dashboard.units")}</span>
              </li>
            ))}
          </ul>
        </article>

        <article className="rounded-2xl border border-slate-700 bg-slate-900 p-5">
          <h2 className="text-xl font-bold text-white">{t("dashboard.locationRanking")}</h2>
          <ul className="mt-4 space-y-3">
            {locationRanking.map((entry) => (
              <li key={entry.location.id} className="flex items-center justify-between rounded-xl bg-slate-800 px-3 py-2">
                <span className="text-slate-200">{entry.location.name}</span>
                <span className="font-semibold text-orange-300">{entry.score}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <article className="rounded-2xl border border-slate-700 bg-slate-900 p-5">
          <h2 className="text-xl font-bold text-white">{t("dashboard.countryComparison")}</h2>
          <div className="mt-4 space-y-3 text-sm">
            <div className="rounded-xl bg-slate-800 p-3 text-slate-200">
              <p className="font-semibold text-cyan-300">Colombia</p>
              <p>{t("dashboard.countryLocations")} {countryComparison.Colombia.totalLocations}</p>
              <p>{t("dashboard.countrySales")} {countryComparison.Colombia.totalSales}</p>
              <p>{t("dashboard.countryRevenue")} ${countryComparison.Colombia.totalRevenue.USD.toFixed(2)}</p>
            </div>
            <div className="rounded-xl bg-slate-800 p-3 text-slate-200">
              <p className="font-semibold text-cyan-300">USA</p>
              <p>{t("dashboard.countryLocations")} {countryComparison.USA.totalLocations}</p>
              <p>{t("dashboard.countrySales")} {countryComparison.USA.totalSales}</p>
              <p>{t("dashboard.countryRevenue")} ${countryComparison.USA.totalRevenue.USD.toFixed(2)}</p>
            </div>
          </div>
        </article>

        <article className="rounded-2xl border border-slate-700 bg-slate-900 p-5">
          <h2 className="text-xl font-bold text-white">{t("dashboard.dataNavigation")}</h2>
          <div className="mt-4 space-y-3 text-sm text-slate-200">
            <p>
              {t("dashboard.locationFound")}{" "}
              <span className="font-semibold text-orange-300">{sampleLocation?.name ?? t("dashboard.notAvailable")}</span>
            </p>
            <p>
              {t("dashboard.itemFound")}{" "}
              <span className="font-semibold text-orange-300">{sampleItem?.name ?? t("dashboard.notAvailable")}</span>
            </p>
            <div className="rounded-xl bg-slate-800 p-3">
              <p className="mb-2 font-semibold">{t("dashboard.menuByPrice")}</p>
              <ul className="space-y-1">
                {sortedMenuByUsd.map((item) => (
                  <li key={item.id} className="flex justify-between">
                    <span>{item.name}</span>
                    <span className="text-cyan-300">${item.basePrice.USD.toFixed(2)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}