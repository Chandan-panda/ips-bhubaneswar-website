"use client";

import { Printer } from "lucide-react";

export function PrintButton({ label = "Print / Save as PDF" }: { label?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex items-center gap-2 rounded-sm bg-navy px-5 py-2.5 text-[13px] font-semibold text-parchment transition-colors hover:bg-navy-soft"
    >
      <Printer className="h-4 w-4" strokeWidth={1.7} />
      {label}
    </button>
  );
}
