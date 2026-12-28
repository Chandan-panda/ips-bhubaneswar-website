import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AdminLoginForm } from "@/components/AdminLoginForm";

export const metadata: Metadata = {
  title: "Staff Login",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-parchment px-5 py-12">
      <div className="w-full max-w-md rounded-sm border border-rule bg-surface p-7 md:p-9">
        <div className="mb-7 flex items-center gap-3.5 border-b border-rule pb-5">
          <div className="relative h-12 w-12 shrink-0">
            <Image
              src="/images/ips-logo.png"
              alt="IPS Emblem"
              fill
              sizes="48px"
              className="object-contain"
            />
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
              Staff Portal
            </p>
            <h1 className="font-serif text-[22px] font-semibold text-navy">
              Admissions Lead Inbox
            </h1>
          </div>
        </div>

        <AdminLoginForm nextPath={next || "/admin"} />

        <div className="mt-6 border-t border-rule pt-4 text-center">
          <Link
            href="/"
            className="text-[13px] font-medium text-ink-muted hover:text-navy"
          >
            ← Back to public website
          </Link>
        </div>
      </div>
    </div>
  );
}
