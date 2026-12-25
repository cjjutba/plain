import Link from "next/link";

import type { Picture, Pictures } from "@/lib/pro";
import { cn } from "@/lib/utils";

import { ScreenPicture } from "./screen-picture";

/** The part of a page to show: where it starts and how wide it is, in pixels of the page. On a phone it is the page at phone size, from `phone` down. */
export type Crop = { x: number; y: number; width: number; phone?: number };
export type HomeProduct = { slug: string; name: string; href: string; pictures: Pictures; crop: Crop; size: keyof typeof TILES; /** It takes the whole row on a phone. */ row?: boolean };

/* How much of the grid a tile takes, and how wide its picture is there. There are six columns, and two on a phone. */
const TILES = {
  large: { tile: "sm:col-span-4 sm:row-span-2", width: 720 },
  tall: { tile: "sm:col-span-2 sm:row-span-2", width: 350 },
  small: { tile: "sm:col-span-2", width: 350 },
};

function Tile({ product: { name, href, pictures, crop, size, row } }: { product: HomeProduct }) {
  const { light, dark, phone } = pictures;
  const any = (light ?? dark)!;
  const zoom = any.width / crop.width;
  const percent = (part: number) => `${(part * 100).toFixed(2)}%`;
  const show = (wide: Picture, className?: string) => (
    <ScreenPicture wide={wide} phone={phone} sizes={`${Math.round(TILES[size].width * zoom)}px`} className={cn("block mt-(--p) sm:mt-(--y) sm:ml-(--x) sm:w-(--w) sm:max-w-none", className)} />
  );
  return (
    <li className={cn("min-w-0", TILES[size].tile, row && "max-sm:col-span-2")}>
      <Link href={href} className="group relative block rounded-card focus-ring sm:h-full">
        <span className={cn("block overflow-hidden rounded-card border border-line bg-fill sm:h-full", row ? "max-sm:aspect-[7/6]" : "max-sm:aspect-square")}>
          <span
            className="block origin-center transition-[scale] duration-(--motion-slow) ease-plain group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            style={{ "--w": percent(zoom), "--x": percent(-crop.x / crop.width), "--y": percent(-crop.y / crop.width), "--p": percent(-(crop.phone ?? 0) / (phone?.width ?? 390)) } as React.CSSProperties}
          >
            {light && dark ? (
              <>
                {show(light, "dark:hidden")}
                {show(dark, "hidden dark:block")}
              </>
            ) : (
              show(any)
            )}
          </span>
        </span>
        <span className="sr-only">{name}</span>
      </Link>
    </li>
  );
}

/** Every finished product as a picture of the part that says most about it, in tiles of different sizes. The name is there for screen readers only, so the picture has to say what the product is. */
export function HomeProducts({ products }: { products: HomeProduct[] }) {
  return (
    <div className="@container">
      {/* A row is a part of the width, so a tile keeps its shape, and its picture always fills it. */}
      <ul className="grid grid-cols-2 gap-3 sm:auto-rows-[19.5cqw] sm:grid-cols-6 sm:gap-4 lg:gap-5">
        {products.map((product) => (
          <Tile key={product.slug} product={product} />
        ))}
      </ul>
    </div>
  );
}
