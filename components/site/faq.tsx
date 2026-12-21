import { PlusIcon } from "lucide-react";

export type QA = { q: string; a: React.ReactNode };

export function Faq({ items }: { items: QA[] }) {
  return (
    <div className="border-t border-line">
      {items.map((f) => (
        <details key={f.q} className="faq-item group border-b border-line [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg py-5 text-[15.5px] font-medium outline-none hover:text-ink focus-visible:ring-2 focus-visible:ring-brand">
            {f.q}
            <span className="grid size-7 shrink-0 place-items-center rounded-pill bg-fill text-ink-2 transition-transform duration-200 group-open:rotate-45">
              <PlusIcon className="size-3.5" />
            </span>
          </summary>
          <div className="max-w-[64ch] pb-6 text-[14.5px] leading-relaxed text-ink-2">{f.a}</div>
        </details>
      ))}
    </div>
  );
}
