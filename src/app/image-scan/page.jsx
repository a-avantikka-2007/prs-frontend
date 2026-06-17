"use client";

import { useState } from "react";
import { FiImage, FiUploadCloud } from "react-icons/fi";
import AppShell from "@/components/AppShell";
import ScanResult from "@/components/ScanResult";
import api from "@/lib/api";
import { useToast } from "@/context/ToastContext";

export default function ImageScanPage() {
  const { showToast } = useToast();
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!file) {
      showToast("Choose an image before scanning.", "error");
      return;
    }

    const formData = new FormData();
    formData.append("image", file);

    setLoading(true);
    setResult(null);

    try {
      const response = await api.post("/scan/image", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      setResult(response.data);
      showToast("Image metadata scan completed.", "success");
    } catch (error) {
      showToast(error.response?.data?.message || "Image scan failed", "error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AppShell title="Image Scan" subtitle="Inspect uploaded images for EXIF metadata, GPS coordinates, device details, and hidden privacy-sensitive data.">
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <form onSubmit={handleSubmit} className="surface rounded-md p-5">
          <label className="flex min-h-56 cursor-pointer flex-col items-center justify-center rounded-md border border-dashed border-line bg-ink/60 p-6 text-center transition hover:border-neon">
            <FiImage className="text-neon" size={34} />
            <span className="mt-3 text-sm font-semibold text-white">{file ? file.name : "Choose image"}</span>
            <span className="mt-1 text-xs text-slate-500">PNG, JPG, WEBP, HEIC up to 10 MB</span>
            <input
              className="hidden"
              type="file"
              accept="image/png,image/jpeg,image/webp,image/heic,image/heif"
              onChange={(event) => setFile(event.target.files?.[0] || null)}
            />
          </label>

          <button type="submit" disabled={loading} className="btn-primary mt-6 w-full">
            <FiUploadCloud />
            {loading ? "Inspecting metadata..." : "Scan Image"}
          </button>
        </form>

        <div className="grid gap-6">
          <ScanResult result={result} />
          {result?.metadata ? (
            <section className="surface rounded-md p-5">
              <h2 className="text-lg font-semibold text-white">Metadata</h2>
              <pre className="mt-3 max-h-72 overflow-auto whitespace-pre-wrap rounded-md border border-line bg-ink/70 p-4 text-xs leading-5 text-slate-400">
                {JSON.stringify(result.metadata, null, 2)}
              </pre>
            </section>
          ) : null}
        </div>
      </div>
    </AppShell>
  );
}
