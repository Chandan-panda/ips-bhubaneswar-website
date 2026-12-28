import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  FileCheck2,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { COURSES } from "@/data/courses";
import { SITE_ASSETS } from "@/data/assets";
import { buildWhatsAppUrl, INSTITUTE } from "@/data/institute";
import { EnquiryForm } from "@/components/EnquiryForm";
import { SyllabusExplorer } from "@/components/SyllabusExplorer";
import { FaqAccordion } from "@/components/FaqAccordion";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["EducationalOrganization", "LocalBusiness"],
        name: INSTITUTE.name,
        alternateName: INSTITUTE.shortName,
        description:
          "1-year foundational paramedical training institute in Baramunda, Bhubaneswar offering Medical Laboratory Technology, Physiotherapy, and Nursing (GDA).",
        telephone: `+${INSTITUTE.phoneDigits}`,
        email: INSTITUTE.email,
        parentOrganization: {
          "@type": "Organization",
          name: INSTITUTE.trustName,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: INSTITUTE.address.line1,
          addressLocality: INSTITUTE.address.city,
          addressRegion: INSTITUTE.address.state,
          postalCode: INSTITUTE.address.pin,
          addressCountry: "IN",
        },
      },
      ...COURSES.map((c) => ({
        "@type": "Course",
        name: c.name,
        courseCode: c.code,
        description: c.summary,
        timeRequired: "P1Y",
        provider: {
          "@type": "EducationalOrganization",
          name: INSTITUTE.name,
        },
        offers: {
          "@type": "Offer",
          price: INSTITUTE.fees.totalInclusive,
          priceCurrency: "INR",
          category: "Tuition",
        },
      })),
      {
        "@type": "FAQPage",
        mainEntity: INSTITUTE.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. Asymmetric Editorial Hero */}
      <section className="border-b border-rule bg-parchment">
        <div className="mx-auto max-w-6xl px-5 py-12 md:px-6 md:py-20 lg:py-24">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Editorial Headline Column */}
            <div className="animate-editorial-in lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 border-l-2 border-gold pl-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-crimson" />
                {INSTITUTE.sessionLabel}
              </div>

              <h1 className="mt-5 font-serif text-[40px] font-semibold leading-[1.06] tracking-[-0.025em] text-navy sm:text-[52px] lg:text-[62px]">
                Job Oriented Practical training for a{" "}
                <em className="font-normal italic text-clinical">
                  healthier tomorrow.
                </em>
              </h1>

              <p className="mt-6 max-w-xl text-[16px] leading-[1.7] text-ink-muted sm:text-[18px]">
                Structured 1-year foundational courses in{" "}
                <strong className="font-semibold text-ink">
                  Medical Laboratory Technology
                </strong>
                ,{" "}
                <strong className="font-semibold text-ink">
                  Physiotherapy
                </strong>
                , and{" "}
                <strong className="font-semibold text-ink">
                  Nursing (GDA)
                </strong>{" "}
                — delivered in Bhubaneswar under{" "}
                {INSTITUTE.trustName}.
              </p>

              {/* Editorial Key Figures Row (Clean Hairline Rules, No Pill Soup) */}
              <dl className="mt-9 grid max-w-xl grid-cols-3 divide-x divide-rule border-y border-rule py-4">
                <div className="pr-4">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                    Duration
                  </dt>
                  <dd className="mt-1 font-serif text-[22px] font-semibold text-navy tabular-nums sm:text-[26px]">
                    1 Year
                  </dd>
                </div>
                <div className="px-4">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                    Total Fee
                  </dt>
                  <dd className="mt-1 font-serif text-[22px] font-semibold text-navy tabular-nums sm:text-[26px]">
                    ₹25,000
                  </dd>
                </div>
                <div className="pl-4">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-muted">
                    Eligibility
                  </dt>
                  <dd className="mt-1 font-serif text-[22px] font-semibold text-navy sm:text-[26px]">
                    10th / +2
                  </dd>
                </div>
              </dl>

              <p className="mt-3 text-[12px] text-ink-muted">
                ₹5,000 admission fee + ₹20,000 course fee (₹25,000 total per
                course).
              </p>

              {/* Primary CTAs */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/admission#enquire"
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-navy px-6 py-3.5 text-[14px] font-semibold text-parchment transition-colors hover:bg-navy-soft"
                >
                  Apply / Request Callback
                  <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
                </Link>
                <a
                  href="#courses"
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-rule-strong bg-surface px-6 py-3.5 text-[14px] font-semibold text-navy transition-colors hover:bg-stone"
                >
                  Explore 3 Programmes
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-2 py-2 text-[14px] font-semibold text-whatsapp hover:underline"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
                  WhatsApp Desk
                </a>
              </div>
            </div>

            {/* Framed Editorial Visual + Quick Lead Callback */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-sm border border-rule bg-surface">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-stone">
                  <Image
                    src={SITE_ASSETS.heroImage.src}
                    alt={SITE_ASSETS.heroImage.alt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="editorial-photo object-cover"
                  />
                </div>
                <div className="border-t border-rule p-5 md:p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
                    Admissions Callback · Free
                  </p>
                  <h2 className="mt-1 font-serif text-[22px] font-semibold text-navy">
                    Speak with our Admissions Desk
                  </h2>
                  <div className="mt-4">
                    <EnquiryForm compact sourceLabel="hero-callback" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Three Programmes — Editorial Numbered Index (Asymmetric, Not Cookie-Cutter Cards) */}
      <section id="courses" className="border-b border-rule bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-6 md:py-24">
          <div className="grid grid-cols-1 gap-6 border-b border-rule pb-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                Academic Programmes
              </p>
              <h2 className="mt-2 font-serif text-[34px] font-semibold leading-tight text-navy md:text-[44px]">
                Three Focused Pathways in Healthcare
              </h2>
            </div>
            <p className="text-[15px] leading-relaxed text-ink-muted lg:col-span-5">
              Each course runs for 12 months with structured theory units,
              practical demonstrations, skill records, and supervised clinical
              or laboratory exposure where formally arranged.
            </p>
          </div>

          <div className="divide-y divide-rule">
            {COURSES.map((course, idx) => (
              <article
                key={course.slug}
                className="group grid grid-cols-1 items-center gap-7 py-10 lg:grid-cols-12 lg:gap-10"
              >
                {/* Image column alternates cleanly on desktop */}
                <div
                  className={`relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-rule bg-stone lg:col-span-4 ${
                    idx === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={course.image}
                    alt={course.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="editorial-photo object-cover"
                  />
                </div>

                {/* Editorial text column */}
                <div
                  className={`lg:col-span-8 ${idx === 1 ? "lg:order-1" : ""}`}
                >
                  <div className="flex flex-wrap items-center gap-3 text-[12px] font-medium text-ink-muted">
                    <span className="font-mono font-medium text-gold">
                      {course.index}
                    </span>
                    <span className="font-mono text-rule-strong">/</span>
                    <span className="font-mono uppercase tracking-wider">
                      {course.code}
                    </span>
                    <span className="font-mono text-rule-strong">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" strokeWidth={1.6} />
                      {course.duration}
                    </span>
                  </div>

                  <h3 className="mt-2 font-serif text-[28px] font-semibold leading-tight text-navy md:text-[32px]">
                    <Link
                      href={`/courses/${course.slug}`}
                      className="transition-colors hover:text-clinical"
                    >
                      {course.name}
                    </Link>
                  </h3>
                  <p className="mt-1 text-[14px] font-medium text-clinical">
                    {course.subtitle}
                  </p>

                  <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-muted">
                    {course.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-rule/80 pt-4">
                    <div className="flex flex-wrap gap-x-6 gap-y-1 text-[13px] text-ink-muted tabular-nums">
                      <span>
                        <strong className="font-semibold text-navy">
                          Fee:
                        </strong>{" "}
                        {course.totalFee} total
                      </span>
                      <span>
                        <strong className="font-semibold text-navy">
                          Eligibility:
                        </strong>{" "}
                        {course.eligibility}
                      </span>
                      <span>
                        <strong className="font-semibold text-navy">
                          Units:
                        </strong>{" "}
                        {course.theoryUnits.length} Theory +{" "}
                        {course.practicalTable.length} Practical
                      </span>
                    </div>

                    <div className="flex items-center gap-5">
                      <Link
                        href={`/courses/${course.slug}`}
                        className="inline-flex items-center gap-1 text-[14px] font-semibold text-navy underline decoration-gold decoration-2 underline-offset-4 transition-colors hover:text-clinical"
                      >
                        Full Curriculum
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.7} />
                      </Link>
                      <Link
                        href={`/admission?course=${course.slug}#enquire`}
                        className="text-[14px] font-semibold text-clinical hover:text-navy"
                      >
                        Enquire
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Institutional Trust & Philosophy (Warm Stone Band) */}
      <section className="border-b border-rule bg-stone">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-6 md:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                Institutional Profile
              </p>
              <h2 className="mt-2 font-serif text-[34px] font-semibold leading-tight text-navy md:text-[42px]">
                Grounded teaching built around patient safety and discipline.
              </h2>
              <p className="mt-5 text-[15px] leading-[1.75] text-ink-muted">
                Operated by{" "}
                <strong className="font-semibold text-navy">
                  {INSTITUTE.trustName}
                </strong>
                , the Institute of Paramedical Science focuses on clear
                foundational education for students stepping into diagnostic
                laboratories, rehabilitation rooms, and hospital wards across
                Odisha.
              </p>

              <dl className="mt-8 space-y-5 border-t border-rule-strong/60 pt-6">
                <div>
                  <dt className="text-[14px] font-semibold text-navy">
                    Structured Theory &amp; Practical Balance
                  </dt>
                  <dd className="mt-1 text-[14px] text-ink-muted">
                    Every course follows a documented 12-month sequence covering
                    anatomy, core subject units, hands-on demonstrations, and
                    skill logbooks.
                  </dd>
                </div>
                <div>
                  <dt className="text-[14px] font-semibold text-navy">
                    Honest Scope &amp; Transparent Fees
                  </dt>
                  <dd className="mt-1 text-[14px] text-ink-muted">
                    One straightforward fee of ₹25,000 per course (₹5,000
                    admission fee + ₹20,000 course fee) — no misleading
                    promises or hidden claims.
                  </dd>
                </div>
                <div>
                  <dt className="text-[14px] font-semibold text-navy">
                    Privacy-First Admissions
                  </dt>
                  <dd className="mt-1 text-[14px] text-ink-muted">
                    Students never upload Aadhaar cards or marksheets online.
                    Document verification happens strictly in person at our
                    Baramunda office.
                  </dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-navy underline decoration-gold decoration-2 underline-offset-4 hover:text-clinical"
                >
                  About the Institute &amp; Trust
                  <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-sm border border-rule-strong/60 bg-surface p-2">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-parchment">
                  <Image
                    src={SITE_ASSETS.campusImage.src}
                    alt={SITE_ASSETS.campusImage.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="editorial-photo object-cover"
                  />
                </div>
                <p className="px-2 pb-1 pt-3 text-[12px] text-ink-muted">
                  {SITE_ASSETS.campusImage.caption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Interactive Syllabus Explorer */}
      <section id="syllabus" className="border-b border-rule bg-parchment">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-6 md:py-24">
          <div className="mb-10 max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
              Proposed Curriculum Overview
            </p>
            <h2 className="mt-2 font-serif text-[34px] font-semibold leading-tight text-navy md:text-[42px]">
              Explore the 12-Month Syllabus
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">
              Switch between programmes to inspect core theory units, practical
              modules, and completion outcomes from our syllabus prospectus.
            </p>
          </div>

          <SyllabusExplorer />
        </div>
      </section>

      {/* 5. Fee Ledger & Required Documents (Official Prospectus Style) */}
      <section className="border-b border-rule bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-6 md:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Fee Structure Table */}
            <div className="lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                Transparent Fee Ledger
              </p>
              <h2 className="mt-2 font-serif text-[32px] font-semibold leading-tight text-navy md:text-[38px]">
                Fee Structure
              </h2>
              <p className="mt-2 text-[14px] text-ink-muted">
                Identical, straightforward fee structure across all three
                1-year courses.
              </p>

              <div className="mt-6 overflow-hidden rounded-sm border border-rule">
                <table className="w-full border-collapse text-left text-[15px]">
                  <thead className="bg-parchment text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                    <tr>
                      <th className="px-5 py-3.5">Fee Component</th>
                      <th className="px-5 py-3.5 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-rule tabular-nums">
                    <tr>
                      <td className="px-5 py-4 text-ink">
                        Admission Fee{" "}
                        <span className="block text-[12px] text-ink-muted">
                          Paid upon confirming your seat in person
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right font-semibold text-navy">
                        {INSTITUTE.fees.admissionFormatted}
                      </td>
                    </tr>
                    <tr>
                      <td className="px-5 py-4 text-ink">
                        Course Fee
                        <span className="block text-[12px] text-ink-muted">
                          1-year theory, practical &amp; guided training fee
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right font-semibold text-navy">
                        {INSTITUTE.fees.tuitionBalanceFormatted}
                      </td>
                    </tr>
                    <tr className="bg-navy text-parchment">
                      <td className="px-5 py-4 font-semibold">
                        Total Payable (Admission + Course)
                      </td>
                      <td className="px-5 py-4 text-right font-serif text-[22px] font-semibold text-gold-bright">
                        {INSTITUTE.fees.totalFormatted}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="mt-4 text-[13px] leading-relaxed text-ink-muted">
                {INSTITUTE.fees.installmentNote}
              </p>
            </div>

            {/* Required Documents & Printable Form */}
            <div className="lg:col-span-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                In-Office Verification
              </p>
              <h2 className="mt-2 font-serif text-[32px] font-semibold leading-tight text-navy md:text-[38px]">
                Documents Needed at Admission
              </h2>
              <p className="mt-2 text-[14px] text-ink-muted">
                Do not upload sensitive documents online. Bring photocopies
                (with originals for verification) to our Baramunda office.
              </p>

              <ul className="mt-6 divide-y divide-rule border-y border-rule">
                {INSTITUTE.documentsRequired.map((doc) => (
                  <li
                    key={doc}
                    className="flex items-start gap-3 py-3.5 text-[14px] text-ink"
                  >
                    <FileCheck2
                      className="mt-0.5 h-4 w-4 shrink-0 text-clinical"
                      strokeWidth={1.7}
                    />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/admission/form"
                  className="inline-flex items-center justify-center gap-2 rounded-sm border border-navy bg-parchment px-5 py-3 text-[13px] font-semibold text-navy transition-colors hover:bg-navy hover:text-parchment"
                >
                  Open Printable Admission Form
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.7} />
                </Link>
                <span className="inline-flex items-center gap-1.5 text-[12px] text-ink-muted">
                  <ShieldCheck className="h-4 w-4 text-clinical" strokeWidth={1.6} />
                  Safe offline verification
                </span>
              </div>
            </div>
          </div>

          {/* 4-Step Admission Timeline */}
          <div className="mt-16 border-t border-rule pt-14">
            <h3 className="font-serif text-[26px] font-semibold text-navy">
              How Admissions Work
            </h3>
            <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {INSTITUTE.admissionSteps.map((item) => (
                <div key={item.step} className="border-t-2 border-gold pt-4">
                  <span className="font-mono text-[12px] font-medium text-clinical">
                    STEP {item.step}
                  </span>
                  <h4 className="mt-2 font-serif text-[20px] font-semibold text-navy">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-[14px] leading-relaxed text-ink-muted">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ + Baramunda Campus Desk */}
      <section className="border-b border-rule bg-parchment">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-6 md:py-24">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                Common Questions
              </p>
              <h2 className="mt-2 mb-6 font-serif text-[32px] font-semibold leading-tight text-navy md:text-[38px]">
                Before You Apply
              </h2>
              <FaqAccordion items={INSTITUTE.faqs} />
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-sm border border-rule bg-navy p-7 text-parchment md:p-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-bright">
                  Visit Our Campus
                </p>
                <h2 className="mt-2 font-serif text-[28px] font-semibold leading-tight text-white">
                  Baramunda, Bhubaneswar
                </h2>
                <p className="mt-4 flex items-start gap-2.5 text-[14px] leading-relaxed text-parchment/85">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold-bright"
                    strokeWidth={1.6}
                  />
                  <span>{INSTITUTE.address.full}</span>
                </p>
                <p className="mt-3 text-[13px] text-parchment/70">
                  {INSTITUTE.officeHours}
                </p>

                <div className="mt-6 space-y-3 border-t border-white/15 pt-6">
                  <a
                    href={`tel:+${INSTITUTE.phoneDigits}`}
                    className="flex items-center justify-center gap-2 rounded-sm bg-gold-bright px-5 py-3 text-[14px] font-semibold text-navy transition-opacity hover:opacity-95 tabular-nums"
                  >
                    <Phone className="h-4 w-4" strokeWidth={1.8} />
                    Call {INSTITUTE.phoneDisplay}
                  </a>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-sm border border-white/25 px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.7} />
                    Message on WhatsApp
                  </a>
                  <a
                    href={INSTITUTE.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block pt-2 text-center text-[13px] font-medium text-gold-bright underline underline-offset-4 hover:text-white"
                  >
                    Open Directions in Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
