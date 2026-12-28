"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  CheckCircle2,
  Loader2,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { COURSES } from "@/data/courses";
import { buildWhatsAppUrl, INSTITUTE } from "@/data/institute";
import {
  CONTACT_MODES,
  QUALIFICATIONS,
  type EnquiryInput,
} from "@/lib/validation";

interface EnquiryFormProps {
  defaultCourseSlug?: EnquiryInput["courseSlug"];
  compact?: boolean;
  sourceLabel?: string;
}

interface SubmitSuccess {
  referenceCode: string;
  courseName: string;
  fullName: string;
  phone: string;
  qualification: string;
  fallbackOnly?: boolean;
}

export function EnquiryForm({
  defaultCourseSlug = "medical-laboratory-technology",
  compact = false,
  sourceLabel,
}: EnquiryFormProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [courseSlug, setCourseSlug] =
    useState<EnquiryInput["courseSlug"]>(defaultCourseSlug);
  const [lastQualification, setLastQualification] =
    useState<EnquiryInput["lastQualification"]>("+2 (12th) Pass");
  const [cityOrDistrict, setCityOrDistrict] = useState("");
  const [preferredContact, setPreferredContact] =
    useState<EnquiryInput["preferredContact"]>("phone");
  const [message, setMessage] = useState("");
  const [consentAccepted, setConsentAccepted] = useState(true);
  const [website, setWebsite] = useState(""); // honeypot

  const [utm, setUtm] = useState({
    utmSource: sourceLabel ?? "",
    utmMedium: "",
    utmCampaign: "",
    landingPage: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState<SubmitSuccess | null>(null);

  useEffect(() => {
    setCourseSlug(defaultCourseSlug);
  }, [defaultCourseSlug]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    setUtm({
      utmSource: params.get("utm_source") || sourceLabel || "direct",
      utmMedium: params.get("utm_medium") || "",
      utmCampaign: params.get("utm_campaign") || "",
      landingPage: window.location.pathname,
    });
  }, [sourceLabel]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setServerError(null);
    setFieldErrors({});
    setSubmitting(true);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          email,
          courseSlug,
          lastQualification,
          cityOrDistrict,
          preferredContact,
          message,
          consentAccepted,
          website,
          ...utm,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data?.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        if (data?.code === "BACKEND_NOT_CONFIGURED") {
          const courseName =
            COURSES.find((c) => c.slug === courseSlug)?.name ?? courseSlug;
          setSuccess({
            referenceCode: "WHATSAPP-HANDOFF",
            courseName,
            fullName,
            phone,
            qualification: lastQualification,
            fallbackOnly: true,
          });
          return;
        }
        setServerError(
          data?.error ?? "Unable to submit your enquiry. Please try again."
        );
        return;
      }

      setSuccess({
        referenceCode: data.referenceCode,
        courseName:
          data.courseName ??
          COURSES.find((c) => c.slug === courseSlug)?.name ??
          courseSlug,
        fullName,
        phone,
        qualification: lastQualification,
      });
    } catch {
      setServerError(
        "Network error. Please check your connection or message us directly on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    const waText = success.fallbackOnly
      ? `Hello IPS Admissions Desk, my name is ${success.fullName} (${success.phone}). Qualification: ${success.qualification}. I would like to enquire about the 1-year ${success.courseName} course.`
      : `Hello IPS Admissions Desk, I submitted an online enquiry (Ref: ${success.referenceCode}) for ${success.courseName}. Name: ${success.fullName}, Mobile: ${success.phone}, Qualification: ${success.qualification}.`;

    return (
      <div className="rounded-sm border border-rule bg-surface p-6 md:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2
            className="mt-0.5 h-6 w-6 shrink-0 text-whatsapp"
            strokeWidth={1.7}
          />
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-whatsapp">
              {success.fallbackOnly ? "Ready to Send" : "Enquiry Received"}
            </p>
            <h3 className="mt-1 font-serif text-[26px] font-semibold leading-tight text-navy">
              Thank you, {success.fullName}.
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-ink-muted">
              {success.fallbackOnly
                ? "Our online database is completing final setup. Tap the button below to send your enquiry straight to our Admissions Desk on WhatsApp — we respond promptly during office hours."
                : `Your enquiry for ${success.courseName} has been recorded with our Baramunda admissions desk. We will contact you shortly on +91 ${success.phone.replace(/\D/g, "").slice(-10)}.`}
            </p>
            {!success.fallbackOnly && (
              <div className="mt-4 inline-flex items-center gap-2 rounded-sm border border-rule bg-parchment px-3.5 py-2 font-mono text-[13px] font-medium text-navy">
                <span className="text-ink-muted">Ref ID:</span>
                <span>{success.referenceCode}</span>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={buildWhatsAppUrl(waText)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-sm bg-whatsapp px-5 py-3 text-[14px] font-semibold text-white transition-opacity hover:opacity-95"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
            Continue on WhatsApp
          </a>
          <a
            href={`tel:+${INSTITUTE.phoneDigits}`}
            className="inline-flex items-center justify-center gap-2 rounded-sm border border-rule bg-parchment px-5 py-3 text-[14px] font-semibold text-navy hover:bg-stone"
          >
            <Phone className="h-4 w-4" strokeWidth={1.7} />
            Call {INSTITUTE.phoneDisplay}
          </a>
        </div>

        <button
          type="button"
          onClick={() => {
            setSuccess(null);
            setFullName("");
            setPhone("");
            setMessage("");
          }}
          className="mt-5 text-[13px] font-medium text-clinical underline underline-offset-4 hover:text-navy"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={
        compact
          ? "space-y-4"
          : "rounded-sm border border-rule bg-surface p-6 md:p-9"
      }
    >
      {!compact && (
        <div className="mb-7 border-b border-rule pb-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
            Free Callback &amp; Counselling
          </p>
          <h3 className="mt-1.5 font-serif text-[28px] font-semibold text-navy">
            Admission Enquiry
          </h3>
          <p className="mt-1.5 text-[14px] text-ink-muted">
            Takes under 60 seconds. No payment or document upload required
            online.
          </p>
        </div>
      )}

      {/* Honeypot (hidden from users & screen readers) */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="ips-website-field">Website</label>
        <input
          id="ips-website-field"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div
        className={
          compact
            ? "grid grid-cols-1 gap-4"
            : "grid grid-cols-1 gap-5 sm:grid-cols-2"
        }
      >
        {/* Full Name */}
        <div>
          <label
            htmlFor={`fullName-${compact ? "c" : "f"}`}
            className="mb-1.5 block text-[13px] font-semibold text-navy"
          >
            Student full name <span className="text-crimson">*</span>
          </label>
          <input
            id={`fullName-${compact ? "c" : "f"}`}
            name="fullName"
            type="text"
            required
            autoComplete="name"
            placeholder="e.g. Subham Mohanty"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded-sm border border-rule-strong bg-white px-3.5 py-2.5 text-[15px] text-ink placeholder:text-ink-muted/60 focus:border-clinical focus:outline-none"
          />
          {fieldErrors.fullName && (
            <p className="mt-1 text-[12px] text-crimson">
              {fieldErrors.fullName}
            </p>
          )}
        </div>

        {/* Mobile Number */}
        <div>
          <label
            htmlFor={`phone-${compact ? "c" : "f"}`}
            className="mb-1.5 block text-[13px] font-semibold text-navy"
          >
            Mobile / WhatsApp number <span className="text-crimson">*</span>
          </label>
          <div className="flex">
            <span className="inline-flex items-center rounded-l-sm border border-r-0 border-rule-strong bg-stone px-3 text-[14px] font-medium text-ink-muted tabular-nums">
              +91
            </span>
            <input
              id={`phone-${compact ? "c" : "f"}`}
              name="phone"
              type="tel"
              inputMode="numeric"
              required
              autoComplete="tel-national"
              placeholder="10-digit number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-r-sm border border-rule-strong bg-white px-3.5 py-2.5 text-[15px] text-ink tabular-nums placeholder:text-ink-muted/60 focus:border-clinical focus:outline-none"
            />
          </div>
          {fieldErrors.phone && (
            <p className="mt-1 text-[12px] text-crimson">{fieldErrors.phone}</p>
          )}
        </div>

        {/* Course */}
        <div>
          <label
            htmlFor={`course-${compact ? "c" : "f"}`}
            className="mb-1.5 block text-[13px] font-semibold text-navy"
          >
            Programme of interest <span className="text-crimson">*</span>
          </label>
          <select
            id={`course-${compact ? "c" : "f"}`}
            name="courseSlug"
            required
            value={courseSlug}
            onChange={(e) =>
              setCourseSlug(e.target.value as EnquiryInput["courseSlug"])
            }
            className="w-full rounded-sm border border-rule-strong bg-white px-3.5 py-2.5 text-[15px] text-ink focus:border-clinical focus:outline-none"
          >
            {COURSES.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name} (1 Year · ₹20,000)
              </option>
            ))}
          </select>
          {fieldErrors.courseSlug && (
            <p className="mt-1 text-[12px] text-crimson">
              {fieldErrors.courseSlug}
            </p>
          )}
        </div>

        {/* Qualification */}
        <div>
          <label
            htmlFor={`qual-${compact ? "c" : "f"}`}
            className="mb-1.5 block text-[13px] font-semibold text-navy"
          >
            Last qualification <span className="text-crimson">*</span>
          </label>
          <select
            id={`qual-${compact ? "c" : "f"}`}
            name="lastQualification"
            required
            value={lastQualification}
            onChange={(e) =>
              setLastQualification(
                e.target.value as EnquiryInput["lastQualification"]
              )
            }
            className="w-full rounded-sm border border-rule-strong bg-white px-3.5 py-2.5 text-[15px] text-ink focus:border-clinical focus:outline-none"
          >
            {QUALIFICATIONS.map((q) => (
              <option key={q} value={q}>
                {q}
              </option>
            ))}
          </select>
          {fieldErrors.lastQualification && (
            <p className="mt-1 text-[12px] text-crimson">
              {fieldErrors.lastQualification}
            </p>
          )}
        </div>

        {!compact && (
          <>
            {/* City / District */}
            <div>
              <label
                htmlFor="cityOrDistrict"
                className="mb-1.5 block text-[13px] font-semibold text-navy"
              >
                City / District{" "}
                <span className="font-normal text-ink-muted">(optional)</span>
              </label>
              <input
                id="cityOrDistrict"
                name="cityOrDistrict"
                type="text"
                placeholder="e.g. Bhubaneswar, Cuttack, Puri"
                value={cityOrDistrict}
                onChange={(e) => setCityOrDistrict(e.target.value)}
                className="w-full rounded-sm border border-rule-strong bg-white px-3.5 py-2.5 text-[15px] text-ink placeholder:text-ink-muted/60 focus:border-clinical focus:outline-none"
              />
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-[13px] font-semibold text-navy"
              >
                Email address{" "}
                <span className="font-normal text-ink-muted">(optional)</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-sm border border-rule-strong bg-white px-3.5 py-2.5 text-[15px] text-ink placeholder:text-ink-muted/60 focus:border-clinical focus:outline-none"
              />
              {fieldErrors.email && (
                <p className="mt-1 text-[12px] text-crimson">
                  {fieldErrors.email}
                </p>
              )}
            </div>

            {/* Preferred Contact Mode */}
            <div className="sm:col-span-2">
              <span className="mb-2 block text-[13px] font-semibold text-navy">
                Preferred way to reach you
              </span>
              <div className="grid grid-cols-3 gap-2.5">
                {CONTACT_MODES.map((mode) => {
                  const labels: Record<typeof mode, string> = {
                    phone: "Phone Call",
                    whatsapp: "WhatsApp",
                    campus_visit: "Campus Visit",
                  };
                  const active = preferredContact === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setPreferredContact(mode)}
                      className={`rounded-sm border px-3 py-2 text-[13px] font-medium transition-colors ${
                        active
                          ? "border-navy bg-navy text-parchment"
                          : "border-rule-strong bg-parchment text-ink hover:bg-stone"
                      }`}
                    >
                      {labels[mode]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Message */}
            <div className="sm:col-span-2">
              <label
                htmlFor="message"
                className="mb-1.5 block text-[13px] font-semibold text-navy"
              >
                Questions for the Admissions Desk{" "}
                <span className="font-normal text-ink-muted">(optional)</span>
              </label>
              <textarea
                id="message"
                name="message"
                rows={3}
                placeholder="Ask about batch timings, installments, or required documents..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full resize-y rounded-sm border border-rule-strong bg-white px-3.5 py-2.5 text-[15px] text-ink placeholder:text-ink-muted/60 focus:border-clinical focus:outline-none"
              />
            </div>
          </>
        )}
      </div>

      {/* DPDP Privacy Consent */}
      <label className="mt-4 flex items-start gap-2.5 text-[12px] leading-relaxed text-ink-muted">
        <input
          type="checkbox"
          checked={consentAccepted}
          onChange={(e) => setConsentAccepted(e.target.checked)}
          required
          className="mt-0.5 h-4 w-4 shrink-0 rounded-sm border-rule-strong accent-navy"
        />
        <span>
          I authorise {INSTITUTE.name} to contact me about my enquiry via phone
          or WhatsApp in accordance with the{" "}
          <Link
            href="/privacy-policy"
            className="text-clinical underline underline-offset-2 hover:text-navy"
          >
            Privacy Policy
          </Link>
          .
        </span>
      </label>
      {fieldErrors.consentAccepted && (
        <p className="mt-1 text-[12px] text-crimson">
          {fieldErrors.consentAccepted}
        </p>
      )}

      {serverError && (
        <div
          role="alert"
          className="mt-4 rounded-sm border border-crimson/30 bg-[#FEF2F2] px-4 py-3 text-[13px] text-crimson"
        >
          {serverError}
        </div>
      )}

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-navy px-6 py-3 text-[14px] font-semibold text-parchment transition-colors hover:bg-navy-soft disabled:opacity-70 sm:w-auto"
        >
          {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
          {submitting ? "Submitting..." : "Request Admission Callback"}
        </button>

        {!compact && (
          <p className="inline-flex items-center gap-1.5 text-[12px] text-ink-muted">
            <ShieldCheck className="h-4 w-4 text-clinical" strokeWidth={1.6} />
            We never ask for Aadhaar online
          </p>
        )}
      </div>
    </form>
  );
}
