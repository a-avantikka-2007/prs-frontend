"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FiLock, FiMail, FiShield, FiUser } from "react-icons/fi";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";

function getErrorMessage(error) {
  return error.response?.data?.message || "Unable to create account";
}

export default function RegisterPage() {
  const router = useRouter();
  const { register, isAuthenticated, loading } = useAuth();
  const { showToast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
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
      await register(form.name, form.email, form.password);
      showToast("Account created. Scanner workspace unlocked.", "success");
    } catch (error) {
      showToast(getErrorMessage(error), "error");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <section className="grid w-full max-w-5xl overflow-hidden rounded-md border border-line bg-panel/70 shadow-glow backdrop-blur lg:grid-cols-[0.9fr_1fr]">
        <div className="border-b border-line bg-ink/70 p-8 lg:border-b-0 lg:border-r">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-md border border-neon/40 bg-neon/10 text-neon">
              <FiShield size={24} />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-white">Privacy Risk Scanner</h1>
              <p className="text-sm text-slate-500">Private by default</p>
            </div>
          </div>
          <div className="mt-16">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-neon">Create account</p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight text-white">Build a scan history you can act on.</h2>
            <p className="mt-4 text-sm leading-6 text-slate-400">
              Every scan is tied to your account, with findings and recommendations stored for future review.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-8">
          <h2 className="text-2xl font-semibold text-white">Register</h2>
          <p className="mt-2 text-sm text-slate-400">Use a strong password with at least 8 characters.</p>

          <label className="mt-8 block">
            <span className="mb-2 flex items-center gap-2 text-sm text-slate-300">
              <FiUser /> Name
            </span>
            <input
              className="field"
              value={form.name}
              onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
              required
              autoComplete="name"
            />
          </label>

          <label className="mt-5 block">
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
              minLength={8}
              value={form.password}
              onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
              required
              autoComplete="new-password"
            />
          </label>

          <button type="submit" disabled={submitting} className="btn-primary mt-7 w-full">
            {submitting ? "Creating account..." : "Create Account"}
          </button>

          <p className="mt-6 text-center text-sm text-slate-400">
            Already registered?{" "}
            <Link href="/login" className="font-semibold text-neon hover:text-emerald-300">
              Login
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
}
