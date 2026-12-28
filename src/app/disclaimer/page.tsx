import type { Metadata } from "next";
import { INSTITUTE } from "@/data/institute";

export const metadata: Metadata = {
  title: "Academic Disclaimer & Scope Disclosure",
  description: `Important academic, affiliation, fee, and scope-of-practice disclosures for ${INSTITUTE.name}.`,
};

export default function DisclaimerPage() {
  return (
    <div className="bg-surface">
      <article className="mx-auto max-w-3xl px-5 py-14 md:px-6 md:py-20">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
          Transparency Notice
        </p>
        <h1 className="mt-2 font-serif text-[36px] font-semibold leading-tight text-navy md:text-[44px]">
          Academic Disclaimer
        </h1>

        <div className="mt-10 space-y-8 text-[15px] leading-[1.75] text-ink-muted">
          <section>
            <h2 className="font-serif text-[23px] font-semibold text-navy">
              Curriculum &amp; Proposed Teaching Plan
            </h2>
            <p className="mt-2">
              The theory units, practical modules, 12-month schedule, and
              evaluation percentages shown on this website reflect the
              institute&rsquo;s proposed foundational teaching plan. Final
              syllabi, attendance criteria, pass marks, and examination rules
              are subject to confirmation by the institute and any applicable
              awarding body.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-[23px] font-semibold text-navy">
              Awarding Body, Recognition &amp; Licensure
            </h2>
            <p className="mt-2">
              Prospective students and parents are encouraged to verify exact
              certification titles, awarding-body documentation, and approval
              status directly with the Admissions Desk prior to admission.
              Completion of a 1-year foundational or assistant-level course{" "}
              <strong className="text-ink">
                does not grant a licence for independent nursing, physiotherapy,
                medical diagnosis, prescribing medicines, or independent
                pathology laboratory practice.
              </strong>
            </p>
          </section>

          <section>
            <h2 className="font-serif text-[23px] font-semibold text-navy">
              Fees &amp; Clinical Training
            </h2>
            <p className="mt-2">
              The published total fee is {INSTITUTE.fees.totalFormatted} per
              course ({INSTITUTE.fees.admissionFormatted} admission fee +{" "}
              {INSTITUTE.fees.tuitionBalanceFormatted} course fee). Hospital,
              diagnostic laboratory, or rehabilitation clinical exposure is
              provided only where formally arranged.
              Installment terms, refund policies, and any separate examination
              charges must be confirmed in writing at the time of admission.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-[23px] font-semibold text-navy">
              Enquiry vs. Formal Admission
            </h2>
            <p className="mt-2">
              Submitting an enquiry through this website does not constitute
              formal admission or guarantee seat allotment. Admission is
              finalised solely after in-person verification of original
              documents and receipt of the official admission fee at{" "}
              {INSTITUTE.address.full}.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
