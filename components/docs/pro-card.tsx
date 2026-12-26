import Link from "next/link";

import { ArrowUpRightIcon } from "@/components/icons/arrow-up-right";
import { ProBadge } from "@/components/site/pro-badge";
import { ProPicture } from "@/components/site/pro-picture";
import { WHOLE_PAGES } from "@/lib/ahead";
import type { Mode } from "@/lib/look";
import type { Pictures } from "@/lib/pro";
import { cn } from "@/lib/utils";

/**
 * One thing from Plain Pro on an overview page. It is the card a free block or
 * screen has, with a picture in place of the live preview, and the badge.
 */
export function ProCard({
  href,
  title,
  pictures,
  mode,
  part = false,
}: {
  href: string;
  title: string;
  pictures: Pictures;
  mode?: Mode;
  /** A component or a block, which has a picture of any shape. It stands in the middle with room around it. */
  part?: boolean;
}) {
  return (
    <div className="relative flex min-w-0 flex-col overflow-hidden rounded-card border border-line bg-surface shadow-card">
      <div className={cn("overflow-hidden", part ? "grid h-[300px] place-items-center bg-page p-6" : "aspect-[1/0.62]")}>
        <ProPicture pictures={pictures} mode={mode} sizes="(min-width: 1800px) 470px, (min-width: 1024px) 39vw, (min-width: 768px) 47vw, calc(100vw - 40px)" alt="" className={part ? "max-h-[252px] w-auto max-w-full object-contain" : undefined} />
      </div>
      <Link
        href={href}
        prefetch={WHOLE_PAGES ? false : undefined}
        className="mt-auto flex items-center gap-3 border-t border-line px-4 py-3.5 outline-none after:absolute after:inset-0 after:rounded-card focus-visible:after:focus-outline-inset"
      >
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2 text-[14.5px] font-medium">
            <span className="truncate">{title}</span>
            <ProBadge small />
          </span>
        </span>
        <ArrowUpRightIcon play="none" className="size-4 shrink-0 text-ink-3" />
      </Link>
    </div>
  );
}
