import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/content/faq";
import { cn } from "@/lib/utils";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={item.q}
            className={cn(
              "rounded-2xl border bg-white transition-all duration-200 overflow-hidden",
              isOpen
                ? "border-emerald-300 shadow-[0_12px_30px_-14px_rgba(5,150,105,0.2)]"
                : "border-[#E2E8E5] shadow-[0_2px_8px_-4px_rgba(15,23,42,0.06)] hover:border-emerald-200",
            )}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-emerald-50/40"
            >
              <span className="font-display text-base sm:text-lg font-semibold text-slate-900">
                {item.q}
              </span>
              <span
                className={cn(
                  "grid size-8 shrink-0 place-items-center rounded-full border transition-all",
                  isOpen
                    ? "border-emerald-200 bg-emerald-50 text-emerald-700 rotate-180"
                    : "border-slate-200 bg-slate-50 text-slate-500",
                )}
              >
                <ChevronDown className="size-4" aria-hidden="true" />
              </span>
            </button>
            {isOpen && (
              <div
                id={`faq-panel-${i}`}
                className="border-t border-emerald-100/80 px-6 py-4 text-sm sm:text-base text-slate-600 leading-relaxed bg-white"
              >
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
