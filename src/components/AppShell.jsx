"use client";

import Sidebar from "@/components/Sidebar";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function AppShell({ title, subtitle, children }) {
  return (
    <ProtectedRoute>
      <div className="min-h-screen lg:flex">
        <Sidebar />
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <header className="mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-neon">Privacy operations</p>
              <h1 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">{title}</h1>
              {subtitle ? <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-400">{subtitle}</p> : null}
            </header>
            {children}
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}
