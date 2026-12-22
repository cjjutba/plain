"use client";

import { useState } from "react";

import { ChevronDownIcon } from "@/components/icons/chevron-down";
import { cn } from "@/lib/utils";

/**
 * One example on a component page: a title and a line about it, the live
 * example, and its code folded away under a button.
 */
export function ExampleCard({
  id,
  title,
  text,
  preview,
  code,
}: {
  id: string;
  title: string;
  text: string;
  preview: React.ReactNode;
  code: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const panel = `${id}-code`;
  return (
    <div id={id} className="scroll-mt-24 overflow-hidden rounded-card border border-line bg-surface shadow-card">
      <div className="flex items-start justify-between gap-4 px-5 pt-4 pb-3.5">
        <div className="min-w-0">
          <h3 className="text-[15px] font-medium text-ink">{title}</h3>
          <p className="mt-0.5 text-[13.5px] leading-relaxed text-ink-2">{text}</p>
        </div>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panel}
          onClick={() => setOpen((o) => !o)}
          className="inline-flex h-7 shrink-0 items-center gap-1 rounded-pill bg-fill px-2.5 text-[12.5px] font-medium text-ink-2 transition-colors outline-none hover:text-ink focus-visible:ring-3 focus-visible:ring-brand/25"
        >
          {open ? "Hide code" : "Code"}
          <ChevronDownIcon play="none" className={cn("size-3.5 transition-transform duration-(--motion-base) motion-reduce:transition-none", open && "rotate-180")} />
        </button>
      </div>
      <div className="grid min-h-[200px] place-items-center border-t border-line bg-page px-6 py-10 text-[length:var(--fs-ui)] text-ink">
        {preview}
      </div>
      <div
        id={panel}
        hidden={!open}
        className="border-t border-line [&_[data-slot=code-block]]:rounded-none [&_[data-slot=code-block]]:border-0 [&_[data-slot=code-block]]:shadow-none [&_[data-slot=code-block-code]]:max-h-[420px] [&_[data-slot=code-block-code]]:overflow-y-auto"
      >
        {code}
      </div>
    </div>
  );
}
