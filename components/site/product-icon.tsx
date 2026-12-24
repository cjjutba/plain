import { SHOWCASE } from "@/lib/showcase";
import { cn } from "@/lib/utils";

/** A product's icon on a tile, the way an app has one. Decoration: its name is beside it. */
export function ProductIcon({ slug, className }: { slug: string; className?: string }) {
  const Icon = SHOWCASE[slug].icon;
  return (
    <span aria-hidden className={cn("grid size-11 shrink-0 place-items-center rounded-[12px] bg-ink text-page [&_svg]:size-1/2", className)}>
      <Icon variant="solid" play="none" />
    </span>
  );
}
