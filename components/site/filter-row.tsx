import Link from "next/link";

import { cn } from "@/lib/utils";

type Choice<T extends string> = { id: T; label: string; /** It has a page of its own, so it is a link. */ href?: string; className?: string };
type Group<T extends string> = { /** What the choices are, for screen readers. */ label: string; choices: readonly Choice<T>[]; picked: T; onPick?: (id: T) => void };

/** The one look of everything in the row, and of tabs anywhere on the site: words in a pill, which is filled on the picked one. */
export const PILL =
  "inline-flex h-9 shrink-0 items-center rounded-pill px-3 sm:px-3.5 text-[14px] font-medium whitespace-nowrap text-ink-2 transition-colors hover:text-ink focus-ring-inset aria-pressed:bg-fill aria-pressed:text-ink aria-selected:bg-fill aria-selected:text-ink aria-[current=page]:bg-fill aria-[current=page]:text-ink";

function Choices<T extends string>({ group: { label, choices, picked, onPick }, className, onNear }: { group: Group<T>; className?: string; onNear?: () => void }) {
  return (
    <div role="group" aria-label={label} className={cn("flex max-w-full min-w-0 gap-0.5 overflow-x-auto [scrollbar-width:none]", className)}>
      {choices.map((choice) =>
        choice.href ? (
          <Link key={choice.id} href={choice.href} aria-current={choice.id === picked ? "page" : undefined} className={cn(PILL, choice.className)}>
            {choice.label}
          </Link>
        ) : (
          <button key={choice.id} type="button" aria-pressed={choice.id === picked} onPointerEnter={onNear} onClick={() => onPick?.(choice.id)} className={cn(PILL, choice.className)}>
            {choice.label}
          </button>
        ),
      )}
    </div>
  );
}

/**
 * The row above a list of pictures: what to show on the left, and one more choice on the right. The library
 * home and the products page share it. `before` and `after` are for a FilterMenu at either end, which is passed
 * in so that a page without one doesn't load it.
 */
export function FilterRow<A extends string, B extends string>({ before, show, also, after, onNear }: { before?: React.ReactNode; show: Group<A>; also?: Group<B>; after?: React.ReactNode; /** Someone is about to press one. */ onNear?: () => void }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-1 gap-y-3">
      <div className="flex max-w-full min-w-0 items-center gap-1 sm:gap-2">
        {before}
        <Choices group={show} onNear={onNear} />
      </div>
      {also && <Choices group={also} onNear={onNear} />}
      {after}
    </div>
  );
}
