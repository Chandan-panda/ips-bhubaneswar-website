"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import {
  Download,
  Loader2,
  LogOut,
  MessageCircle,
  Phone,
  RefreshCw,
  Search,
  Trash2,
} from "lucide-react";
import { COURSES } from "@/data/courses";
import { createClient } from "@/lib/supabase/client";
import {
  ENQUIRY_STATUSES,
  STATUS_META,
  type EnquiryStatus,
} from "@/lib/validation";

interface EnquiryRecord {
  id: string;
  reference_code: string;
  full_name: string;
  phone: string;
  email: string | null;
  course_slug: string;
  course_name: string;
  last_qualification: string;
  city_or_district: string | null;
  message: string | null;
  preferred_contact: string;
  status: EnquiryStatus;
  utm_source: string | null;
  utm_campaign: string | null;
  landing_page: string | null;
  follow_up_date: string | null;
  assigned_note: string | null;
  created_at: string;
}

interface EnquiryNote {
  id: string;
  author_email: string;
  note: string;
  created_at: string;
}

function formatDateTime(iso: string) {
  return new Date(iso).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function AdminInbox({ staffEmail }: { staffEmail: string }) {
  const router = useRouter();
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState("all");
  const [courseFilter, setCourseFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<EnquiryRecord | null>(null);
  const [notes, setNotes] = useState<EnquiryNote[]>([]);
  const [newNote, setNewNote] = useState("");
  const [saving, setSaving] = useState(false);

  const loadEnquiries = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (statusFilter !== "all") params.set("status", statusFilter);
      if (courseFilter !== "all") params.set("course", courseFilter);
      if (search.trim().length >= 2) params.set("q", search.trim());
      const res = await fetch(`/api/admin/enquiries?${params.toString()}`, {
        cache: "no-store",
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error ?? "Unable to load leads.");
        return;
      }
      setEnquiries(data.enquiries ?? []);
    } catch {
      setError("Network error while fetching enquiries.");
    } finally {
      setLoading(false);
    }
  }, [statusFilter, courseFilter, search]);

  useEffect(() => {
    loadEnquiries();
  }, [loadEnquiries]);

  useEffect(() => {
    if (!selected) {
      setNotes([]);
      return;
    }
    fetch(`/api/admin/enquiries/${selected.id}/notes`, { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setNotes(d.notes ?? []))
      .catch(() => setNotes([]));
  }, [selected]);

  async function updateStatus(id: string, status: EnquiryStatus) {
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/enquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        setEnquiries((prev) =>
          prev.map((row) => (row.id === id ? { ...row, status } : row))
        );
        setSelected((prev) =>
          prev && prev.id === id ? { ...prev, status } : prev
        );
      }
    } finally {
      setSaving(false);
    }
  }

  async function updateFollowUp(id: string, follow_up_date: string) {
    const res = await fetch(`/api/admin/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ follow_up_date: follow_up_date || null }),
    });
    if (res.ok) {
      setEnquiries((prev) =>
        prev.map((row) =>
          row.id === id
            ? { ...row, follow_up_date: follow_up_date || null }
            : row
        )
      );
      setSelected((prev) =>
        prev && prev.id === id
          ? { ...prev, follow_up_date: follow_up_date || null }
          : prev
      );
    }
  }

  async function addNote(e: React.FormEvent) {
    e.preventDefault();
    if (!selected || !newNote.trim()) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/enquiries/${selected.id}/notes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ note: newNote.trim() }),
      });
      const data = await res.json();
      if (res.ok && data.note) {
        setNotes((prev) => [data.note, ...prev]);
        setNewNote("");
      }
    } finally {
      setSaving(false);
    }
  }

  async function deleteLead(id: string) {
    if (!confirm("Delete this enquiry permanently? This cannot be undone.")) {
      return;
    }
    const res = await fetch(`/api/admin/enquiries/${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setEnquiries((prev) => prev.filter((r) => r.id !== id));
      if (selected?.id === id) setSelected(null);
    }
  }

  async function handleSignOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  const counts = {
    total: enquiries.length,
    newCount: enquiries.filter((e) => e.status === "new").length,
    visitCount: enquiries.filter((e) => e.status === "campus_visit").length,
    enrolledCount: enquiries.filter((e) => e.status === "enrolled").length,
  };

  return (
    <div className="min-h-screen bg-parchment">
      {/* Top Staff Bar */}
      <header className="border-b border-rule bg-navy text-parchment">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-3.5">
          <div className="flex items-center gap-3">
            <div className="relative h-9 w-9 overflow-hidden rounded-full bg-white">
              <Image
                src="/images/ips-logo.png"
                alt="IPS"
                fill
                sizes="36px"
                className="object-contain p-0.5"
              />
            </div>
            <div>
              <h1 className="font-serif text-[18px] font-semibold leading-tight text-white">
                IPS Admissions Inbox
              </h1>
              <p className="text-[11px] text-parchment/70">{staffEmail}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="text-[13px] font-medium text-parchment/80 hover:text-white"
            >
              View Website
            </Link>
            <a
              href="/api/admin/enquiries/export"
              className="inline-flex items-center gap-1.5 rounded-sm bg-gold-bright px-3.5 py-2 text-[12px] font-semibold text-navy hover:opacity-95"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.8} />
              Export CSV
            </a>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 rounded-sm border border-white/25 px-3 py-2 text-[12px] font-medium text-white hover:bg-white/10"
            >
              <LogOut className="h-3.5 w-3.5" strokeWidth={1.7} />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-8">
        {/* Metrics */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { label: "Shown Enquiries", value: counts.total },
            { label: "New / Uncontacted", value: counts.newCount },
            { label: "Campus Visits", value: counts.visitCount },
            { label: "Enrolled", value: counts.enrolledCount },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-sm border border-rule bg-surface p-4"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                {stat.label}
              </p>
              <p className="mt-1 font-serif text-[30px] font-semibold text-navy tabular-nums">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="mt-6 flex flex-wrap items-center gap-3 rounded-sm border border-rule bg-surface p-4">
          <div className="relative min-w-[220px] flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-muted"
              strokeWidth={1.6}
            />
            <input
              type="search"
              placeholder="Search name, phone, city, ref..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-sm border border-rule-strong bg-white py-2 pr-3 pl-9 text-[14px] text-ink focus:border-clinical focus:outline-none"
            />
          </div>

          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-sm border border-rule-strong bg-white px-3 py-2 text-[14px] text-ink"
          >
            <option value="all">All Statuses</option>
            {ENQUIRY_STATUSES.map((s) => (
              <option key={s} value={s}>
                {STATUS_META[s].label}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by course"
            value={courseFilter}
            onChange={(e) => setCourseFilter(e.target.value)}
            className="rounded-sm border border-rule-strong bg-white px-3 py-2 text-[14px] text-ink"
          >
            <option value="all">All Courses</option>
            {COURSES.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.shortName}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={loadEnquiries}
            className="inline-flex items-center gap-1.5 rounded-sm border border-rule-strong bg-parchment px-3 py-2 text-[13px] font-medium text-navy hover:bg-stone"
          >
            <RefreshCw className="h-3.5 w-3.5" strokeWidth={1.7} />
            Refresh
          </button>
        </div>

        {error && (
          <div className="mt-4 rounded-sm border border-crimson/30 bg-[#FEF2F2] px-4 py-3 text-[13px] text-crimson">
            {error}
          </div>
        )}

        {/* Table + Detail Drawer */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="overflow-hidden rounded-sm border border-rule bg-surface lg:col-span-7">
            {loading ? (
              <div className="flex items-center justify-center gap-2 py-16 text-[14px] text-ink-muted">
                <Loader2 className="h-4 w-4 animate-spin" />
                Loading enquiries...
              </div>
            ) : enquiries.length === 0 ? (
              <div className="py-16 text-center text-[14px] text-ink-muted">
                No enquiries match your current filters yet.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-[13px]">
                  <thead className="bg-parchment text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                    <tr>
                      <th className="px-4 py-3">Applicant</th>
                      <th className="px-4 py-3">Course</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Received</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-rule">
                    {enquiries.map((row) => {
                      const isSel = selected?.id === row.id;
                      const meta = STATUS_META[row.status];
                      return (
                        <tr
                          key={row.id}
                          onClick={() => setSelected(row)}
                          className={`cursor-pointer transition-colors ${
                            isSel ? "bg-stone/70" : "hover:bg-parchment/70"
                          }`}
                        >
                          <td className="px-4 py-3">
                            <p className="font-semibold text-navy">
                              {row.full_name}
                            </p>
                            <p className="font-mono text-[11px] text-ink-muted tabular-nums">
                              +91 {row.phone}
                            </p>
                          </td>
                          <td className="px-4 py-3 text-ink-muted">
                            {row.course_name}
                            <span className="block text-[11px]">
                              {row.last_qualification}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`inline-block rounded-sm border px-2 py-0.5 text-[11px] font-semibold ${meta.className}`}
                            >
                              {meta.label}
                            </span>
                          </td>
                          <td className="whitespace-nowrap px-4 py-3 text-[12px] text-ink-muted tabular-nums">
                            {new Date(row.created_at).toLocaleDateString(
                              "en-IN",
                              { day: "2-digit", month: "short" }
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Detail Panel */}
          <aside className="rounded-sm border border-rule bg-surface p-6 lg:col-span-5">
            {!selected ? (
              <div className="py-12 text-center text-[14px] text-ink-muted">
                Select any enquiry from the list to view details, update status,
                call/WhatsApp, or add follow-up notes.
              </div>
            ) : (
              <div>
                <div className="flex items-start justify-between gap-3 border-b border-rule pb-4">
                  <div>
                    <p className="font-mono text-[11px] text-gold">
                      {selected.reference_code}
                    </p>
                    <h2 className="mt-0.5 font-serif text-[24px] font-semibold text-navy">
                      {selected.full_name}
                    </h2>
                    <p className="text-[12px] text-ink-muted">
                      Submitted {formatDateTime(selected.created_at)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteLead(selected.id)}
                    aria-label="Delete enquiry"
                    className="rounded-sm border border-rule p-2 text-ink-muted hover:border-crimson hover:text-crimson"
                  >
                    <Trash2 className="h-4 w-4" strokeWidth={1.6} />
                  </button>
                </div>

                {/* Quick Contact Actions */}
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <a
                    href={`tel:+91${selected.phone}`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-sm bg-navy px-3 py-2 text-[13px] font-semibold text-parchment hover:bg-navy-soft"
                  >
                    <Phone className="h-3.5 w-3.5" strokeWidth={1.7} />
                    Call
                  </a>
                  <a
                    href={`https://wa.me/91${selected.phone}?text=${encodeURIComponent(
                      `Hello ${selected.full_name}, this is Institute of Paramedical Science (Baramunda, Bhubaneswar) regarding your enquiry (${selected.reference_code}) for ${selected.course_name}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-sm bg-whatsapp px-3 py-2 text-[13px] font-semibold text-white hover:opacity-95"
                  >
                    <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.7} />
                    WhatsApp
                  </a>
                </div>

                <dl className="mt-5 space-y-2.5 text-[13px]">
                  <div className="flex justify-between gap-2">
                    <dt className="text-ink-muted">Course</dt>
                    <dd className="font-semibold text-navy">
                      {selected.course_name}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-ink-muted">Qualification</dt>
                    <dd className="text-ink">{selected.last_qualification}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-ink-muted">Mobile</dt>
                    <dd className="font-mono text-ink tabular-nums">
                      +91 {selected.phone}
                    </dd>
                  </div>
                  {selected.city_or_district && (
                    <div className="flex justify-between gap-2">
                      <dt className="text-ink-muted">City / District</dt>
                      <dd className="text-ink">{selected.city_or_district}</dd>
                    </div>
                  )}
                  {selected.email && (
                    <div className="flex justify-between gap-2">
                      <dt className="text-ink-muted">Email</dt>
                      <dd className="truncate text-ink">{selected.email}</dd>
                    </div>
                  )}
                  <div className="flex justify-between gap-2">
                    <dt className="text-ink-muted">Preferred Contact</dt>
                    <dd className="capitalize text-ink">
                      {selected.preferred_contact.replace("_", " ")}
                    </dd>
                  </div>
                  {selected.utm_source && (
                    <div className="flex justify-between gap-2">
                      <dt className="text-ink-muted">Source</dt>
                      <dd className="font-mono text-[11px] text-ink-muted">
                        {selected.utm_source}
                        {selected.utm_campaign
                          ? ` / ${selected.utm_campaign}`
                          : ""}
                      </dd>
                    </div>
                  )}
                </dl>

                {selected.message && (
                  <div className="mt-4 rounded-sm border border-rule bg-parchment p-3 text-[13px] text-ink">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                      Applicant Message
                    </p>
                    <p className="mt-1">{selected.message}</p>
                  </div>
                )}

                {/* Status & Follow-up */}
                <div className="mt-5 grid grid-cols-2 gap-3 border-t border-rule pt-4">
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                      Pipeline Status
                    </label>
                    <select
                      disabled={saving}
                      value={selected.status}
                      onChange={(e) =>
                        updateStatus(
                          selected.id,
                          e.target.value as EnquiryStatus
                        )
                      }
                      className="w-full rounded-sm border border-rule-strong bg-white px-2.5 py-2 text-[13px]"
                    >
                      {ENQUIRY_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {STATUS_META[s].label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                      Follow-up Date
                    </label>
                    <input
                      type="date"
                      value={selected.follow_up_date ?? ""}
                      onChange={(e) =>
                        updateFollowUp(selected.id, e.target.value)
                      }
                      className="w-full rounded-sm border border-rule-strong bg-white px-2.5 py-1.5 text-[13px]"
                    />
                  </div>
                </div>

                {/* Call Log Notes */}
                <div className="mt-5 border-t border-rule pt-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                    Follow-up Notes
                  </p>
                  <form onSubmit={addNote} className="mt-2 flex gap-2">
                    <input
                      type="text"
                      placeholder="Add call summary..."
                      value={newNote}
                      onChange={(e) => setNewNote(e.target.value)}
                      className="flex-1 rounded-sm border border-rule-strong bg-white px-3 py-2 text-[13px]"
                    />
                    <button
                      type="submit"
                      disabled={saving || !newNote.trim()}
                      className="rounded-sm bg-navy px-3.5 py-2 text-[12px] font-semibold text-parchment hover:bg-navy-soft disabled:opacity-60"
                    >
                      Add
                    </button>
                  </form>
                  <ul className="mt-3 max-h-48 space-y-2 overflow-y-auto text-[12px]">
                    {notes.length === 0 ? (
                      <li className="text-ink-muted">No notes logged yet.</li>
                    ) : (
                      notes.map((n) => (
                        <li
                          key={n.id}
                          className="rounded-sm border border-rule bg-parchment p-2.5"
                        >
                          <p className="text-ink">{n.note}</p>
                          <p className="mt-1 text-[10px] text-ink-muted">
                            {n.author_email} · {formatDateTime(n.created_at)}
                          </p>
                        </li>
                      ))
                    )}
                  </ul>
                </div>
              </div>
            )}
          </aside>
        </div>
      </main>
    </div>
  );
}
