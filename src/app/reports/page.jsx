"use client";

import { useEffect, useState } from "react";
import { FiFilter, FiSearch } from "react-icons/fi";
import AppShell from "@/components/AppShell";
import ScanTable from "@/components/ScanTable";
import api from "@/lib/api";
import { useToast } from "@/context/ToastContext";

export default function ReportsPage() {
  const { showToast } = useToast();
  const [scans, setScans] = useState([]);
  const [search, setSearch] = useState("");
  const [riskLevel, setRiskLevel] = useState("");
  const [loading, setLoading] = useState(true);

  async function loadScans(params = {}) {
    setLoading(true);
    try {
      const response = await api.get("/scans", { params });
      setScans(response.data.scans);
    } catch (error) {
      showToast(error.response?.data?.message || "Unable to load scan history", "error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadScans();
  }, []);

  function handleSearch(event) {
    event.preventDefault();
    loadScans({ search, riskLevel });
  }

  async function handleDelete(id) {
    try {
      await api.delete(`/scans/${id}`);
      setScans((current) => current.filter((scan) => scan.id !== id));
      showToast("Scan deleted.", "success");
    } catch (error) {
      showToast(error.response?.data?.message || "Unable to delete scan", "error");
    }
  }

  return (
    <AppShell title="Reports" subtitle="Search, filter, open, and manage previous privacy scans.">
      <form onSubmit={handleSearch} className="surface mb-6 grid gap-3 rounded-md p-4 lg:grid-cols-[1fr_13rem_auto]">
        <label className="relative">
          <FiSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            className="field pl-11"
            placeholder="Search by platform, URL, file, or scan type"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
        <label className="relative">
          <FiFilter className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
          <select className="field pl-11" value={riskLevel} onChange={(event) => setRiskLevel(event.target.value)}>
            <option value="">All risks</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Critical">Critical</option>
          </select>
        </label>
        <button type="submit" className="btn-primary">
          Apply
        </button>
      </form>

      {loading ? <div className="surface rounded-md p-8 text-sm text-slate-400">Loading reports...</div> : <ScanTable scans={scans} onDelete={handleDelete} />}
    </AppShell>
  );
}
