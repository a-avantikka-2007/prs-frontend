"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FiLock, FiMail, FiShield } from "react-icons/fi";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";

function getErrorMessage(error) {
  return error.response?.data?.message || "Unable to complete request";
}

export default function LoginPage() {
  const router = useRouter();
  const { login, isAuthenticated, loading } = useAuth();
  const { showToast } = useToast();
  const [form, setForm] = useState({ email: "", password: "" });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!loading && isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [isAuthenticated, loading, router]);

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    try {
      await login(form.email, form.password);
      showToast("Welcome back. Your scanner is ready.", "success");
    } catch (error) {
      showToast(getErrorMessage(error), "error");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <section className="grid w-full max-w-5xl overflow-hidden rounded-md border border-line bg-panel/70 shadow-glow backdrop-blur lg:grid-cols-[1fr_0.9fr]">
        <div className="flex min-h-[34rem] flex-col justify-between border-b border-line bg-ink/70 p-8 lg:border-b-0 lg:border-r">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-md border border-neon/40 bg-neon/10 text-neon">
              <FiShield size={24} />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-white">Privacy Risk Scanner</h1>
              <p className="text-sm text-slate-500">Cybersecurity-grade privacy analysis</p>
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-neon">Secure workspace</p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight text-white">Find privacy leaks before strangers do.</h2>
            <p className="mt-4 max-w-xl text-sm leading-6 text-slate-400">
              Scan public profile details, screenshots, and image metadata for exposed contact details, location clues, workplace information, and sensitive personal patterns.
            </p>
          </div>
          <p className="text-xs text-slate-600">Frontend :3015 · API :5015</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8">
          <h2 className="text-2xl font-semibold text-white">Login</h2>
          <p className="mt-2 text-sm text-slate-400">Access your protected scan history and reports.</p>

          <label className="mt-8 block">
            <span className="mb-2 flex items-center gap-2 text-sm text-slate-300">
              <FiMail /> Email
            </span>
            <input
              className="field"
              type="email"
              value={form.email}
              onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
              required
              autoComplete="email"
            />
          </label>

          <label className="mt-5 block">
            <span className="mb-2 flex items-center gap-2 text-sm text-slate-300">
              <FiLock /> Password
            </span>
            <input
              className="field"
              type="password"
              value={form.password}
              onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
              required
              autoComplete="current-password"
            />
          </label>

          <button type="submit" disabled={submitting} className="btn-primary mt-7 w-full">
            {submitting ? "Checking credentials..." : "Login"}
          </button>

          <p className="mt-6 text-center text-sm text-slate-400">
            No account?{" "}
            <Link href="/register" className="font-semibold text-neon hover:text-emerald-300">
              Create one
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
}
