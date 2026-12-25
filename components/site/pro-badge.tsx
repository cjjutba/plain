import { cn } from "@/lib/utils";

/**
 * Marks one thing that comes with Plain Pro. What is free has no badge. `small` is only the mark in a
 * circle, for what repeats: a list, the sidebar, cards. Its looks are in app/site.css, so a page
 * with a hundred of them stays light.
 */
export function ProBadge({ small, className }: { small?: boolean; className?: string }) {
  return (
    <span data-pro={small ? "small" : ""} title={small ? "Comes with Plain Pro" : undefined} className={cn("pro-badge", className)}>
      <span className={small ? "sr-only" : undefined}>Pro</span>
    </span>
  );
}
