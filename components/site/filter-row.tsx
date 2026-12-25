"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

import { cn } from "@/lib/utils";

import { GUTTER } from "./frame";

type Choice<T extends string> = { id: T; label: string; /** It has an address of its own, so it is a link. */ href?: string; className?: string };
type Group<T extends string> = {
  /** What the choices are, for screen readers. */
  label: string;
  choices: readonly Choice<T>[];
  picked: T;
  /** For a link, what a plain press does in place of opening its address. */
  onPick?: (id: T) => void;
};

const TAB = "shrink-0 border-b-[1.5px] border-transparent py-1.5 text-[15px] font-medium text-ink-2 transition-colors hover:text-ink focus-ring-inset aria-pressed:border-ink aria-pressed:text-ink aria-[current]:border-ink aria-[current]:text-ink";
const PILL = "inline-flex h-8 items-center rounded-pill px-3 text-[14px] whitespace-nowrap text-ink-2 transition-colors hover:text-ink focus-ring aria-pressed:bg-fill aria-pressed:text-ink aria-[current]:bg-fill aria-[current]:text-ink";

function Choices<T extends string>({ group: { label, choices, picked, onPick }, look, className, onNear }: { group: Group<T>; look: string; className: string; onNear?: () => void }) {
  /* The picked one can be out of sight at the end of the row. */
  const row = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const on = row.current?.querySelector<HTMLElement>("[aria-current], [aria-pressed=true]");
    if (!on) return;
    const [box, outer] = [on.getBoundingClientRect(), row.current!.getBoundingClientRect()];
    if (box.right > outer.right - 32 || box.left < outer.left) row.current!.scrollLeft += box.left - outer.left - (outer.width - box.width) / 2;
  }, [picked]);
  return (
    <div ref={row} role="group" aria-label={label} className={className}>
      {choices.map((choice) =>
        choice.href ? (
          <Link
            key={choice.id}
            href={choice.href}
            aria-current={choice.id === picked ? (onPick ? "true" : "page") : undefined}
            onClick={(e) => {
              if (!onPick || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
              e.preventDefault();
              onPick(choice.id);
            }}
            className={cn(look, choice.className)}
          >
            {choice.label}
          </Link>
        ) : (
          <button key={choice.id} type="button" aria-pressed={choice.id === picked} onPointerEnter={onNear} onClick={() => onPick?.(choice.id)} className={cn(look, choice.className)}>
            {choice.label}
          </button>
        ),
      )}
    </div>
  );
}

/* Right under the bar at the top, and at the top itself while the bar is away. */
const STUCK = "sticky top-16 z-30 bg-page/90 backdrop-blur-md transition-[top] duration-(--motion-slow) ease-plain motion-reduce:transition-none in-data-bar-away:top-0";
/* What goes on past the side fades there, and the room at the end keeps the last name clear of that. */
const FADE = "pe-8 mask-[linear-gradient(to_right,#000_calc(100%-2rem),transparent)]";

/**
 * The row above a list of pictures: what to show on the left, and more choices on the right.
 * With `stays` it runs from side to side and stays in sight while the list scrolls. A phone has
 * room for one line of it, so there only the left part stays.
 */
export function FilterRow<A extends string, B extends string, C extends string>({
  show,
  also,
  sort,
  onNear,
  stays = false,
}: {
  show: Group<A>;
  also?: Group<B>;
  /** A second choice on the right. */
  sort?: Group<C>;
  /** Someone is about to press one. */
  onNear?: () => void;
  stays?: boolean;
}) {
  const right = (
    <>
      {also && <Choices group={also} look={PILL} className="flex gap-0.5" onNear={onNear} />}
      {sort && <Choices group={sort} look={PILL} className="flex gap-0.5" onNear={onNear} />}
    </>
  );
  if (stays)
    return (
      <div className={cn("contents sm:flex sm:items-center sm:justify-between sm:gap-6 sm:py-2.5", STUCK, GUTTER)}>
        <div className={cn("min-w-0 max-sm:py-2", STUCK, "sm:static sm:bg-transparent sm:backdrop-blur-none")}>
          <Choices group={show} look={TAB} className={cn("flex gap-5 overflow-x-auto max-sm:ps-5 [scrollbar-width:none]", FADE)} onNear={onNear} />
        </div>
        <div className="flex shrink-0 items-center justify-between gap-4 max-sm:px-5 max-sm:pt-2">{right}</div>
      </div>
    );
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
      <Choices group={show} look={TAB} className="-mx-1 flex max-w-full gap-5 overflow-x-auto px-1 [scrollbar-width:none]" onNear={onNear} />
      {right}
    </div>
  );
}
