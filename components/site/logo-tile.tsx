import type { ProductLogo } from "@/lib/product-logos";
import { cn } from "@/lib/utils";

/** The logo of a product on its tile, as an app has one. Decoration: its name is beside it. */
export function LogoTile({ logo, className }: { logo: ProductLogo; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("relative grid size-11 shrink-0 place-items-center rounded-[27%] after:absolute after:inset-0 after:rounded-[inherit] after:border after:border-line", className)}
      style={{ background: logo.tile, color: logo.body, "--stone": logo.stone } as React.CSSProperties}
    >
      {/* The shapes are our own, from lib/product-logos.ts. */}
      <svg viewBox="0 0 32 32" className="size-3/5" dangerouslySetInnerHTML={{ __html: logo.shapes }} />
    </span>
  );
}
