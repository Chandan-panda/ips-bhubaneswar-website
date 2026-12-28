"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Lock } from "lucide-react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

export function AdminLoginForm({ nextPath = "/admin" }: { nextPath?: string }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const configured = isSupabaseConfigured();

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const supabase = createClient();
      const { error: authErr } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (authErr) {
        setError(authErr.message);
        return;
      }
      router.push(nextPath.startsWith("/admin") ? nextPath : "/admin");
      router.refresh();
    } catch {
      setError("Unable to sign in right now. Verify Supabase configuration.");
    } finally {
      setLoading(false);
    }
  }

  if (!configured) {
    return (
      <div className="rounded-sm border border-gold/50 bg-gold-tint p-6 text-[14px] leading-relaxed text-ink">
        <p className="font-semibold text-navy">Supabase Not Connected Yet</p>
        <p className="mt-2 text-ink-muted">
          Add <code className="font-mono text-[12px]">NEXT_PUBLIC_SUPABASE_URL</code>,{" "}
          <code className="font-mono text-[12px]">
            NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
          </code>
          , and <code className="font-mono text-[12px]">SUPABASE_SECRET_KEY</code>{" "}
          to your environment variables and run the SQL migration in{" "}
          <code className="font-mono text-[12px]">
            supabase/migrations/20261228000000_create_enquiries.sql
          </code>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleLogin} className="space-y-5">
      <div>
        <label
          htmlFor="admin-email"
          className="mb-1.5 block text-[13px] font-semibold text-navy"
        >
          Staff Email
        </label>
        <input
          id="admin-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="admin@ips.edu"
          className="w-full rounded-sm border border-rule-strong bg-white px-3.5 py-2.5 text-[15px] text-ink focus:border-clinical focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="admin-password"
          className="mb-1.5 block text-[13px] font-semibold text-navy"
        >
          Password
        </label>
        <input
          id="admin-password"
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-sm border border-rule-strong bg-white px-3.5 py-2.5 text-[15px] text-ink focus:border-clinical focus:outline-none"
        />
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-sm border border-crimson/30 bg-[#FEF2F2] px-3.5 py-2.5 text-[13px] text-crimson"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-navy px-5 py-3 text-[14px] font-semibold text-parchment hover:bg-navy-soft disabled:opacity-70"
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Lock className="h-4 w-4" strokeWidth={1.7} />
        )}
        {loading ? "Signing in..." : "Sign in to Admissions Inbox"}
      </button>
    </form>
  );
}
