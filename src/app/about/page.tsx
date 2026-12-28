import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_ASSETS } from "@/data/assets";
import { INSTITUTE } from "@/data/institute";

export const metadata: Metadata = {
  title: "About the Institute & Parent Trust",
  description:
    "Learn about Institute of Paramedical Science in Baramunda, Bhubaneswar, run by Odisha Teacher's Education and Training Trust.",
};

export default function AboutPage() {
  return (
    <div className="bg-parchment">
      <section className="border-b border-rule bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-12 md:px-6 md:py-20">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
            About IPS Bhubaneswar
          </p>
          <h1 className="mt-2 max-w-3xl font-serif text-[38px] font-semibold leading-[1.08] text-navy md:text-[52px]">
            Preparing disciplined healthcare support professionals for Odisha.
          </h1>
          <p className="mt-5 max-w-2xl text-[16px] leading-[1.75] text-ink-muted">
            The {INSTITUTE.name} operates under the stewardship of{" "}
            <strong className="font-semibold text-navy">
              {INSTITUTE.trustName}
            </strong>
            , offering practical, accessible 1-year foundational programmes in
            diagnostic laboratory support, rehabilitation assistance, and
            bedside general duty patient care.
          </p>
        </div>
      </section>

      <section className="border-b border-rule bg-parchment">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-6 md:py-20">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-sm border border-rule bg-surface p-2">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone">
                  <Image
                    src={SITE_ASSETS.campusImage.src}
                    alt={SITE_ASSETS.campusImage.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="editorial-photo object-cover"
                  />
                </div>
              </div>
              <div className="mt-6 flex items-center gap-4 rounded-sm border border-rule bg-surface p-5">
                <div className="relative h-16 w-16 shrink-0">
                  <Image
                    src="/images/ips-logo.png"
                    alt="IPS Emblem"
                    fill
                    sizes="64px"
                    className="object-contain"
                  />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
                    Institute Motto
                  </p>
                  <p className="mt-0.5 font-serif text-[19px] italic text-navy">
                    &ldquo;{INSTITUTE.tagline}&rdquo;
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-8 lg:col-span-6">
              <div>
                <h2 className="font-serif text-[28px] font-semibold text-navy">
                  Our Educational Approach
                </h2>
                <p className="mt-3 text-[15px] leading-[1.75] text-ink-muted">
                  Healthcare support roles demand accuracy, hygiene discipline,
                  calm communication, and genuine respect for patient dignity.
                  Rather than rushing through textbook theory, our 12-month
                  structure pairs classroom instruction with practical
                  demonstrations, structured skill logbooks, and supervised
                  clinical exposure where formally arranged.
                </p>
              </div>

              <div className="divide-y divide-rule border-y border-rule">
                <div className="py-5">
                  <h3 className="font-serif text-[21px] font-semibold text-navy">
                    01 · Transparent Commitments
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-ink-muted">
                    One clear ₹25,000 fee per course (₹5,000 admission fee +
                    ₹20,000 course fee). We communicate course scope honestly
                    and encourage families to review awarding-body details
                    before enrolment.
                  </p>
                </div>
                <div className="py-5">
                  <h3 className="font-serif text-[21px] font-semibold text-navy">
                    02 · Safety &amp; Ethics First
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-ink-muted">
                    Every learner — whether in MLT, Physiotherapy, or GDA — is
                    trained on hand hygiene, PPE usage, biomedical waste
                    segregation, and patient confidentiality from day one.
                  </p>
                </div>
                <div className="py-5">
                  <h3 className="font-serif text-[21px] font-semibold text-navy">
                    03 · Accessible Location in Bhubaneswar
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-ink-muted">
                    Located at {INSTITUTE.address.full}, well connected for
                    students commuting from across Khordha, Cuttack, Puri, and
                    neighbouring districts.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/admission#enquire"
                  className="inline-flex items-center gap-2 rounded-sm bg-navy px-6 py-3 text-[14px] font-semibold text-parchment hover:bg-navy-soft"
                >
                  Request Counselling Call
                  <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
                </Link>
                <Link
                  href="/prospectus"
                  className="inline-flex items-center gap-2 rounded-sm border border-rule-strong bg-surface px-6 py-3 text-[14px] font-semibold text-navy hover:bg-stone"
                >
                  View Syllabus Prospectus
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
