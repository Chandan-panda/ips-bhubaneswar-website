import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { INSTITUTE } from "@/data/institute";
import { PrintButton } from "@/components/PrintButton";

export const metadata: Metadata = {
  title: "Printable Admission Form",
  description:
    "Official printable blank admission form for Institute of Paramedical Science, Baramunda, Bhubaneswar.",
};

export default function PrintableAdmissionFormPage() {
  return (
    <div className="bg-stone py-8 md:py-12">
      <div className="mx-auto max-w-[820px] px-4">
        {/* Controls (hidden during print) */}
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/admission"
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-navy hover:text-clinical"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.7} />
            Back to Admissions
          </Link>
          <PrintButton label="Print / Save Blank Form (A4 PDF)" />
        </div>

        {/* Printable A4 Sheet */}
        <div className="print-sheet border-2 border-navy bg-white p-6 text-ink shadow-sm md:p-10">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b-2 border-navy pb-5">
            <div className="flex items-center gap-4">
              <div className="relative h-20 w-20 shrink-0">
                <Image
                  src="/images/ips-logo.png"
                  alt="IPS Logo"
                  fill
                  sizes="80px"
                  className="object-contain"
                />
              </div>
              <div>
                <h1 className="font-serif text-[22px] font-bold uppercase leading-tight text-navy md:text-[26px]">
                  {INSTITUTE.name}
                </h1>
                <p className="mt-1 text-[12px] font-medium text-ink">
                  {INSTITUTE.address.full}
                </p>
                <p className="mt-0.5 text-[12px] font-semibold text-navy tabular-nums">
                  Phone / WhatsApp: {INSTITUTE.phoneDisplay} · Email:{" "}
                  {INSTITUTE.email}
                </p>
                <p className="mt-1 text-[11px] font-medium text-ink-muted">
                  Run by: {INSTITUTE.trustName}
                </p>
              </div>
            </div>

            <div className="flex h-28 w-24 shrink-0 flex-col items-center justify-center border border-dashed border-navy/70 bg-parchment/40 p-2 text-center text-[10px] text-ink-muted">
              Affix Recent
              <br />
              Passport Size
              <br />
              Photograph
            </div>
          </div>

          <div className="my-4 bg-navy py-1.5 text-center text-[13px] font-bold uppercase tracking-[0.2em] text-white">
            Admission Form · 1-Year Programmes
          </div>

          {/* Form Meta */}
          <div className="grid grid-cols-2 gap-6 text-[13px]">
            <div className="flex items-end gap-2">
              <span className="font-semibold text-navy">Form No.:</span>
              <span className="flex-1 border-b border-navy/50 pb-1" />
            </div>
            <div className="flex items-end gap-2">
              <span className="font-semibold text-navy">Date:</span>
              <span className="flex-1 border-b border-navy/50 pb-1" />
            </div>
          </div>

          {/* Personal Details */}
          <div className="mt-5 space-y-3.5 text-[13px]">
            {[
              "Student Name",
              "Father's Name",
              "Mother's Name",
              "Email Address",
              "Aadhaar No. (Offline verification only)",
              "Postal Address",
            ].map((field) => (
              <div key={field} className="flex items-end gap-3">
                <span className="w-48 shrink-0 font-semibold text-navy">
                  {field}:
                </span>
                <span className="flex-1 border-b border-navy/50 pb-1" />
              </div>
            ))}

            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-end gap-3">
                <span className="w-28 shrink-0 font-semibold text-navy">
                  Date of Birth:
                </span>
                <span className="flex-1 border-b border-navy/50 pb-1" />
              </div>
              <div className="flex items-center gap-4">
                <span className="font-semibold text-navy">Gender:</span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-3.5 w-3.5 border border-navy" />{" "}
                  Male
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-3.5 w-3.5 border border-navy" />{" "}
                  Female
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-3.5 w-3.5 border border-navy" />{" "}
                  Other
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-end gap-3">
                <span className="w-28 shrink-0 font-semibold text-navy">
                  Mobile No.:
                </span>
                <span className="flex-1 border-b border-navy/50 pb-1" />
              </div>
              <div className="flex items-end gap-3">
                <span className="w-28 shrink-0 font-semibold text-navy">
                  WhatsApp No.:
                </span>
                <span className="flex-1 border-b border-navy/50 pb-1" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="flex items-end gap-3">
                <span className="w-28 shrink-0 font-semibold text-navy">
                  PIN Code:
                </span>
                <span className="flex-1 border-b border-navy/50 pb-1" />
              </div>
              <div className="flex items-end gap-3">
                <span className="w-28 shrink-0 font-semibold text-navy">
                  District:
                </span>
                <span className="flex-1 border-b border-navy/50 pb-1" />
              </div>
            </div>
          </div>

          {/* Qualification Table */}
          <h2 className="mt-6 bg-stone px-3 py-1.5 text-[12px] font-bold uppercase tracking-[0.12em] text-navy">
            Educational Qualification
          </h2>
          <table className="w-full border-collapse border border-navy/40 text-[12px]">
            <thead>
              <tr className="bg-parchment text-left text-navy">
                <th className="border border-navy/40 px-3 py-2">Examination</th>
                <th className="border border-navy/40 px-3 py-2">
                  Board / Council
                </th>
                <th className="border border-navy/40 px-3 py-2">
                  Year of Passing
                </th>
                <th className="border border-navy/40 px-3 py-2">
                  Percentage (%)
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-navy/40 px-3 py-3 font-medium">
                  [ ] 10th
                </td>
                <td className="border border-navy/40 px-3 py-3" />
                <td className="border border-navy/40 px-3 py-3" />
                <td className="border border-navy/40 px-3 py-3" />
              </tr>
              <tr>
                <td className="border border-navy/40 px-3 py-3 font-medium">
                  [ ] +2 (12th)
                </td>
                <td className="border border-navy/40 px-3 py-3" />
                <td className="border border-navy/40 px-3 py-3" />
                <td className="border border-navy/40 px-3 py-3" />
              </tr>
            </tbody>
          </table>

          {/* Course & Fee Details */}
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="border border-navy/40 p-3.5">
              <h2 className="border-b border-navy/30 pb-1.5 text-[12px] font-bold uppercase tracking-[0.1em] text-navy">
                Course Applied (Tick One)
              </h2>
              <ul className="mt-2.5 space-y-2 text-[13px] font-medium">
                <li className="flex items-center gap-2">
                  <span className="inline-block h-3.5 w-3.5 border border-navy" />
                  Medical Lab (MLT)
                </li>
                <li className="flex items-center gap-2">
                  <span className="inline-block h-3.5 w-3.5 border border-navy" />
                  Physiotherapy
                </li>
                <li className="flex items-center gap-2">
                  <span className="inline-block h-3.5 w-3.5 border border-navy" />
                  Nursing (GDA)
                </li>
              </ul>
              <p className="mt-2 text-[11px] text-ink-muted">
                Duration: 1 Year each
              </p>
            </div>

            <div className="border border-navy/40 p-3.5">
              <h2 className="border-b border-navy/30 pb-1.5 text-[12px] font-bold uppercase tracking-[0.1em] text-navy">
                Fee Details
              </h2>
              <div className="mt-2.5 space-y-1.5 text-[13px] tabular-nums">
                <div className="flex justify-between">
                  <span>Admission Fee:</span>
                  <strong className="text-navy">Rs. 5,000</strong>
                </div>
                <div className="flex justify-between">
                  <span>Balance Course Fee:</span>
                  <strong className="text-navy">Rs. 15,000</strong>
                </div>
                <div className="flex justify-between border-t border-navy/30 pt-1.5 font-bold text-navy">
                  <span>Total Fee (Inclusive):</span>
                  <span>Rs. 20,000</span>
                </div>
              </div>
              <p className="mt-2 text-[11px] text-ink-muted">
                Inclusive of ₹5,000 admission fee.
              </p>
            </div>
          </div>

          {/* Documents Attached */}
          <h2 className="mt-5 bg-stone px-3 py-1.5 text-[12px] font-bold uppercase tracking-[0.12em] text-navy">
            Documents Attached (Please Tick)
          </h2>
          <div className="grid grid-cols-2 gap-x-6 gap-y-2 border border-navy/40 p-3.5 text-[12px]">
            <span>[ ] 10th Certificate / Marksheet</span>
            <span>[ ] +2 Certificate / Marksheet</span>
            <span>[ ] Aadhaar Card (Photocopy)</span>
            <span>[ ] Passport Size Photo (2 Nos.)</span>
            <span>[ ] Caste Certificate (if applicable)</span>
            <span>[ ] Any Other: ___________________</span>
          </div>

          {/* Declaration & Signatures */}
          <p className="mt-4 text-[10px] leading-relaxed text-ink-muted">
            Declaration: I hereby certify that the information given above is
            true to the best of my knowledge. I understand the course duration,
            fee terms, and scope of the programme as explained by the
            Admissions Desk.
          </p>

          <div className="mt-8 grid grid-cols-12 items-end gap-6 text-[12px]">
            <div className="col-span-4 border-t border-navy pt-1.5 text-center font-semibold text-navy">
              Student Signature
            </div>
            <div className="col-span-4 border-t border-navy pt-1.5 text-center font-semibold text-navy">
              Parent / Guardian Signature
            </div>
            <div className="col-span-4 border border-navy/50 bg-parchment/40 p-2.5 text-[11px]">
              <p className="font-bold uppercase tracking-wider text-navy">
                For Office Use Only
              </p>
              <p className="mt-1">Received By: ____________</p>
              <p className="mt-1">Receipt No.: ____________</p>
              <p className="mt-1">Course Allotted: ________</p>
              <p className="mt-1">Date: _________________</p>
            </div>
          </div>

          <p className="mt-5 border-t border-navy/30 pt-2 text-center text-[11px] font-semibold text-navy">
            Run by: {INSTITUTE.trustName}
          </p>
        </div>
      </div>
    </div>
  );
}
