"use client";

import Link from "next/link";
import { FiFileText } from "react-icons/fi";
import RiskBadge from "@/components/RiskBadge";

export default function ScanResult({ result }) {
  if (!result?.scan) {
    return null;
  }

  return (
    <section className="surface rounded-md p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-slate-400">Latest result</p>
          <h2 className="mt-1 text-2xl font-semibold text-white">{result.scan.platform}</h2>
        </div>
        <div className="flex items-center gap-3">
          <RiskBadge level={result.scan.risk_level} />
          <span className="rounded-md border border-line bg-ink/70 px-3 py-2 text-sm text-slate-200">
            {result.scan.risk_score}/100
          </span>
        </div>
      </div>

      <div className="mt-5 grid gap-3">
        {result.findings?.map((finding) => (
          <div key={finding.id || `${finding.category}-${finding.description}`} className="rounded-md border border-line bg-ink/60 p-4">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-medium text-white">{finding.category}</p>
              <RiskBadge level={finding.severity} />
            </div>
            <p className="mt-2 text-sm leading-6 text-slate-400">{finding.description}</p>
          </div>
        ))}
      </div>

      {result.report?.id ? (
        <Link href={`/reports/${result.report.id}`} className="btn-primary mt-5">
          <FiFileText />
          Open Full Report
        </Link>
      ) : null}
    </section>
  );
}
