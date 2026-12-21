import { cn } from "@/lib/utils";

/** Width shared by the nav, every section and the footer. The side rails sit on it. */
export const FRAME = "mx-auto w-full max-w-[1200px] lg:border-x lg:border-line";

/** A small + where a section line meets a side rail. */
function Cross({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("pointer-events-none absolute z-10 hidden size-[11px] lg:block", className)}>
      <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-ink-3" />
      <span className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 bg-ink-3" />
    </span>
  );
}

export function Section({
  id,
  className,
  children,
  first = false,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
  /** The first section on a page has no line above it. */
  first?: boolean;
}) {
  return (
    <section
      id={id}
      className={cn("relative scroll-mt-20 px-5 py-20 sm:px-10 sm:py-24 lg:px-14", !first && "border-t border-line", className)}
    >
      {!first && (
        <>
          <Cross className="-top-[6px] -left-[6px]" />
          <Cross className="-top-[6px] -right-[6px]" />
        </>
      )}
      {children}
    </section>
  );
}

/** Section title in two tones: the claim in ink, the detail in grey. */
export function Heading({ title, detail, className }: { title: string; detail?: string; className?: string }) {
  return (
    <h2 className={cn("max-w-[820px] text-[clamp(24px,2.8vw,34px)] leading-[1.15] font-semibold tracking-[-0.025em] text-balance", className)}>
      {title} {detail && <span className="text-ink-3">{detail}</span>}
    </h2>
  );
}

/** The top of an inner page: a label, a title and one line. */
export function PageHeader({ label, title, text, children }: { label: string; title: string; text: string; children?: React.ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden px-5 pt-16 pb-14 sm:px-10 sm:pt-24 sm:pb-16 lg:px-14">
      <div aria-hidden className="grid-lines absolute inset-0 -z-10 opacity-60" />
      <p className="text-[13px] font-medium text-ink-3">{label}</p>
      <h1 className="mt-3 max-w-[18ch] text-[clamp(34px,5vw,56px)] leading-[1.04] font-semibold tracking-[-0.035em] text-balance">{title}</h1>
      <p className="mt-5 max-w-[58ch] text-[16.5px] leading-relaxed text-ink-2">{text}</p>
      {children && <div className="mt-8">{children}</div>}
    </section>
  );
}

/** Inline code in prose. */
export function Code({ children }: { children: React.ReactNode }) {
  return <code className="rounded-md bg-fill px-1.5 py-px font-mono text-[0.86em] whitespace-nowrap text-ink">{children}</code>;
}
