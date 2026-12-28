"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, MapPin, Phone } from "lucide-react";
import { COURSES } from "@/data/courses";
import { buildWhatsAppUrl, INSTITUTE } from "@/data/institute";

export function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const year = new Date().getFullYear();

  return (
    <footer className="no-print border-t-4 border-gold bg-navy text-parchment/85">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-6 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Identity Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3.5">
              <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-white">
                <Image
                  src="/images/ips-logo.png"
                  alt="Institute of Paramedical Science emblem"
                  fill
                  sizes="56px"
                  className="object-contain p-0.5"
                />
              </span>
              <div>
                <h2 className="font-serif text-[20px] font-semibold leading-snug text-white">
                  {INSTITUTE.name}
                </h2>
                <p className="mt-0.5 text-[11px] uppercase tracking-[0.14em] text-gold-bright">
                  Bhubaneswar · Odisha
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-xs text-[14px] leading-relaxed text-parchment/75">
              <em>&ldquo;{INSTITUTE.tagline}&rdquo;</em>
              <br />
              Operated by{" "}
              <span className="font-medium text-white">
                {INSTITUTE.trustName}
              </span>
              .
            </p>
          </div>

          {/* Programmes */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-gold-bright">
              Programmes (1 Year)
            </h3>
            <ul className="mt-4 space-y-3 text-[14px]">
              {COURSES.map((course) => (
                <li key={course.slug}>
                  <Link
                    href={`/courses/${course.slug}`}
                    className="transition-colors hover:text-white"
                  >
                    {course.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/prospectus"
                  className="transition-colors hover:text-white"
                >
                  Detailed Syllabus Prospectus
                </Link>
              </li>
            </ul>
          </div>

          {/* Admissions & Institutional */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-gold-bright">
              Institute
            </h3>
            <ul className="mt-4 space-y-3 text-[14px]">
              <li>
                <Link href="/about" className="hover:text-white">
                  About &amp; Trust
                </Link>
              </li>
              <li>
                <Link href="/admission" className="hover:text-white">
                  Admissions &amp; Fees
                </Link>
              </li>
              <li>
                <Link href="/admission/form" className="hover:text-white">
                  Printable Form
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact &amp; Directions
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-parchment/60 hover:text-white">
                  Staff Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Desk */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[12px] font-semibold uppercase tracking-[0.14em] text-gold-bright">
              Admissions Desk
            </h3>
            <ul className="mt-4 space-y-3.5 text-[14px]">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold-bright"
                  strokeWidth={1.6}
                />
                <span>{INSTITUTE.address.full}</span>
              </li>
              <li className="flex items-center gap-2.5 tabular-nums">
                <Phone
                  className="h-4 w-4 shrink-0 text-gold-bright"
                  strokeWidth={1.6}
                />
                <a
                  href={`tel:+${INSTITUTE.phoneDigits}`}
                  className="hover:text-white"
                >
                  {INSTITUTE.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-gold-bright"
                  strokeWidth={1.6}
                />
                <a
                  href={`mailto:${INSTITUTE.email}`}
                  className="break-all hover:text-white"
                >
                  {INSTITUTE.email}
                </a>
              </li>
            </ul>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center justify-center rounded-sm border border-gold-bright/50 bg-transparent px-4 py-2 text-[13px] font-semibold text-gold-bright transition-colors hover:bg-gold-bright hover:text-navy"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>

        {/* Disclosure & Copyright */}
        <div className="mt-14 border-t border-white/15 pt-8">
          <p className="max-w-4xl text-[12px] leading-relaxed text-parchment/65">
            <strong className="font-semibold text-parchment/90">
              Important Disclosure:
            </strong>{" "}
            {INSTITUTE.disclosure}
          </p>
          <div className="mt-6 flex flex-col gap-3 text-[12px] text-parchment/60 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {year} {INSTITUTE.name}. All rights reserved.
            </p>
            <div className="flex flex-wrap gap-5">
              <Link href="/privacy-policy" className="hover:text-white">
                Privacy Policy
              </Link>
              <Link href="/disclaimer" className="hover:text-white">
                Academic Disclaimer
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
