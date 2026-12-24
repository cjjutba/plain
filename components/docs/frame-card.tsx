import Link from "next/link";

import { ArrowUpRightIcon } from "@/components/icons/arrow-up-right";

import { ProPicture } from "@/components/site/pro-picture";
import { TryLink } from "@/components/site/try-link";
import type { Mode } from "@/lib/look";
import type { Pictures } from "@/lib/pro";

/**
 * One block or screen on its overview page. The card is one link, like on the
 * components page. It has a picture and not the live thing: each of those is a whole
 * page to load and run, and an overview has dozens.
 */
export function FrameCard({
  href,
  pictures,
  title,
  label,
  description,
  mode,
  live,
}: {
  href: string;
  pictures: Pictures;
  title: string;
  /** A small word beside the title. */
  label?: string;
  description: string;
  /** The mode the picture is in, for a screen with a look of its own. Left out, it follows the site. */
  mode?: Mode;
  /** The name of the free block or screen it shows, to open it live. */
  live?: string;
}) {
  /* A narrow block stands in the middle at its own size when the card is wider. */
  const width = (pictures.light ?? pictures.dark)?.width;
  return (
    <div className="group/card relative flex min-w-0 flex-col overflow-hidden rounded-card border border-line bg-surface shadow-card transition-colors hover:border-line-strong">
      <div className="relative aspect-[1/0.62] overflow-hidden bg-page">
        <div className="mx-auto" style={{ maxWidth: width }}>
          <ProPicture pictures={pictures} mode={mode} sizes="(min-width: 1280px) 560px, calc(100vw - 40px)" alt="" />
        </div>
        {live && <TryLink name={live} title={title} />}
      </div>
      <Link
        href={href}
        className="flex items-center gap-3 border-t border-line px-4 py-3.5 outline-none transition-colors after:absolute after:inset-0 after:rounded-card group-hover/card:bg-hover focus-visible:after:focus-outline-inset"
      >
        <span className="min-w-0 flex-1">
          <span className="flex items-baseline gap-2 text-[14.5px] font-medium">
            {title}
            {label && <span className="text-[12.5px] font-normal text-ink-2">{label}</span>}
          </span>
          <span className="mt-0.5 block truncate text-[13px] text-ink-2">{description}</span>
        </span>
        <ArrowUpRightIcon className="size-4 shrink-0 text-ink-3 transition-colors group-hover/card:text-ink" />
      </Link>
    </div>
  );
}
