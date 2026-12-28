"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { INSTITUTE } from "@/data/institute";

const NAV_ITEMS = [
  { href: "/#courses", match: "/courses", label: "Programmes" },
  { href: "/prospectus", match: "/prospectus", label: "Syllabus" },
  { href: "/about", match: "/about", label: "About" },
  { href: "/admission", match: "/admission", label: "Admissions" },
  { href: "/contact", match: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Hide site chrome inside /admin panel
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <header className="no-print sticky top-0 z-40 border-b border-rule bg-parchment/95 backdrop-blur-sm">
      {/* Heritage Utility Bar */}
      <div className="hidden border-b border-white/10 bg-navy text-parchment/90 md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-2 text-[12px] tracking-wide">
          <p className="truncate font-medium text-parchment/85">
            Run by{" "}
            <span className="font-semibold text-white">
              {INSTITUTE.trustName}
            </span>
            <span className="mx-2.5 text-gold-bright">·</span>
            Baramunda, Bhubaneswar
          </p>
          <div className="flex items-center gap-5 tabular-nums">
            <span className="text-gold-bright font-medium">
              {INSTITUTE.sessionLabel}
            </span>
            <a
              href={`tel:+${INSTITUTE.phoneDigits}`}
              className="inline-flex items-center gap-1.5 font-medium text-white transition-colors hover:text-gold-bright"
            >
              <Phone className="h-3.5 w-3.5" strokeWidth={1.6} />
              {INSTITUTE.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main Editorial Navigation */}
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-6 md:py-3.5">
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-3 focus-visible:outline-offset-4"
        >
          <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-rule bg-white md:h-12 md:w-12">
            <Image
              src="/images/ips-logo.png"
              alt="Institute of Paramedical Science emblem"
              fill
              sizes="48px"
              className="object-contain p-0.5"
              priority
            />
          </span>
          <span className="min-w-0">
            <span className="block truncate font-serif text-[16px] font-semibold leading-tight text-navy sm:text-[18px] md:text-[19px]">
              Institute of Paramedical Science
            </span>
            <span className="block truncate text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted sm:text-[11px]">
              Bhubaneswar · Odisha
            </span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.match !== "/" && pathname?.startsWith(item.match);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className="nav-link text-[14px] font-medium text-ink transition-colors hover:text-navy"
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/admission#enquire"
            className="inline-flex items-center justify-center rounded-sm bg-navy px-5 py-2.5 text-[13px] font-semibold tracking-wide text-parchment transition-colors hover:bg-navy-soft"
          >
            Enquire Now
          </Link>
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-rule bg-surface text-navy transition-colors hover:bg-stone lg:hidden"
        >
          {menuOpen ? (
            <X className="h-5 w-5" strokeWidth={1.6} />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.6} />
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-rule bg-surface lg:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-6xl flex-col px-5 py-4"
          >
            <p className="mb-3 border-b border-rule pb-3 text-[12px] font-medium text-ink-muted">
              Run by {INSTITUTE.trustName}
            </p>
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-rule/70 py-3.5 font-serif text-[20px] font-medium text-navy transition-colors hover:text-clinical"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-5 grid grid-cols-1 gap-3 pb-2">
              <Link
                href="/admission#enquire"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center rounded-sm bg-navy px-5 py-3 text-[14px] font-semibold text-parchment"
              >
                Submit Admission Enquiry
              </Link>
              <Link
                href="/admission/form"
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center rounded-sm border border-rule bg-parchment px-5 py-3 text-[14px] font-semibold text-navy"
              >
                Printable Admission Form
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
