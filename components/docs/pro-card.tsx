import Link from "next/link";

import { ArrowUpRightIcon } from "@/components/icons/arrow-up-right";
import { ProBadge } from "@/components/site/pro-badge";
import { ProPicture } from "@/components/site/pro-picture";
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
  description,
  from,
  pictures,
  mode,
  part = false,
}: {
  href: string;
  title: string;
  description: string;
  /** The product or set it belongs to, where that is not clear from the page. */
  from?: string;
  pictures: Pictures;
  mode?: Mode;
  /** A component or a block, which has a picture of any shape. It stands in the middle with room around it. */
  part?: boolean;
}) {
  return (
    <div className="group/card relative flex min-w-0 flex-col overflow-hidden rounded-card border border-line bg-surface shadow-card transition-colors hover:border-line-strong">
      <div className={cn("overflow-hidden", part ? "grid h-[300px] place-items-center bg-page p-6" : "aspect-[1/0.62]")}>
        <ProPicture pictures={pictures} mode={mode} sizes="(min-width: 1280px) 560px, calc(100vw - 40px)" alt="" className={part ? "max-h-[252px] w-auto max-w-full object-contain" : undefined} />
      </div>
      <Link
        href={href}
        className="mt-auto flex items-center gap-3 border-t border-line px-4 py-3.5 outline-none transition-colors after:absolute after:inset-0 after:rounded-card group-hover/card:bg-hover focus-visible:after:focus-outline-inset"
      >
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2 text-[14.5px] font-medium">
            <span className="truncate">{title}</span>
            <ProBadge className="shrink-0" />
            {from && <span className="truncate text-[12.5px] font-normal text-ink-2">{from}</span>}
          </span>
          <span className="mt-0.5 block truncate text-[13px] text-ink-2">{description}</span>
        </span>
        <ArrowUpRightIcon className="size-4 shrink-0 text-ink-3 transition-colors group-hover/card:text-ink" />
      </Link>
    </div>
  );
}
