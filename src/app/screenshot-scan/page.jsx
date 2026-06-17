"use client";

import { useState } from "react";
import { FiUploadCloud } from "react-icons/fi";
import AppShell from "@/components/AppShell";
import ScanResult from "@/components/ScanResult";
import api from "@/lib/api";
import { useToast } from "@/context/ToastContext";

export default function ScreenshotScanPage() {
  const { showToast } = useToast();
  const [file, setFile] = useState(null);
  const [visibleText, setVisibleText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!file) {
      showToast("Choose a screenshot before scanning.", "error");
      return;
    }

    const formData = new FormData();
    formData.append("screenshot", file);
    formData.append("visibleText", visibleText);

    setLoading(true);
    setResult(null);

    try {
      const response = await api.post("/scan/screenshot", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      setResult(response.data);
      showToast("Screenshot scan completed.", "success");
    } catch (error) {
      showToast(error.response?.data?.message || "Screenshot scan failed", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AppShell title="Screenshot Scan" subtitle="Upload screenshots to detect visible contact details, personal information, and oversharing patterns.">
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <form onSubmit={handleSubmit} className="surface rounded-md p-5">
          <label className="flex min-h-44 cursor-pointer flex-col items-center justify-center rounded-md border border-dashed border-line bg-ink/60 p-6 text-center transition hover:border-neon">
            <FiUploadCloud className="text-neon" size={32} />
            <span className="mt-3 text-sm font-semibold text-white">{file ? file.name : "Choose screenshot"}</span>
            <span className="mt-1 text-xs text-slate-500">PNG, JPG, WEBP, HEIC up to 10 MB</span>
            <input
              className="hidden"
              type="file"
              accept="image/png,image/jpeg,image/webp,image/heic,image/heif"
              onChange={(event) => setFile(event.target.files?.[0] || null)}
            />
          </label>

          <label className="mt-5 block">
            <span className="mb-2 block text-sm font-medium text-slate-300">Optional visible text</span>
            <textarea
              className="field min-h-36 resize-y"
              placeholder="Paste any readable text from the screenshot for extra accuracy..."
              value={visibleText}
              onChange={(event) => setVisibleText(event.target.value)}
            />
          </label>

          <button type="submit" disabled={loading} className="btn-primary mt-6 w-full">
            <FiUploadCloud />
            {loading ? "Scanning screenshot..." : "Scan Screenshot"}
          </button>
        </form>

        <div className="grid gap-6">
          <ScanResult result={result} />
          {result?.extractedText ? (
            <section className="surface rounded-md p-5">
              <h2 className="text-lg font-semibold text-white">Extracted Text</h2>
              <pre className="mt-3 max-h-56 overflow-auto whitespace-pre-wrap rounded-md border border-line bg-ink/70 p-4 text-xs leading-5 text-slate-400">
                {result.extractedText}
              </pre>
            </section>
          ) : null}
        </div>
      </div>
    </AppShell>
  );
}
