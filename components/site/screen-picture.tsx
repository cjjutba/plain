import type { Picture } from "@/lib/pro";
import { cn } from "@/lib/utils";

/** A picture of a screen that swaps to the one at phone size on a phone. Decoration: the words beside it say what it is. */
export function ScreenPicture({ wide, phone, eager, className }: { wide: Picture; phone?: Picture; eager?: boolean; className?: string }) {
  return (
    <picture>
      {/* A page made for a wide window can't be read on a phone, so a phone gets the page at its own size. */}
      {phone && <source media="(max-width: 639px)" srcSet={phone.src} width={phone.width} height={phone.height} />}
      {/* The pictures are small AVIF files already, so there is nothing for an image service to do. */}
      <img src={wide.src} width={wide.width} height={wide.height} alt="" draggable={false} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async" className={cn("h-auto w-full", className)} />
    </picture>
  );
}
