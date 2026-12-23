import Link from "next/link";

import { ArrowUpRightIcon } from "@/components/icons/arrow-up-right";

import type { Mode } from "@/lib/look";

import { BlockFrame } from "./block-frame";

/**
 * One block or screen on its overview page. The card is one link, like on the
 * components page. The picture is the live thing, scaled down and inert.
 */
export function FrameCard({
  href,
  name,
  title,
  label,
  description,
  width,
  mode,
}: {
  href: string;
  name: string;
  title: string;
  /** A small word beside the title. */
  label?: string;
  description: string;
  /** The width it is laid out at before it is scaled down. */
  width: number;
  /** The mode the picture is in, for a screen with a look of its own. Left out, it follows the site. */
  mode?: Mode;
}) {
  return (
    <div className="group/card relative flex min-w-0 flex-col overflow-hidden rounded-card border border-line bg-surface shadow-card transition-colors hover:border-line-strong">
      <BlockFrame still name={name} src={mode && `/view/${name}?mode=${mode}`} title={`${title} preview`} width={width} height={Math.round(width * 0.62)} className="aspect-[1/0.62]" />
      <Link
        href={href}
        className="flex items-center gap-3 border-t border-line px-4 py-3.5 outline-none transition-colors after:absolute after:inset-0 after:rounded-card group-hover/card:bg-hover focus-visible:bg-hover focus-visible:after:ring-2 focus-visible:after:ring-brand focus-visible:after:ring-inset"
      >
        <span className="min-w-0 flex-1">
          <span className="flex items-baseline gap-2 text-[14.5px] font-medium">
            {title}
            {label && <span className="text-[12.5px] font-normal text-ink-3">{label}</span>}
          </span>
          <span className="mt-0.5 block truncate text-[13px] text-ink-3">{description}</span>
        </span>
        <ArrowUpRightIcon className="size-4 shrink-0 text-ink-3 transition-colors group-hover/card:text-ink" />
      </Link>
    </div>
  );
}
