"use client";

import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import AppShell from "@/components/AppShell";
import ScanResult from "@/components/ScanResult";
import api from "@/lib/api";
import { useToast } from "@/context/ToastContext";

export default function ProfileScanPage() {
  const { showToast } = useToast();
  const [profileUrl, setProfileUrl] = useState("");
  const [publicText, setPublicText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const response = await api.post("/scan/profile", { profileUrl, publicText });
      setResult(response.data);
      showToast("Profile scan completed.", "success");
    } catch (error) {
      showToast(error.response?.data?.message || "Profile scan failed", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AppShell title="Profile Scan" subtitle="Analyze Instagram, Facebook, LinkedIn, and X/Twitter profile links for public privacy exposure.">
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <form onSubmit={handleSubmit} className="surface rounded-md p-5">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-300">Social media profile URL</span>
            <input
              className="field"
              type="url"
              placeholder="https://www.linkedin.com/in/example"
              value={profileUrl}
              onChange={(event) => setProfileUrl(event.target.value)}
              required
            />
          </label>

          <label className="mt-5 block">
            <span className="mb-2 block text-sm font-medium text-slate-300">Visible public profile text</span>
            <textarea
              className="field min-h-40 resize-y"
              placeholder="Paste bio text, headline, public contact fields, or profile snippets..."
              value={publicText}
              onChange={(event) => setPublicText(event.target.value)}
            />
          </label>

          <button type="submit" disabled={loading} className="btn-primary mt-6 w-full">
            <FiSearch />
            {loading ? "Analyzing profile..." : "Analyze Profile"}
          </button>
        </form>

        <ScanResult result={result} />
      </div>
    </AppShell>
  );
}
