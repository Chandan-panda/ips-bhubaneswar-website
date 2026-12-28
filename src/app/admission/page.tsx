import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, FileCheck2, ShieldCheck } from "lucide-react";
import { COURSES } from "@/data/courses";
import { INSTITUTE } from "@/data/institute";
import { EnquiryForm } from "@/components/EnquiryForm";
import type { EnquiryInput } from "@/lib/validation";

export const metadata: Metadata = {
  title: "Admissions & Fee Structure",
  description:
    "Apply or request a free counselling callback for 1-year paramedical courses in Bhubaneswar. Total fee ₹20,000 inclusive of ₹5,000 admission fee.",
};

export default async function AdmissionPage({
  searchParams,
}: {
  searchParams: Promise<{ course?: string }>;
}) {
  const { course } = await searchParams;
  const matched = COURSES.find((c) => c.slug === course);
  const defaultSlug: EnquiryInput["courseSlug"] =
    matched?.slug ?? "medical-laboratory-technology";

  return (
    <div className="bg-parchment">
      {/* Page Header */}
      <section className="border-b border-rule bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-12 md:px-6 md:py-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
            {INSTITUTE.sessionLabel}
          </p>
          <h1 className="mt-2 font-serif text-[38px] font-semibold leading-tight text-navy md:text-[50px]">
            Admissions &amp; Enquiry
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-ink-muted">
            Submit an online enquiry for free counselling on syllabus, batch
            timings, and fee schedules — or download our clean printable
            admission form for in-person submission at Baramunda.
          </p>
        </div>
      </section>

      {/* Form & Guidance Grid */}
      <section id="enquire" className="mx-auto max-w-6xl px-5 py-14 md:px-6 md:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <EnquiryForm
              defaultCourseSlug={defaultSlug}
              sourceLabel="admission-page"
            />
          </div>

          <aside className="space-y-8 lg:col-span-5">
            {/* Fee Breakdown Box */}
            <div className="rounded-sm border border-rule bg-surface p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
                All Three Programmes
              </p>
              <h2 className="mt-1 font-serif text-[24px] font-semibold text-navy">
                Fee Summary
              </h2>
              <dl className="mt-4 divide-y divide-rule text-[14px] tabular-nums">
                <div className="flex justify-between py-3">
                  <dt className="text-ink-muted">Admission Fee</dt>
                  <dd className="font-semibold text-navy">
                    {INSTITUTE.fees.admissionFormatted}
                  </dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-ink-muted">Remaining Course Fee</dt>
                  <dd className="font-semibold text-navy">
                    {INSTITUTE.fees.tuitionBalanceFormatted}
                  </dd>
                </div>
                <div className="flex justify-between pt-3 text-[16px]">
                  <dt className="font-semibold text-navy">Total Inclusive</dt>
                  <dd className="font-serif text-[22px] font-semibold text-navy">
                    {INSTITUTE.fees.totalFormatted}
                  </dd>
                </div>
              </dl>
              <p className="mt-4 text-[12px] leading-relaxed text-ink-muted">
                {INSTITUTE.fees.note} {INSTITUTE.fees.installmentNote}
              </p>
            </div>

            {/* Offline Checklist */}
            <div className="rounded-sm border border-rule bg-surface p-6">
              <h2 className="font-serif text-[22px] font-semibold text-navy">
                Bring to Our Office
              </h2>
              <ul className="mt-4 space-y-2.5 text-[14px] text-ink-muted">
                {INSTITUTE.documentsRequired.map((doc) => (
                  <li key={doc} className="flex items-start gap-2.5">
                    <FileCheck2
                      className="mt-0.5 h-4 w-4 shrink-0 text-clinical"
                      strokeWidth={1.7}
                    />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/admission/form"
                className="mt-6 flex items-center justify-center gap-2 rounded-sm border border-navy px-4 py-2.5 text-[13px] font-semibold text-navy transition-colors hover:bg-navy hover:text-parchment"
              >
                Open Printable Blank Admission Form
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.7} />
              </Link>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-[12px] text-ink-muted">
                <ShieldCheck className="h-3.5 w-3.5 text-clinical" strokeWidth={1.6} />
                Aadhaar &amp; marksheets collected offline only
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
