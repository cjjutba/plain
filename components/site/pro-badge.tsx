import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

/** Marks one thing that comes with Plain Pro. What is free has no badge. */
export function ProBadge({ className }: { className?: string }) {
  return (
    <Badge variant="brand" data-pro className={cn("h-5 px-2 text-[11.5px]", className)}>
      Pro
    </Badge>
  );
}
