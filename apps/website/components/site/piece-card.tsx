import Link from "next/link";

import { PagePicture } from "@/components/site/page-picture";
import { ProBadge } from "@/components/site/pro-badge";
import { PartPicture } from "@/components/site/pro-picture";
import type { Pictures } from "@/lib/pro";

const BOX = "aspect-[16/10] rounded-xl p-4 sm:rounded-card";
const SIZES = "(min-width: 1440px) 453px, (min-width: 1024px) 32vw, (min-width: 640px) 45vw, 92vw";

/** A flow or a part on the page of its product: a picture with its name under it. It leads to its own page, and opens over the list (item/item-cards.tsx). */
export function PieceCard({ name, title, pictures, pro, part = false }: { /** Its product and its own address in it. */ name: string; title: string; pictures: Pictures; pro: boolean; /** A component or a block, which has a picture of any shape. */ part?: boolean }) {
  return (
    <div data-item={name} className="min-w-0">
      {/* It opens in place, so its page is not fetched ahead. */}
      <Link data-item-link href={`/products/${name}`} prefetch={false} className="block rounded-xl focus-ring sm:rounded-card">
        <span data-item-box data-item-thing={part ? undefined : ""} className="block rounded-xl sm:rounded-card">
          {part ? (
            <PartPicture pictures={pictures} sizes={SIZES} alt="" className={BOX} imageClassName="max-h-full" />
          ) : (
            <PagePicture pictures={pictures} sizes={SIZES} />
          )}
        </span>
        <span className="mt-2.5 flex items-center gap-2 text-[13.5px] leading-5 text-ink-2">
          <span className="max-sm:line-clamp-2 sm:truncate">{title}</span>
          {pro && <ProBadge small />}
        </span>
      </Link>
    </div>
  );
}
