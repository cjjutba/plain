import Link from "next/link";

import { ProBadge } from "@/components/site/pro-badge";
import { ProPicture } from "@/components/site/pro-picture";
import { ScreenPicture } from "@/components/site/screen-picture";
import type { Pictures } from "@/lib/pro";
import { cn } from "@/lib/utils";

const SIZES = "(min-width: 1200px) 352px, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw";

/** A flow or a part on the page of its product: a picture with its name under it. It leads to its own page, and ProductPieces opens it in a dialog. */
export function PieceCard({ href, title, pictures, part = false }: { href: string; title: string; pictures: Pictures; /** A component or a block, which has a picture of any shape. It stands in the middle with room around it. */ part?: boolean }) {
  const { light, dark, phone } = pictures;
  return (
    <div className="group relative min-w-0">
      <div className={cn("overflow-hidden rounded-[16px] border border-line transition-colors group-hover:border-ink-3", part ? "grid aspect-[16/10] place-items-center bg-page p-4" : "aspect-[4/5] bg-fill sm:aspect-[16/10]")}>
        {part || !light || !dark ? (
          /* The box a part was cut out of can leave a thin line on the edge of its picture. */
          <ProPicture pictures={pictures} sizes={SIZES} alt="" className={part ? "max-h-full min-h-0 w-auto max-w-full object-contain [clip-path:inset(2px)]" : undefined} />
        ) : (
          <>
            <ScreenPicture sizes={SIZES} wide={dark} phone={phone} className="hidden max-sm:block dark:block" />
            <ScreenPicture sizes={SIZES} wide={light} className="max-sm:hidden dark:hidden" />
          </>
        )}
      </div>
      <p className="mt-2.5 flex items-center gap-2 text-[14.5px] font-medium">
        {/* It opens in a dialog, so its page is not fetched ahead. */}
        <Link href={href} prefetch={false} className="truncate outline-none after:absolute after:inset-0 after:rounded-[16px] focus-visible:after:focus-outline">
          {title}
        </Link>
        <ProBadge className="shrink-0" />
      </p>
    </div>
  );
}
