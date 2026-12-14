import type { ReactNode } from "react";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import TelemetryProvider from "@/components/TelemetryProvider";
import BackofficeSidebar from "@/components/backoffice/BackofficeSidebar";
import BackofficeHeader from "@/components/backoffice/BackofficeHeader";

export default function BackofficeLayout({ children }: { children: ReactNode }) {
  return (
    <ProtectedRoute>
      <TelemetryProvider>
        <div className="min-h-screen bg-slate-950 text-slate-100 antialiased">
          <BackofficeHeader />
          <div className="mx-auto flex w-full max-w-7xl items-start">
            <BackofficeSidebar />
            <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">{children}</main>
          </div>
        </div>
      </TelemetryProvider>
    </ProtectedRoute>
  );
}
