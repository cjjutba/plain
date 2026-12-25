import { MARK } from "@/lib/mark";
import { cn } from "@/lib/utils";

export function ProBadge({ small, className }: { small?: boolean; className?: string }) {
  return (
    <span data-pro data-small={small || undefined} className={cn("pb", className?.replace(/\b(h|px|text)-\S+/g, ""))}>
      <svg viewBox="0 0 32 32" aria-hidden className="pb-mark"><path d={MARK.small.body} className="pb-body" /><path d={MARK.small.stone} className="pb-stone" /></svg>
      <svg viewBox="0 0 16 16" aria-hidden className="pb-gem"><path fill="currentColor" d="M5.3 2.5h5.4c.6 0 1 .2 1.35.7l1.95 2.75c.4.55.35 1.05-.1 1.6L8.9 13.4c-.55.6-1.25.6-1.8 0L2.1 7.55c-.45-.55-.5-1.05-.1-1.6L3.95 3.2c.35-.5.75-.7 1.35-.7Z"/><path d="M2 6.75h12M5.9 6.75L8 11l2.1-4.25" fill="none" stroke="var(--pb-bg)" strokeWidth="1.1"/></svg>
      <span className={small ? "sr-only" : undefined}>Pro</span>
    </span>
  );
}
