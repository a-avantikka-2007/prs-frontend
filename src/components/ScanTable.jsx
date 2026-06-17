"use client";

import Link from "next/link";
import { FiExternalLink, FiTrash2 } from "react-icons/fi";
import RiskBadge from "@/components/RiskBadge";

function formatDate(date) {
  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(date));
}

export default function ScanTable({ scans, onDelete }) {
  if (!scans?.length) {
    return (
      <div className="surface rounded-md p-8 text-center">
        <p className="text-sm text-slate-400">No scans found.</p>
      </div>
    );
  }

  return (
    <div className="surface overflow-hidden rounded-md">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-line text-left text-sm">
          <thead className="bg-ink/70 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3">Scan</th>
              <th className="px-4 py-3">Risk</th>
              <th className="px-4 py-3">Score</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {scans.map((scan) => (
              <tr key={scan.id} className="transition hover:bg-white/[0.03]">
                <td className="px-4 py-4">
                  <p className="font-medium text-white">{scan.platform}</p>
                  <p className="mt-1 max-w-sm truncate text-xs text-slate-500">
                    {scan.profile_url || scan.file_name || scan.scan_type}
                  </p>
                </td>
                <td className="px-4 py-4">
                  <RiskBadge level={scan.risk_level} />
                </td>
                <td className="px-4 py-4 text-slate-300">{scan.risk_score}/100</td>
                <td className="px-4 py-4 text-slate-400">{formatDate(scan.created_at)}</td>
                <td className="px-4 py-4">
                  <div className="flex justify-end gap-2">
                    {scan.report_id ? (
                      <Link
                        href={`/reports/${scan.report_id}`}
                        className="rounded-md border border-line p-2 text-slate-300 transition hover:border-neon hover:text-neon"
                        aria-label="Open report"
                      >
                        <FiExternalLink />
                      </Link>
                    ) : null}
                    {onDelete ? (
                      <button
                        type="button"
                        onClick={() => onDelete(scan.id)}
                        className="rounded-md border border-line p-2 text-slate-300 transition hover:border-danger hover:text-danger"
                        aria-label="Delete scan"
                      >
                        <FiTrash2 />
                      </button>
                    ) : null}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
