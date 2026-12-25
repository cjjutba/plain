import Link from "next/link";

import { PagePicture } from "@/components/site/page-picture";
import { ProBadge } from "@/components/site/pro-badge";
import { PartPicture } from "@/components/site/pro-picture";
import type { Pictures } from "@/lib/pro";

const SIZES = "(min-width: 2400px) 16vw, (min-width: 1800px) 24vw, (min-width: 1024px) 32vw, (min-width: 640px) 45vw, 92vw";

/** A flow or a part on the page of its product: a picture with its name under it. It leads to its own page, and ProductPieces opens it in a dialog. */
export function PieceCard({ href, title, pictures, part = false }: { href: string; title: string; pictures: Pictures; /** A component or a block, which has a picture of any shape. */ part?: boolean }) {
  return (
    /* It opens in a dialog, so its page is not fetched ahead. */
    <Link href={href} prefetch={false} className="block min-w-0 rounded-[14px] focus-ring sm:rounded-card">
      {part ? (
        <PartPicture pictures={pictures} sizes={SIZES} alt="" className="aspect-[16/10] rounded-[14px] p-4 sm:rounded-card" imageClassName="max-h-full" />
      ) : (
        <PagePicture pictures={pictures} sizes={SIZES} />
      )}
      <span className="mt-2.5 flex items-center gap-2 text-[13.5px] leading-5 text-ink-2">
        <span className="truncate">{title}</span>
        <ProBadge small />
      </span>
    </Link>
  );
}
