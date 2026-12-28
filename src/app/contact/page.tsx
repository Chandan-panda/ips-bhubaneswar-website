import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { buildWhatsAppUrl, INSTITUTE } from "@/data/institute";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact & Visit Our Campus",
  description:
    "Visit Institute of Paramedical Science at C-16, HIG BDA Duplex, Baramunda, Bhubaneswar – 751003. Call or WhatsApp +91 93371 29525.",
};

export default function ContactPage() {
  return (
    <div className="bg-parchment">
      <section className="border-b border-rule bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-12 md:px-6 md:py-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
            Admissions &amp; Campus Desk
          </p>
          <h1 className="mt-2 font-serif text-[38px] font-semibold leading-tight text-navy md:text-[50px]">
            Contact &amp; Visit Us
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-ink-muted">
            Students and parents are welcome to visit our Baramunda office for
            syllabus walkthroughs, fee clarification, and document verification.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 md:px-6 md:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Contact Details + Map */}
          <div className="space-y-8 lg:col-span-5">
            <div className="rounded-sm border border-rule bg-surface p-6 md:p-7">
              <h2 className="font-serif text-[26px] font-semibold text-navy">
                {INSTITUTE.name}
              </h2>
              <p className="mt-1 text-[13px] font-medium text-ink-muted">
                Run by {INSTITUTE.trustName}
              </p>

              <dl className="mt-6 space-y-5 text-[14px]">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                    strokeWidth={1.8}
                  />
                  <div>
                    <dt className="font-semibold text-navy">Address</dt>
                    <dd className="mt-0.5 text-ink-muted">
                      {INSTITUTE.address.full}
                    </dd>
                    <a
                      href={INSTITUTE.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-block text-[13px] font-semibold text-clinical underline underline-offset-4 hover:text-navy"
                    >
                      Get directions on Google Maps
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                    strokeWidth={1.8}
                  />
                  <div>
                    <dt className="font-semibold text-navy">
                      Phone / WhatsApp
                    </dt>
                    <dd className="mt-0.5 tabular-nums">
                      <a
                        href={`tel:+${INSTITUTE.phoneDigits}`}
                        className="font-medium text-ink hover:text-clinical"
                      >
                        {INSTITUTE.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                    strokeWidth={1.8}
                  />
                  <div>
                    <dt className="font-semibold text-navy">Email</dt>
                    <dd className="mt-0.5">
                      <a
                        href={`mailto:${INSTITUTE.email}`}
                        className="break-all text-ink-muted hover:text-clinical"
                      >
                        {INSTITUTE.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                    strokeWidth={1.8}
                  />
                  <div>
                    <dt className="font-semibold text-navy">Office Hours</dt>
                    <dd className="mt-0.5 text-ink-muted">
                      {INSTITUTE.officeHours}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-6 border-t border-rule pt-5">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-sm bg-whatsapp px-5 py-3 text-[14px] font-semibold text-white transition-opacity hover:opacity-95"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
                  Start WhatsApp Chat
                </a>
              </div>
            </div>

            {/* Clean Embedded Map (Baramunda, Bhubaneswar) */}
            <div className="overflow-hidden rounded-sm border border-rule bg-surface">
              <iframe
                title="Baramunda, Bhubaneswar location map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=85.785%2C20.265%2C85.815%2C20.290&layer=mapnik&marker=20.2775%2C85.800"
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <p className="border-t border-rule px-4 py-2.5 text-[12px] text-ink-muted">
                Landmark area: HIG BDA Duplex, Baramunda, Bhubaneswar – 751003
              </p>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <EnquiryForm sourceLabel="contact-page" />
          </div>
        </div>
      </section>
    </div>
  );
}
