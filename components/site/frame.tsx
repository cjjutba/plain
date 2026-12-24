import { cn } from "@/lib/utils";

/* Every page draws with this file, so it stays free of motion. Section, which fades in, is in section.tsx. */

/** Width shared by the nav, every section and the footer. */
export const FRAME = "mx-auto w-full max-w-[1200px]";

/** Section title in two tones: the claim in ink, the detail in grey. */
export function Heading({ title, detail, className }: { title: string; detail?: string; className?: string }) {
  return (
    <h2 className={cn("max-w-[820px] text-[clamp(24px,2.8vw,34px)] leading-[1.15] font-semibold tracking-[-0.025em] text-balance", className)}>
      {title} {detail && <span className="text-ink-2">{detail}</span>}
    </h2>
  );
}

/** The top of an inner page: a title and one line, with a label when the title does not name the page. */
export function PageHeader({ label, title, text, children }: { label?: string; title: string; text: string; children?: React.ReactNode }) {
  return (
    <section className="px-5 pt-16 pb-6 sm:px-10 sm:pt-24 sm:pb-8 lg:px-14">
      {label && <p className="mb-3 text-[13px] font-medium text-ink-2">{label}</p>}
      <h1 className="max-w-[18ch] text-[clamp(34px,5vw,56px)] leading-[1.04] font-semibold tracking-[-0.035em] text-balance">{title}</h1>
      <p className="mt-5 max-w-[58ch] text-[16.5px] leading-relaxed text-ink-2">{text}</p>
      {children && <div className="mt-8">{children}</div>}
    </section>
  );
}

/** Inline code in prose. */
export function Code({ children }: { children: React.ReactNode }) {
  return <code className="rounded-md bg-fill px-1.5 py-px font-mono text-[0.86em] wrap-break-word text-ink sm:whitespace-nowrap">{children}</code>;
}
