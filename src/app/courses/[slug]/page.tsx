import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  Clock,
  GraduationCap,
  IndianRupee,
} from "lucide-react";
import { COURSES, getCourseBySlug } from "@/data/courses";
import { INSTITUTE } from "@/data/institute";
import { EnquiryForm } from "@/components/EnquiryForm";

export async function generateStaticParams() {
  return COURSES.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) return {};
  return {
    title: `${course.name} Course in Bhubaneswar`,
    description: `${course.summary} Duration: ${course.duration}. Eligibility: ${course.eligibility}. Total fee: ${course.totalFee} (₹5,000 admission fee + ₹20,000 course fee).`,
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) notFound();

  const otherCourses = COURSES.filter((c) => c.slug !== course.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.name,
    courseCode: course.code,
    description: course.overview,
    timeRequired: "P1Y",
    provider: {
      "@type": "EducationalOrganization",
      name: INSTITUTE.name,
      address: INSTITUTE.address.full,
    },
    offers: {
      "@type": "Offer",
      price: INSTITUTE.fees.totalInclusive,
      priceCurrency: "INR",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Course Header */}
      <section className="border-b border-rule bg-parchment">
        <div className="mx-auto max-w-6xl px-5 py-10 md:px-6 md:py-16">
          <Link
            href="/#courses"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-ink-muted transition-colors hover:text-navy"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
            All Programmes
          </Link>

          <div className="mt-6 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-[12px] uppercase tracking-[0.14em] text-gold">
                Programme {course.index} · {course.code}
              </p>
              <h1 className="mt-2 font-serif text-[38px] font-semibold leading-[1.08] text-navy md:text-[52px]">
                {course.name}
              </h1>
              <p className="mt-2 text-[17px] font-medium text-clinical">
                {course.subtitle}
              </p>
              <p className="mt-5 max-w-2xl text-[16px] leading-[1.7] text-ink-muted">
                {course.overview}
              </p>

              {/* Key Specs Bar */}
              <dl className="mt-8 grid grid-cols-3 gap-4 border-y border-rule py-5 tabular-nums">
                <div>
                  <dt className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                    <Clock className="h-3.5 w-3.5" strokeWidth={1.7} />
                    Duration
                  </dt>
                  <dd className="mt-1 font-serif text-[20px] font-semibold text-navy sm:text-[22px]">
                    1 Year
                  </dd>
                </div>
                <div>
                  <dt className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                    <IndianRupee className="h-3.5 w-3.5" strokeWidth={1.7} />
                    Total Fee
                  </dt>
                  <dd className="mt-1 font-serif text-[20px] font-semibold text-navy sm:text-[22px]">
                    ₹25,000
                  </dd>
                </div>
                <div>
                  <dt className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                    <GraduationCap className="h-3.5 w-3.5" strokeWidth={1.7} />
                    Eligibility
                  </dt>
                  <dd className="mt-1 font-serif text-[20px] font-semibold text-navy sm:text-[22px]">
                    10th / +2
                  </dd>
                </div>
              </dl>

              <p className="mt-3 text-[12px] text-ink-muted">
                {INSTITUTE.fees.note}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-rule bg-stone">
                <Image
                  src={course.image}
                  alt={course.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="editorial-photo object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Enquiry Sidebar */}
      <section id="syllabus" className="bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-14 md:px-6 md:py-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Detailed Syllabus */}
            <div className="space-y-14 lg:col-span-7">
              {/* Theory Units */}
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                  Part A · Theory Syllabus
                </p>
                <h2 className="mt-1 font-serif text-[30px] font-semibold text-navy">
                  Core Theory Units ({course.theoryUnits.length})
                </h2>

                <div className="mt-6 space-y-6">
                  {course.theoryUnits.map((unit) => (
                    <div
                      key={unit.number}
                      className="rounded-sm border border-rule bg-parchment/60 p-5 md:p-6"
                    >
                      <h3 className="font-serif text-[21px] font-semibold text-navy">
                        <span className="mr-2 font-mono text-[13px] text-gold">
                          Unit {String(unit.number).padStart(2, "0")}
                        </span>
                        {unit.title}
                      </h3>
                      <ol className="mt-3 grid grid-cols-1 gap-x-6 gap-y-1.5 text-[14px] text-ink-muted sm:grid-cols-2">
                        {unit.topics.map((topic, i) => (
                          <li key={topic} className="flex gap-2">
                            <span className="w-5 shrink-0 font-mono text-[12px] text-clinical tabular-nums">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  ))}
                </div>
              </div>

              {/* Practical Table */}
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                  Part B · Applied Training
                </p>
                <h2 className="mt-1 font-serif text-[30px] font-semibold text-navy">
                  Practical Modules &amp; Lab Skills
                </h2>
                <div className="mt-5 overflow-hidden rounded-sm border border-rule">
                  <table className="w-full border-collapse text-left text-[14px]">
                    <thead className="bg-parchment text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                      <tr>
                        <th className="px-4 py-3">Module</th>
                        <th className="px-4 py-3">Training Focus</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-rule">
                      {course.practicalTable.map((row) => (
                        <tr key={row.topic}>
                          <td className="w-40 px-4 py-3.5 align-top font-semibold text-navy">
                            {row.topic}
                          </td>
                          <td className="px-4 py-3.5 text-ink-muted">
                            {row.detail}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <h3 className="mt-7 font-serif text-[22px] font-semibold text-navy">
                  Additional Practical Competencies
                </h3>
                <ul className="mt-3 grid grid-cols-1 gap-2.5 text-[14px] text-ink-muted sm:grid-cols-2">
                  {course.additionalSkills.map((skill) => (
                    <li key={skill} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                        strokeWidth={2}
                      />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Work Settings & Outcomes */}
              <div className="grid grid-cols-1 gap-8 border-t border-rule pt-10 sm:grid-cols-2">
                <div>
                  <h3 className="font-serif text-[22px] font-semibold text-navy">
                    Completion Skills
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-[14px] text-ink-muted">
                    {course.completionOutcomes.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-clinical"
                          strokeWidth={2}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-serif text-[22px] font-semibold text-navy">
                    Typical Support Settings
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-[14px] text-ink-muted">
                    {course.workSettings.map((setting) => (
                      <li key={setting} className="flex items-start gap-2">
                        <Building2
                          className="mt-0.5 h-4 w-4 shrink-0 text-clinical"
                          strokeWidth={1.7}
                        />
                        <span>{setting}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Scope Note */}
              <div className="flex items-start gap-3 rounded-sm border border-gold/40 bg-gold-tint p-5 text-[13px] leading-relaxed text-ink">
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                  strokeWidth={2}
                />
                <p>
                  <strong className="font-semibold text-navy">
                    Scope of Practice Note:
                  </strong>{" "}
                  {course.scopeNote}
                </p>
              </div>
            </div>

            {/* Sticky Course Enquiry Form */}
            <aside className="lg:col-span-5">
              <div className="lg:sticky lg:top-32">
                <EnquiryForm
                  defaultCourseSlug={course.slug}
                  sourceLabel={`course-${course.slug}`}
                />
                <div className="mt-4 flex justify-between text-[13px]">
                  <Link
                    href="/prospectus"
                    className="font-medium text-clinical underline underline-offset-4 hover:text-navy"
                  >
                    Printable Prospectus
                  </Link>
                  <Link
                    href="/admission/form"
                    className="font-medium text-clinical underline underline-offset-4 hover:text-navy"
                  >
                    Blank Admission Form
                  </Link>
                </div>
              </div>
            </aside>
          </div>

          {/* Explore Other Programmes */}
          <div className="mt-20 border-t border-rule pt-12">
            <h2 className="font-serif text-[26px] font-semibold text-navy">
              Other Programmes at IPS
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {otherCourses.map((other) => (
                <Link
                  key={other.slug}
                  href={`/courses/${other.slug}`}
                  className="group flex items-start justify-between gap-4 rounded-sm border border-rule bg-parchment p-6 transition-colors hover:border-navy"
                >
                  <div>
                    <span className="font-mono text-[11px] text-gold">
                      {other.index} · {other.code}
                    </span>
                    <h3 className="mt-1 font-serif text-[22px] font-semibold text-navy group-hover:text-clinical">
                      {other.name}
                    </h3>
                    <p className="mt-1 text-[13px] text-ink-muted">
                      {other.duration} · {other.totalFee} total
                    </p>
                  </div>
                  <ArrowRight
                    className="mt-2 h-5 w-5 shrink-0 text-navy transition-transform group-hover:translate-x-1"
                    strokeWidth={1.6}
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
