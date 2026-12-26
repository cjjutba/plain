import { cn } from "@/lib/utils";

/**
 * Marks one thing that comes with Plain Pro. What is free has no badge. `small` is for a list, the
 * sidebar and cards. Its looks are in app/site.css, so a page with a hundred of them stays light.
 * Someone who has Pro doesn't see it (app/site.css), but for `name`: there it is the name of the plan and not a mark.
 */
export function ProBadge({ small, name, className }: { small?: boolean; name?: boolean; className?: string }) {
  return (
    <span data-pro={small ? "small" : ""} data-name={name ? "" : undefined} className={cn("pro-badge", className)}>
      Pro
    </span>
  );
}
