import Link from "next/link";

import { ProBadge } from "@/components/site/pro-badge";
import { ProductIcon } from "@/components/site/product-icon";
import { ScreenPicture } from "@/components/site/screen-picture";
import { picturesOf, type ProProduct } from "@/lib/pro";
import { SHOWCASE } from "@/lib/showcase";

/* The page stands on the lower edge of its panel, and comes up a little when the card is pointed at. */
const PAGE = "mx-auto w-[86%] max-w-[250px] overflow-hidden rounded-t-[18px] border border-b-0 border-line-strong bg-page shadow-pop transition-[translate] duration-(--motion-slow) ease-plain group-hover:-translate-y-1 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 sm:max-w-none sm:rounded-t-[10px]";

/* How wide the picture in a card is, so it downloads the small copy. */
const SIZES = "(min-width: 1200px) 300px, (min-width: 1024px) 27vw, 40vw";

/** The products as cards that lead to them, three in a row on a computer. */
export function Showcase({ products }: { products: ProProduct[] }) {
  return (
    <ul className="grid gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product, n) => {
        const { line, cover } = SHOWCASE[product.slug];
        const { light, dark, phone } = picturesOf(`${product.name}-flow-${cover}`);
        return (
          <li key={product.slug} className="group relative min-w-0">
            <div className="aspect-[5/4] overflow-hidden rounded-[20px] bg-fill pt-7 sm:aspect-[16/10] sm:pt-[8%]">
              <div className={PAGE}>
                {light && dark ? (
                  <>
                    {/* The site opens dark, and a phone has one picture for both modes, so this is the one to load first. */}
                    <ScreenPicture sizes={SIZES} wide={dark} phone={phone} eager={n === 0} className="hidden max-sm:block dark:block" />
                    <ScreenPicture sizes={SIZES} wide={light} className="max-sm:hidden dark:hidden" />
                  </>
                ) : (
                  <ScreenPicture sizes={SIZES} wide={(light ?? dark)!} phone={phone} eager={n === 0} className="block" />
                )}
              </div>
            </div>
            <div className="mt-3.5 flex items-center gap-3">
              <ProductIcon slug={product.slug} className="size-10 rounded-[11px]" />
              <div className="min-w-0">
                <h2 className="flex items-center gap-2 text-[15px] leading-snug font-semibold tracking-[-0.015em]">
                  <Link href={`/products/${product.slug}`} className="outline-none after:absolute after:inset-0 after:rounded-[20px] focus-visible:after:focus-outline">
                    {product.title}
                  </Link>
                  <ProBadge />
                </h2>
                <p className="truncate text-[13.5px] leading-snug text-ink-2">{line}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
