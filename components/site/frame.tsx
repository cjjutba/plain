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

/** Inline code in prose. */
export function Code({ children }: { children: React.ReactNode }) {
  return <code className="rounded-md bg-fill px-1.5 py-px font-mono text-[0.86em] wrap-break-word text-ink sm:whitespace-nowrap">{children}</code>;
}
