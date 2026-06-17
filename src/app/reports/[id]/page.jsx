"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { FiArrowLeft, FiCalendar, FiDownload, FiShield } from "react-icons/fi";
import AppShell from "@/components/AppShell";
import RiskBadge from "@/components/RiskBadge";
import api from "@/lib/api";
import { useToast } from "@/context/ToastContext";

function formatDate(date) {
  return new Intl.DateTimeFormat("en", {
    dateStyle: "full",
    timeStyle: "short"
  }).format(new Date(date));
}

export default function ReportDetailPage() {
  const params = useParams();
  const { showToast } = useToast();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get(`/reports/${params.id}`)
      .then((response) => setReport(response.data))
      .catch((error) => showToast(error.response?.data?.message || "Unable to load report", "error"))
      .finally(() => setLoading(false));
  }, [params.id, showToast]);

  function downloadReport() {
    if (!report) return;
    const blob = new Blob([JSON.stringify(report.report_content, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `privacy-report-${report.id}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }

  const content = report?.report_content;

  return (
    <AppShell title="Risk Report" subtitle="Detailed findings, risk scoring, and recommended actions for a completed scan.">
      <Link href="/reports" className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-neon hover:text-emerald-300">
        <FiArrowLeft />
        Back to reports
      </Link>

      {loading ? (
        <div className="surface rounded-md p-8 text-sm text-slate-400">Loading report...</div>
      ) : content ? (
        <div className="grid gap-6">
          <section className="surface rounded-md p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm text-slate-400">{content.summary.scanType} scan</p>
                <h2 className="mt-1 text-3xl font-semibold text-white">{content.summary.platform}</h2>
                <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                  <FiCalendar />
                  {formatDate(content.summary.scanDate)}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <RiskBadge level={content.summary.riskLevel} />
                <span className="rounded-md border border-line bg-ink/70 px-3 py-2 text-sm text-slate-200">
                  {content.summary.riskScore}/100
                </span>
                <button type="button" onClick={downloadReport} className="btn-secondary py-2">
                  <FiDownload />
                  JSON
                </button>
              </div>
            </div>
          </section>

          <section className="grid gap-4 md:grid-cols-3">
            <div className="surface rounded-md p-5">
              <p className="text-sm text-slate-400">Findings</p>
              <p className="mt-2 text-3xl font-semibold text-white">{content.summary.findingCount}</p>
            </div>
            <div className="surface rounded-md p-5">
              <p className="text-sm text-slate-400">Urgent Findings</p>
              <p className="mt-2 text-3xl font-semibold text-danger">{content.summary.urgentFindingCount}</p>
            </div>
            <div className="surface rounded-md p-5">
              <p className="text-sm text-slate-400">Report ID</p>
              <p className="mt-2 text-3xl font-semibold text-white">#{report.id}</p>
            </div>
          </section>

          <section className="surface rounded-md p-5">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
              <FiShield className="text-neon" />
              Findings
            </h2>
            <div className="mt-4 grid gap-3">
              {content.findings.map((finding) => (
                <div key={finding.id} className="rounded-md border border-line bg-ink/60 p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-medium text-white">{finding.category}</p>
                    <RiskBadge level={finding.severity} />
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{finding.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="surface rounded-md p-5">
            <h2 className="text-lg font-semibold text-white">Recommendations</h2>
            <div className="mt-4 grid gap-3">
              {content.recommendations.map((recommendation) => (
                <div key={recommendation} className="rounded-md border border-line bg-ink/60 p-4 text-sm leading-6 text-slate-300">
                  {recommendation}
                </div>
              ))}
            </div>
          </section>
        </div>
      ) : (
        <div className="surface rounded-md p-8 text-sm text-slate-400">Report not found.</div>
      )}
    </AppShell>
  );
}
