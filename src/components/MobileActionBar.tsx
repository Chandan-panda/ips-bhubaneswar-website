"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle, Phone, Send } from "lucide-react";
import { buildWhatsAppUrl, INSTITUTE } from "@/data/institute";

export function MobileActionBar() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label="Quick admissions actions"
      className="no-print fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-rule bg-surface md:hidden"
    >
      <a
        href={`tel:+${INSTITUTE.phoneDigits}`}
        className="flex flex-col items-center justify-center gap-1 border-r border-rule py-2.5 text-[11px] font-semibold text-navy active:bg-stone"
      >
        <Phone className="h-4 w-4" strokeWidth={1.7} />
        Call Desk
      </a>
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center justify-center gap-1 border-r border-rule py-2.5 text-[11px] font-semibold text-whatsapp active:bg-stone"
      >
        <MessageCircle className="h-4 w-4" strokeWidth={1.7} />
        WhatsApp
      </a>
      <Link
        href="/admission#enquire"
        className="flex flex-col items-center justify-center gap-1 bg-navy py-2.5 text-[11px] font-semibold text-parchment active:bg-navy-soft"
      >
        <Send className="h-4 w-4" strokeWidth={1.7} />
        Enquire
      </Link>
    </div>
  );
}
