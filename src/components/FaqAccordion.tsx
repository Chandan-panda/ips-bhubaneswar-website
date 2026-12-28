"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

interface FaqItem {
  q: string;
  a: string;
}

export function FaqAccordion({ items }: { items: readonly FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-rule border-y border-rule">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-clinical"
            >
              <span className="font-serif text-[19px] font-medium leading-snug text-navy md:text-[21px]">
                {item.q}
              </span>
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-rule text-navy">
                {isOpen ? (
                  <Minus className="h-4 w-4" strokeWidth={1.7} />
                ) : (
                  <Plus className="h-4 w-4" strokeWidth={1.7} />
                )}
              </span>
            </button>
            {isOpen && (
              <div className="pb-5 pr-12 text-[15px] leading-relaxed text-ink-muted">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
