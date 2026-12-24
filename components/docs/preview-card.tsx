import Link from "next/link";

import { ArrowUpRightIcon } from "@/components/icons/arrow-up-right";
import { cn } from "@/lib/utils";

import { CardStage, NearDemo } from "./near";

/*
 * A component on a plain stage, with its name underneath. The component works
 * right there. The rest of the card is one link to the component's page: the
 * link's ::after covers the card, and the parts of the demo stand above it.
 */
export function PreviewCard({
  name,
  title,
  description,
  now,
  className,
}: {
  name: string;
  title: string;
  description: string;
  /** Draw the preview with the page, and not when the card comes near. For the first cards. */
  now?: boolean;
  className?: string;
}) {
  return (
    <div
      data-slot="preview-card"
      className={cn(
        "group/card relative flex min-w-0 flex-col overflow-hidden rounded-card border border-line bg-surface shadow-card transition-colors hover:border-line-strong",
        className,
      )}
    >
      <CardStage className="grid min-h-[300px] flex-1 grid-cols-1 place-items-center overflow-hidden bg-page p-6">
        <NearDemo name={name} now={now} />
      </CardStage>
      <Link
        href={`/components/${name}`}
        className="flex items-center gap-3 border-t border-line px-4 py-3.5 outline-none transition-colors after:absolute after:inset-0 after:rounded-card group-hover/card:bg-hover focus-visible:after:focus-outline-inset"
      >
        <span className="min-w-0 flex-1">
          <span className="block text-[14.5px] font-medium">{title}</span>
          <span className="mt-0.5 block truncate text-[13px] text-ink-2">{description}</span>
        </span>
        <ArrowUpRightIcon className="size-4 shrink-0 text-ink-3 transition-colors group-hover/card:text-ink" />
      </Link>
    </div>
  );
}
