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
                ? "border-[#2563EB]/40 shadow-[0_12px_32px_-16px_rgba(37,99,235,0.25)]"
                : "border-[#DCE5F2] hover:border-[#2563EB]/30",
            )}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-6 py-4.5 text-left transition-colors hover:bg-slate-50/70"
            >
              <span className="font-display font-semibold text-[#0F172A]">{item.q}</span>
              <span
                className={cn(
                  "grid size-8 shrink-0 place-items-center rounded-full transition-colors",
                  isOpen ? "bg-[#2563EB] text-white" : "bg-slate-100 text-[#475569]",
                )}
              >
                <ChevronDown
                  className={cn("size-4 transition-transform duration-200", isOpen && "rotate-180")}
                  aria-hidden="true"
                />
              </span>
            </button>
            {isOpen && (
              <div
                id={`faq-panel-${i}`}
                className="border-t border-slate-100 px-6 py-4 text-sm sm:text-base text-[#475569] leading-relaxed"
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
