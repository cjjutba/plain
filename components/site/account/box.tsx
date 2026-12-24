import { cn } from "@/lib/utils";

/** The side space of a page of the site. */
export const PAGE = "px-5 pt-10 pb-20 sm:px-10 sm:pt-14 lg:px-14";

export const Box = ({ className, ...props }: React.ComponentProps<"section">) => <section className={cn("min-w-0 rounded-card border border-line bg-surface p-5 shadow-card sm:p-6", className)} {...props} />;
export const BoxTitle = ({ className, ...props }: React.ComponentProps<"h2">) => <h2 className={cn("text-[16px] font-semibold tracking-[-0.01em]", className)} {...props} />;

export const LINK = "rounded-sm text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink focus-ring";
export const TextButton = ({ className, ...props }: React.ComponentProps<"button">) => <button type="button" className={cn(LINK, className)} {...props} />;

/** Leads to the checkout. It is a form, so it works before the page's code has loaded. */
export function BuyForm({ plan, className, children }: { plan: "once" | "yearly"; className?: string; children: React.ReactNode }) {
  return (
    <form action="/api/buy" method="post" className={className}>
      <input type="hidden" name="plan" value={plan} />
      {children}
    </form>
  );
}
