import { cn } from "@/lib/utils";

/* Every page draws with this file, so it stays free of motion. Section, which fades in, is in section.tsx. */

/** The room at the sides of the window. The bar, the lists and the footer run from one side to the other with it. */
export const GUTTER = "px-5 sm:px-8 lg:px-6";

/** A column in the middle, for what is read or compared and gets worse when it is wider: prices, Pro and the account. */
export const COLUMN = "mx-auto w-full max-w-[1200px]";

/** A column as wide as a preview that fits in the window under its title and tabs, so all of them share both edges. */
export const FITTED = "mx-auto w-full max-w-[max(880px,calc((100dvh-268px)*1.6))]";

/** Pictures of whole pages. A wider window has more of them in a row, and every number divides the twelve that the library shows at once. */
export const PICTURES = "grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-5 sm:gap-y-9 lg:grid-cols-3 3xl:grid-cols-4 4xl:grid-cols-6";
/** How wide one of them is, so it downloads the right copy. */
export const PICTURE_SIZES = "(min-width: 2400px) 16vw, (min-width: 1800px) 24vw, (min-width: 1024px) 32vw, 47vw";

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
