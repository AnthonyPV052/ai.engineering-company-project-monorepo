"use client";

import { useRouter } from "next/navigation";
import { clearToken } from "@/lib/auth";
import { telemetry } from "@/services/telemetry";
import { useI18n } from "@/lib/i18n";

export default function LogoutButton() {
  const router = useRouter();
  const { t } = useI18n();

  function logout() {
    telemetry.track("auth_logout", {
      time_since_last_activity: 0,
    });
    clearToken();
    router.replace("/auth/login");
  }

  return (
    <button
      type="button"
      onClick={logout}
      className="rounded-lg border border-slate-600 px-3 py-2 text-sm font-semibold text-slate-100 transition hover:border-orange-300 hover:text-orange-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-300"
    >
      {t("auth.logout")}
    </button>
  );
}
