"use client";

import Link from "next/link";

import { cn } from "@/lib/utils";

import { GUTTER } from "./frame";
import { useKeepInRow } from "./keep-in-row";

type Choice<T extends string> = { id: T; label: string; /** It has an address of its own, so it is a link. */ href?: string; className?: string };
type Group<T extends string> = {
  /** What the choices are, for screen readers. */
  label: string;
  choices: readonly Choice<T>[];
  /** Left out, none of them is. */
  picked?: T;
  /** For a link, what a plain press does in place of opening its address. */
  onPick?: (id: T) => void;
  /** The group is only there while something is new, which is until then (lib/new.ts). */
  newUntil?: number;
};

/** The one look of everything in the row, and of tabs anywhere on the site: words in a pill, which is filled on the picked one. */
export const PILL =
  "inline-flex h-9 shrink-0 items-center rounded-pill px-3 sm:px-3.5 text-[14px] font-medium whitespace-nowrap text-ink-2 transition-colors hover:text-ink focus-ring-inset aria-pressed:bg-fill aria-pressed:text-ink aria-selected:bg-fill aria-selected:text-ink aria-[current]:bg-fill aria-[current]:text-ink";

function Choices<T extends string>({ group: { label, choices, picked, onPick, newUntil }, className }: { group: Group<T>; className?: string }) {
  /* On a phone the row can be wider than its room. */
  const row = useKeepInRow<HTMLDivElement>("[aria-pressed=true],[aria-current]", picked ?? "");
  return (
    <div ref={row} role="group" aria-label={label} data-new={newUntil} className={cn("flex max-w-full min-w-0 gap-0.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden", className)}>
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
          <button key={choice.id} type="button" aria-pressed={choice.id === picked} onClick={() => onPick?.(choice.id)} className={cn(PILL, choice.className)}>
            {choice.label}
          </button>
        ),
      )}
    </div>
  );
}

/* Right under the bar at the top, also while that comes and goes. bar-away.ts sets both variables. */
const STUCK = "sticky top-(--bar-room,4rem) z-30 bg-page/90 backdrop-blur-md transition-[top] duration-(--bar-time,0s) ease-(--motion-out) motion-reduce:transition-none";

/* On a phone the words fade out where the row goes on. The room at the end keeps the last one clear of that, and the scroll padding the picked one. */
const FADES = "max-sm:pe-5 max-sm:scroll-pe-5 max-sm:[mask-image:linear-gradient(to_left,transparent,black_20px)]";
/* And they leave at the side of the screen, not a bit before it. */
const TO_THE_SIDE = "max-sm:-ms-5 max-sm:max-w-none max-sm:ps-5 max-sm:scroll-ps-5";

/**
 * The row above a list of pictures: what to show on the left, and one more choice on the right. The library
 * home and the pages with every product, screen or block share it. `before` and `after` are for a FilterMenu at
 * either end, which is passed in so that a page without one doesn't load it. With `stays` it runs from side to
 * side and stays in sight while the list scrolls. A phone has room for one line, so there `phone`, a
 * FilterButton with the same choices, takes the place of `also` and `after`.
 */
export function FilterRow<A extends string, B extends string>({
  before,
  show,
  also,
  after,
  phone,
  stays = false,
}: {
  before?: React.ReactNode;
  show?: Group<A>;
  also?: Group<B>;
  after?: React.ReactNode;
  phone: React.ReactNode;
  stays?: boolean;
}) {
  return (
    <div data-row-stays={stays || undefined} className={cn("flex items-center justify-between", stays ? cn("py-2 sm:gap-6 sm:py-2.5", STUCK, GUTTER) : "sm:flex-wrap sm:gap-x-1 sm:gap-y-3")}>
      <div className="flex max-w-full min-w-0 items-center gap-1 sm:gap-2">
        {before}
        {show && <Choices group={show} className={cn(FADES, !before && TO_THE_SIDE)} />}
      </div>
      <div className="shrink-0 sm:hidden">{phone}</div>
      <div className={cn("hidden items-center gap-2 sm:flex", stays && "shrink-0")}>
        {also && <Choices group={also} />}
        {after}
      </div>
    </div>
  );
}
