import Link from "next/link";

import { ArrowUpRightIcon } from "@/components/icons/arrow-up-right";

import { ProPicture } from "@/components/site/pro-picture";
import { TryLink } from "@/components/site/try-link";
import type { Mode } from "@/lib/look";
import type { Pictures } from "@/lib/pro";

/**
 * One free screen on its overview page. The card is one link, like on the
 * components page. It has a picture and not the live thing: each of those is a whole
 * page to load and run, and an overview has dozens.
 */
export function FrameCard({
  href,
  pictures,
  title,
  mode,
  live,
}: {
  href: string;
  pictures: Pictures;
  title: string;
  /** The mode the picture is in, for a screen with a look of its own. Left out, it follows the site. */
  mode?: Mode;
  /** The name of the screen it shows, to open it live. */
  live?: string;
}) {
  return (
    <div className="relative flex min-w-0 flex-col overflow-hidden rounded-card border border-line bg-surface shadow-card">
      <div className="relative aspect-[1/0.62] overflow-hidden bg-page">
        <ProPicture pictures={pictures} mode={mode} sizes="(min-width: 2400px) 21vw, (min-width: 1800px) 27vw, (min-width: 1024px) 39vw, (min-width: 768px) 47vw, calc(100vw - 40px)" alt="" />
        {live && <TryLink name={live} title={title} />}
      </div>
      <Link
        href={href}
        className="flex items-center gap-3 border-t border-line px-4 py-3.5 outline-none after:absolute after:inset-0 after:rounded-card focus-visible:after:focus-outline-inset"
      >
        <span className="min-w-0 flex-1">
          <span className="flex items-baseline gap-2 text-[14.5px] font-medium">
            {title}
          </span>
        </span>
        <ArrowUpRightIcon play="none" className="size-4 shrink-0 text-ink-3" />
      </Link>
    </div>
  );
}
