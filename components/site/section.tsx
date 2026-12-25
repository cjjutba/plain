import { cn } from "@/lib/utils";

import { GUTTER } from "./frame";
import { Reveal } from "./motion";

/** One part of a marketing page. It fades up as it scrolls in. */
export function Section({
  id,
  className,
  inner,
  backdrop,
  children,
  first = false,
}: {
  id?: string;
  className?: string;
  /** Layout classes for the content, a grid for example. */
  inner?: string;
  /** Decoration behind the content. It does not move with the reveal. */
  backdrop?: React.ReactNode;
  children: React.ReactNode;
  /** The first section on a page is visible from the start. The rest fade up as they scroll in. */
  first?: boolean;
}) {
  return (
    <section id={id} className={cn(GUTTER, "relative scroll-mt-4 py-14 sm:py-20", className)}>
      {backdrop}
      {first ? <div className={inner}>{children}</div> : <Reveal className={inner}>{children}</Reveal>}
    </section>
  );
}
