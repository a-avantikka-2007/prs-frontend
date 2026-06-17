"use client";

import { useEffect, useMemo, useState } from "react";
import { FiAlertTriangle, FiBarChart2, FiDatabase, FiShield } from "react-icons/fi";
import AppShell from "@/components/AppShell";
import ScanTable from "@/components/ScanTable";
import StatCard from "@/components/StatCard";
import api from "@/lib/api";
import { useToast } from "@/context/ToastContext";

export default function DashboardPage() {
  const { showToast } = useToast();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/scans")
      .then((response) => setData(response.data))
      .catch((error) => showToast(error.response?.data?.message || "Unable to load dashboard", "error"))
      .finally(() => setLoading(false));
  }, [showToast]);

  const summary = data?.dashboard?.summary || {};
  const recent = data?.dashboard?.recent || [];
  const insight = useMemo(() => {
    const highRisk = Number(summary.high_count || 0) + Number(summary.critical_count || 0);
    if (highRisk > 0) return "Prioritize high and critical scans before posting new profile or image content.";
    if (Number(summary.total_scans || 0) === 0) return "Run your first scan to create a privacy baseline.";
    return "Current scan history trends low, but metadata and public profile checks should stay routine.";
  }, [summary]);

  return (
    <AppShell title="Dashboard" subtitle="A live overview of scan volume, risk distribution, and recent privacy findings.">
      {loading ? (
        <div className="surface rounded-md p-8 text-sm text-slate-400">Loading dashboard...</div>
      ) : (
        <div className="grid gap-6">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard icon={FiDatabase} label="Total Scans" value={summary.total_scans || 0} />
            <StatCard icon={FiBarChart2} label="Average Score" value={summary.average_risk_score || 0} tone="text-signal" />
            <StatCard icon={FiAlertTriangle} label="High/Critical" value={Number(summary.high_count || 0) + Number(summary.critical_count || 0)} tone="text-danger" />
            <StatCard icon={FiShield} label="Low Risk" value={summary.low_count || 0} tone="text-emerald-300" />
          </div>

          <section className="surface rounded-md p-5">
            <h2 className="text-lg font-semibold text-white">Privacy Insight</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">{insight}</p>
          </section>

          <section>
            <div className="mb-4 flex items-center justify-between gap-4">
              <h2 className="text-lg font-semibold text-white">Recent Scans</h2>
            </div>
            <ScanTable scans={recent} />
          </section>
        </div>
      )}
    </AppShell>
  );
}
