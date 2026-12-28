import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { COURSES } from "@/data/courses";
import { INSTITUTE } from "@/data/institute";
import { PrintButton } from "@/components/PrintButton";

export const metadata: Metadata = {
  title: "Academic Prospectus & Detailed Syllabus",
  description:
    "Complete 12-month syllabus prospectus for Medical Laboratory Technology (MLT), Physiotherapy, and Nursing (GDA) at Institute of Paramedical Science, Bhubaneswar.",
};

export default function ProspectusPage() {
  return (
    <div className="bg-stone py-8 md:py-14">
      <div className="mx-auto max-w-5xl px-5 md:px-6">
        {/* Top Action Bar */}
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
              Clean Printable Edition
            </p>
            <h1 className="font-serif text-[28px] font-semibold text-navy md:text-[34px]">
              Academic Syllabus Prospectus
            </h1>
          </div>
          <div className="flex flex-wrap gap-3">
            <PrintButton label="Print / Save Prospectus PDF" />
            <Link
              href="/admission#enquire"
              className="inline-flex items-center gap-1.5 rounded-sm border border-navy bg-surface px-4 py-2.5 text-[13px] font-semibold text-navy hover:bg-parchment"
            >
              Enquire Now
              <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
            </Link>
          </div>
        </div>

        {/* Cover / Overview Sheet */}
        <article className="print-sheet rounded-sm border border-rule bg-surface p-7 md:p-12">
          <header className="flex flex-col items-start justify-between gap-6 border-b-2 border-navy pb-8 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="relative h-20 w-20 shrink-0">
                <Image
                  src="/images/ips-logo.png"
                  alt="IPS emblem"
                  fill
                  sizes="80px"
                  className="object-contain"
                />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
                  {INSTITUTE.shortSession} Academic Prospectus
                </p>
                <h2 className="mt-1 font-serif text-[26px] font-bold leading-tight text-navy md:text-[30px]">
                  {INSTITUTE.name}
                </h2>
                <p className="mt-1 text-[13px] text-ink-muted">
                  Run by {INSTITUTE.trustName} · {INSTITUTE.address.city},{" "}
                  {INSTITUTE.address.state}
                </p>
              </div>
            </div>
            <div className="text-[12px] text-ink-muted sm:text-right tabular-nums">
              <p className="font-semibold text-navy">
                {INSTITUTE.phoneDisplay}
              </p>
              <p>{INSTITUTE.email}</p>
              <p>{INSTITUTE.address.line1}</p>
            </div>
          </header>

          {/* At-a-glance Summary */}
          <div className="mt-8 grid grid-cols-1 gap-5 border-b border-rule pb-8 sm:grid-cols-3">
            <div className="border-l-2 border-gold pl-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                Programmes Offered
              </p>
              <p className="mt-1 font-serif text-[22px] font-semibold text-navy">
                3 Courses (1 Year)
              </p>
            </div>
            <div className="border-l-2 border-gold pl-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                Total Fee (Each)
              </p>
              <p className="mt-1 font-serif text-[22px] font-semibold text-navy tabular-nums">
                ₹20,000 Inclusive
              </p>
              <p className="text-[12px] text-ink-muted">
                Includes ₹5,000 admission fee
              </p>
            </div>
            <div className="border-l-2 border-gold pl-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                Minimum Eligibility
              </p>
              <p className="mt-1 font-serif text-[22px] font-semibold text-navy">
                10th or +2 Pass
              </p>
            </div>
          </div>

          {/* Proposed 12-Month Schedule */}
          <section className="mt-10">
            <h3 className="font-serif text-[24px] font-semibold text-navy">
              Indicative 12-Month Academic Plan
            </h3>
            <p className="mt-1 text-[13px] text-ink-muted">
              Common instructional pacing across all three 1-year programmes,
              subject to applicable awarding-body guidelines.
            </p>
            <div className="mt-4 overflow-hidden rounded-sm border border-rule">
              <table className="w-full border-collapse text-left text-[13px]">
                <thead className="bg-parchment text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                  <tr>
                    <th className="w-32 px-4 py-2.5">Period</th>
                    <th className="w-40 px-4 py-2.5">Phase</th>
                    <th className="px-4 py-2.5">Academic Activities</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rule">
                  {INSTITUTE.academicSchedule.map((row) => (
                    <tr key={row.period}>
                      <td className="px-4 py-2.5 font-mono text-[12px] font-medium text-navy">
                        {row.period}
                      </td>
                      <td className="px-4 py-2.5 font-semibold text-ink">
                        {row.phase}
                      </td>
                      <td className="px-4 py-2.5 text-ink-muted">
                        {row.detail}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Evaluation Pattern */}
          <section className="mt-10 border-t border-rule pt-8">
            <h3 className="font-serif text-[24px] font-semibold text-navy">
              Suggested Examination &amp; Evaluation Pattern
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {INSTITUTE.evaluationPattern.map((item) => (
                <div
                  key={item.label}
                  className="rounded-sm border border-rule bg-parchment p-4"
                >
                  <p className="font-serif text-[28px] font-semibold leading-none text-navy tabular-nums">
                    {item.weight}%
                  </p>
                  <p className="mt-2 text-[12px] font-medium text-ink-muted">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Full Course Syllabi */}
          {COURSES.map((course) => (
            <section
              key={course.slug}
              className="print-break-before mt-12 border-t-2 border-navy pt-8"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-gold">
                    Programme {course.index} · {course.code}
                  </p>
                  <h3 className="mt-1 font-serif text-[28px] font-semibold text-navy">
                    {course.name}
                  </h3>
                </div>
                <p className="text-[13px] font-medium text-ink-muted tabular-nums">
                  {course.duration} · {course.totalFee} Inclusive
                </p>
              </div>
              <p className="mt-2 text-[14px] text-ink-muted">
                {course.overview}
              </p>

              {/* Theory Units */}
              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
                {course.theoryUnits.map((unit) => (
                  <div
                    key={unit.number}
                    className="rounded-sm border border-rule bg-parchment/50 p-4"
                  >
                    <h4 className="font-semibold text-navy">
                      Unit {unit.number}: {unit.title}
                    </h4>
                    <ol className="mt-2 space-y-1 text-[13px] text-ink-muted">
                      {unit.topics.map((topic, i) => (
                        <li key={topic} className="flex gap-2">
                          <span className="w-4 shrink-0 font-mono text-[11px] text-clinical tabular-nums">
                            {i + 1}.
                          </span>
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>

              {/* Practical Syllabus */}
              <div className="mt-6">
                <h4 className="font-serif text-[20px] font-semibold text-navy">
                  Practical Training &amp; Competency Checklist
                </h4>
                <div className="mt-3 overflow-hidden rounded-sm border border-rule">
                  <table className="w-full border-collapse text-left text-[13px]">
                    <tbody className="divide-y divide-rule">
                      {course.practicalTable.map((row) => (
                        <tr key={row.topic}>
                          <td className="w-44 bg-parchment px-4 py-2.5 font-semibold text-navy">
                            {row.topic}
                          </td>
                          <td className="px-4 py-2.5 text-ink-muted">
                            {row.detail}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <ul className="mt-4 grid grid-cols-1 gap-1.5 text-[13px] text-ink-muted sm:grid-cols-2">
                  {course.additionalSkills.map((skill) => (
                    <li key={skill} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold"
                        strokeWidth={2}
                      />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-5 rounded-sm bg-gold-tint px-4 py-3 text-[12px] leading-relaxed text-ink">
                <strong>Scope Limitation:</strong> {course.scopeNote}
              </p>
            </section>
          ))}

          <footer className="mt-12 border-t border-rule pt-6 text-[12px] leading-relaxed text-ink-muted">
            <p>
              <strong className="text-navy">Important Note:</strong>{" "}
              {INSTITUTE.disclosure}
            </p>
          </footer>
        </article>
      </div>
    </div>
  );
}
