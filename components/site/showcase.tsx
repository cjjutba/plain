import Link from "next/link";

import { ProBadge } from "@/components/site/pro-badge";
import { ProductIcon } from "@/components/site/product-icon";
import { ScreenPicture } from "@/components/site/screen-picture";
import { picturesOf, type ProProduct } from "@/lib/pro";
import { SHOWCASE } from "@/lib/showcase";

/* The page stands on the lower edge of its panel, and comes up a little when the card is pointed at. */
const PAGE = "mx-auto w-[82%] max-w-[330px] overflow-hidden rounded-t-[18px] border border-b-0 border-line-strong bg-page shadow-pop transition-[translate] duration-(--motion-slow) ease-plain group-hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 sm:max-w-none sm:rounded-t-[14px]";

/** The products as large cards that lead to them. One alone takes the whole row, more stand two in a row. */
export function Showcase({ products }: { products: ProProduct[] }) {
  const alone = products.length === 1;
  return (
    <ul className={alone ? "grid" : "grid gap-x-5 gap-y-12 md:grid-cols-2"}>
      {products.map((product, n) => {
        const { line, cover } = SHOWCASE[product.slug];
        const { light, dark, phone } = picturesOf(`${product.name}-flow-${cover}`);
        const sizes = alone ? "(min-width: 1200px) 890px, 74vw" : "(min-width: 1200px) 435px, (min-width: 768px) 37vw, 74vw";
        return (
          <li key={product.slug} className="group relative min-w-0">
            <div className="aspect-[4/5] overflow-hidden rounded-[28px] bg-fill pt-10 sm:aspect-[16/9] sm:pt-[7%]">
              <div className={PAGE}>
                {light && dark ? (
                  <>
                    {/* The site opens dark, and a phone has one picture for both modes, so this is the one to load first. */}
                    <ScreenPicture sizes={sizes} wide={dark} phone={phone} eager={n === 0} className="hidden max-sm:block dark:block" />
                    <ScreenPicture sizes={sizes} wide={light} className="max-sm:hidden dark:hidden" />
                  </>
                ) : (
                  <ScreenPicture sizes={sizes} wide={(light ?? dark)!} phone={phone} eager={n === 0} className="block" />
                )}
              </div>
            </div>
            <div className="mt-4 flex items-center gap-3.5">
              <ProductIcon slug={product.slug} />
              <div className="min-w-0">
                <h2 className="flex items-center gap-2 text-[17px] leading-snug font-semibold tracking-[-0.015em]">
                  <Link href={`/products/${product.slug}`} className="outline-none after:absolute after:inset-0 after:rounded-[28px] focus-visible:after:focus-outline">
                    {product.title}
                  </Link>
                  <ProBadge />
                </h2>
                <p className="text-[15px] leading-snug text-ink-2">{line}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
