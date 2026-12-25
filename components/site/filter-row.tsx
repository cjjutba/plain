import Link from "next/link";

import { cn } from "@/lib/utils";

import { GUTTER } from "./frame";

type Choice<T extends string> = { id: T; label: string; /** It has an address of its own, so it is a link. */ href?: string; className?: string };
type Group<T extends string> = {
  /** What the choices are, for screen readers. */
  label: string;
  choices: readonly Choice<T>[];
  /** Left out, none of them is. */
  picked?: T;
  /** For a link, what a plain press does in place of opening its address. */
  onPick?: (id: T) => void;
};

/** The one look of everything in the row, and of tabs anywhere on the site: words in a pill, which is filled on the picked one. */
export const PILL =
  "inline-flex h-9 shrink-0 items-center rounded-pill px-3 sm:px-3.5 text-[14px] font-medium whitespace-nowrap text-ink-2 transition-colors hover:text-ink focus-ring-inset aria-pressed:bg-fill aria-pressed:text-ink aria-selected:bg-fill aria-selected:text-ink aria-[current]:bg-fill aria-[current]:text-ink";

function Choices<T extends string>({ group: { label, choices, picked, onPick }, className, onNear }: { group: Group<T>; className?: string; onNear?: () => void }) {
  return (
    <div role="group" aria-label={label} className={cn("flex max-w-full min-w-0 gap-0.5 overflow-x-auto [scrollbar-width:none]", className)}>
      {choices.map((choice) =>
        choice.href ? (
          <Link
            key={choice.id}
            href={choice.href}
            aria-current={choice.id === picked ? (onPick ? "true" : "page") : undefined}
            onClick={
              onPick &&
              ((e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                onPick(choice.id);
              })
            }
            className={cn(PILL, choice.className)}
          >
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

/* Right under the bar at the top, and at the top itself while the bar is away. */
const STUCK = "sticky top-16 z-30 bg-page/90 backdrop-blur-md transition-[top] duration-(--motion-slow) ease-(--motion-out) motion-reduce:transition-none in-data-bar-away:top-0";

/**
 * The row above a list of pictures: what to show on the left, and one more choice on the right. The library
 * home and the pages with every product, screen or block share it. `before` and `after` are for a FilterMenu at
 * either end, which is passed in so that a page without one doesn't load it. With `stays` it runs from side to
 * side and stays in sight while the list scrolls. A phone has
 * no room for `also` beside the rest, so there it goes under the left part with `after`, and only the left part stays.
 */
export function FilterRow<A extends string, B extends string>({
  before,
  show,
  also,
  after,
  onNear,
  stays = false,
}: {
  before?: React.ReactNode;
  show?: Group<A>;
  also?: Group<B>;
  after?: React.ReactNode;
  /** Someone is about to press one. */
  onNear?: () => void;
  stays?: boolean;
}) {
  const left = (
    <>
      {before}
      {show && <Choices group={show} onNear={onNear} />}
    </>
  );
  if (stays && !also)
    return (
      <div className={cn("flex items-center justify-between gap-2 py-2 sm:py-2.5", STUCK, GUTTER)}>
        <div className="flex min-w-0 items-center gap-1 sm:gap-2">{left}</div>
        {after}
      </div>
    );
  if (stays)
    return (
      <div className={cn("contents sm:flex sm:items-center sm:justify-between sm:gap-6 sm:py-2.5", STUCK, GUTTER)}>
        <div className={cn("flex min-w-0 items-center gap-1 max-sm:px-5 max-sm:py-2 sm:gap-2", STUCK, "sm:static sm:bg-transparent sm:backdrop-blur-none")}>{left}</div>
        <div className="flex shrink-0 items-center justify-between gap-1 max-sm:px-5 max-sm:pt-1 sm:gap-2">
          {also && <Choices group={also} onNear={onNear} />}
          {after}
        </div>
      </div>
    );
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-1 gap-y-3">
      <div className="flex max-w-full min-w-0 items-center gap-1 sm:gap-2">{left}</div>
      {also && <Choices group={also} onNear={onNear} />}
      {after}
    </div>
  );
}
