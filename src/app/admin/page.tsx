import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { requireAdminUser } from "@/lib/auth";
import { isSupabaseServerConfigured } from "@/lib/supabase/server";
import { AdminInbox } from "@/components/AdminInbox";

export const metadata: Metadata = {
  title: "Admissions Lead Inbox",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!isSupabaseServerConfigured()) {
    redirect("/admin/login");
  }

  const { user, isAdmin } = await requireAdminUser();
  if (!user) {
    redirect("/admin/login");
  }

  if (!isAdmin) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-parchment px-5 text-center">
        <div className="max-w-md rounded-sm border border-rule bg-surface p-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-crimson">
            Access Restricted
          </p>
          <h1 className="mt-2 font-serif text-[26px] font-semibold text-navy">
            Admin Role Required
          </h1>
          <p className="mt-3 text-[14px] leading-relaxed text-ink-muted">
            Your account (<strong>{user.email}</strong>) is signed in, but does
            not yet have{" "}
            <code className="font-mono text-[12px]">
              app_metadata.role = &quot;admin&quot;
            </code>{" "}
            assigned in Supabase.
          </p>
          <Link
            href="/"
            className="mt-6 inline-block rounded-sm bg-navy px-5 py-2.5 text-[13px] font-semibold text-parchment"
          >
            Back to Website
          </Link>
        </div>
      </div>
    );
  }

  return <AdminInbox staffEmail={user.email ?? "admin"} />;
}
