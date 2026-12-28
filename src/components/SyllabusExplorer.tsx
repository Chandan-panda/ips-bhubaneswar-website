"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { COURSES } from "@/data/courses";

export function SyllabusExplorer() {
  const [activeSlug, setActiveSlug] = useState(COURSES[0].slug);
  const course = COURSES.find((c) => c.slug === activeSlug) ?? COURSES[0];

  return (
    <div>
      {/* Editorial Underline Tabs */}
      <div
        role="tablist"
        aria-label="Course syllabus tabs"
        className="flex flex-wrap gap-2 border-b border-rule sm:gap-8"
      >
        {COURSES.map((c) => {
          const isSelected = c.slug === activeSlug;
          return (
            <button
              key={c.slug}
              role="tab"
              type="button"
              id={`tab-${c.slug}`}
              aria-selected={isSelected}
              aria-controls={`panel-${c.slug}`}
              onClick={() => setActiveSlug(c.slug)}
              className={`relative pb-3.5 text-left text-[14px] font-semibold transition-colors sm:text-[15px] ${
                isSelected
                  ? "text-navy"
                  : "text-ink-muted hover:text-navy"
              }`}
            >
              <span className="mr-2 font-mono text-[12px] text-gold">
                {c.index}
              </span>
              {c.shortName}
              {isSelected && (
                <span className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-navy" />
              )}
            </button>
          );
        })}
      </div>

      {/* Active Syllabus Content */}
      <div
        role="tabpanel"
        id={`panel-${course.slug}`}
        aria-labelledby={`tab-${course.slug}`}
        className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12"
      >
        {/* Theory Units */}
        <div className="lg:col-span-7">
          <div className="flex items-baseline justify-between border-b border-rule pb-3">
            <h3 className="font-serif text-[26px] font-semibold text-navy">
              Theory Curriculum
            </h3>
            <span className="font-mono text-[12px] text-ink-muted">
              {course.theoryUnits.length} Units
            </span>
          </div>

          <div className="divide-y divide-rule">
            {course.theoryUnits.map((unit) => (
              <div
                key={unit.number}
                className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:gap-4"
              >
                <div className="sm:col-span-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                    Unit {String(unit.number).padStart(2, "0")}
                  </span>
                  <p className="mt-0.5 font-semibold text-navy">{unit.title}</p>
                </div>
                <p className="text-[14px] leading-relaxed text-ink-muted sm:col-span-8">
                  {unit.topics.slice(0, 5).join(" · ")}
                  {unit.topics.length > 5
                    ? ` · +${unit.topics.length - 5} more topics`
                    : ""}
                </p>
              </div>
            ))}
          </div>

          <Link
            href={`/courses/${course.slug}#syllabus`}
            className="mt-6 inline-flex items-center gap-2 text-[14px] font-semibold text-clinical transition-colors hover:text-navy"
          >
            Read full topic-by-topic {course.shortName} syllabus
            <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
          </Link>
        </div>

        {/* Practical & Outcomes Ledger */}
        <div className="lg:col-span-5">
          <div className="rounded-sm border border-rule bg-surface p-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
              Applied Training
            </p>
            <h4 className="mt-1 font-serif text-[22px] font-semibold text-navy">
              Practical Modules
            </h4>

            <dl className="mt-5 divide-y divide-rule text-[14px]">
              {course.practicalTable.map((row) => (
                <div key={row.topic} className="py-3 first:pt-0">
                  <dt className="font-semibold text-navy">{row.topic}</dt>
                  <dd className="mt-0.5 text-ink-muted">{row.detail}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-5 border-t border-rule pt-4">
              <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-navy">
                Core Completion Outcomes
              </p>
              <ul className="mt-3 space-y-2 text-[13px] text-ink-muted">
                {course.completionOutcomes.slice(0, 3).map((outcome) => (
                  <li key={outcome} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                      strokeWidth={2}
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-col gap-2.5">
              <Link
                href={`/admission?course=${course.slug}#enquire`}
                className="flex items-center justify-center rounded-sm bg-navy px-4 py-2.5 text-[13px] font-semibold text-parchment transition-colors hover:bg-navy-soft"
              >
                Enquire for {course.shortName}
              </Link>
              <Link
                href="/prospectus"
                className="flex items-center justify-center rounded-sm border border-rule px-4 py-2.5 text-[13px] font-semibold text-navy transition-colors hover:bg-parchment"
              >
                Open Printable Syllabus Prospectus
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
