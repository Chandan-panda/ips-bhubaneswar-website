import type { Metadata } from "next";
import { INSTITUTE } from "@/data/institute";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${INSTITUTE.name} handles student enquiry data in line with India's DPDP principles.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-surface">
      <article className="mx-auto max-w-3xl px-5 py-14 md:px-6 md:py-20">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
          Data Safety &amp; Privacy
        </p>
        <h1 className="mt-2 font-serif text-[36px] font-semibold leading-tight text-navy md:text-[44px]">
          Privacy Policy
        </h1>
        <p className="mt-3 text-[13px] text-ink-muted">
          Effective date: December 2026 · Operated by {INSTITUTE.trustName}
        </p>

        <div className="mt-10 space-y-8 text-[15px] leading-[1.75] text-ink-muted">
          <section>
            <h2 className="font-serif text-[23px] font-semibold text-navy">
              1. Information We Collect Online
            </h2>
            <p className="mt-2">
              When you submit an admission enquiry on this website, we collect
              only the minimum information needed to respond to your request:
              your name, mobile/WhatsApp number, preferred course, last
              qualification, optional email address, city/district, and any
              question you choose to write. We also record basic campaign
              attribution parameters (such as referring source) and a one-way
              cryptographic hash of your network address strictly to prevent
              automated spam.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-[23px] font-semibold text-navy">
              2. Documents We Never Collect Online
            </h2>
            <p className="mt-2">
              For your protection under the principles of the Digital Personal
              Data Protection Act, 2023 (DPDP Act), we do{" "}
              <strong className="text-ink">not</strong> request Aadhaar numbers,
              caste certificates, date of birth, parent IDs, or scanned
              marksheets through our public website form. Formal admission
              verification happens strictly in person at our Baramunda office.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-[23px] font-semibold text-navy">
              3. How We Use Your Enquiry Data
            </h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>
                To contact you by phone or WhatsApp regarding the programme you
                asked about.
              </li>
              <li>
                To share syllabus details, fee schedules, batch timings, and
                campus visit directions.
              </li>
              <li>
                To maintain an internal admissions desk follow-up log. We never
                sell, rent, or trade student contact details with third-party
                brokers.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-[23px] font-semibold text-navy">
              4. Storage, Access &amp; Deletion Requests
            </h2>
            <p className="mt-2">
              Enquiry records are stored securely in an access-controlled
              database restricted solely to authorised admissions staff. You may
              request access to, correction of, or deletion of your enquiry
              details at any time by emailing{" "}
              <a
                href={`mailto:${INSTITUTE.email}`}
                className="font-medium text-clinical underline underline-offset-2"
              >
                {INSTITUTE.email}
              </a>{" "}
              or calling {INSTITUTE.phoneDisplay}.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
