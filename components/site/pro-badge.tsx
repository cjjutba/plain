import { cn } from "@/lib/utils";

/**
 * Marks one thing that comes with Plain Pro. What is free has no badge. `small` is for a list, the
 * sidebar and cards. Its looks are in app/site.css, so a page with a hundred of them stays light.
 */
export function ProBadge({ small, className }: { small?: boolean; className?: string }) {
  return (
    <span data-pro={small ? "small" : ""} className={cn("pro-badge", className)}>
      Pro
    </span>
  );
}
