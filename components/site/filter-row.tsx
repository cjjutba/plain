import Link from "next/link";

import { cn } from "@/lib/utils";

type Choice<T extends string> = { id: T; label: string; /** It has a page of its own, so it is a link. */ href?: string; className?: string };
type Group<T extends string> = { /** What the choices are, for screen readers. */ label: string; choices: readonly Choice<T>[]; picked: T; onPick?: (id: T) => void };

const TAB = "shrink-0 border-b-[1.5px] border-transparent py-1.5 text-[15px] font-medium text-ink-2 transition-colors hover:text-ink focus-ring-inset aria-pressed:border-ink aria-pressed:text-ink aria-[current=page]:border-ink aria-[current=page]:text-ink";
const PILL = "inline-flex h-8 items-center rounded-pill px-3 text-[14px] text-ink-2 transition-colors hover:text-ink focus-ring aria-pressed:bg-fill aria-pressed:text-ink aria-[current=page]:bg-fill aria-[current=page]:text-ink";

function Choices<T extends string>({ group: { label, choices, picked, onPick }, look, className, onNear }: { group: Group<T>; look: string; className: string; onNear?: () => void }) {
  return (
    <div role="group" aria-label={label} className={className}>
      {choices.map((choice) =>
        choice.href ? (
          <Link key={choice.id} href={choice.href} aria-current={choice.id === picked ? "page" : undefined} className={cn(look, choice.className)}>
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

/** The row above a list of pictures: what to show on the left, and one more choice on the right. The library home and the products page share it. */
export function FilterRow<A extends string, B extends string>({ show, also, onNear }: { show: Group<A>; also?: Group<B>; /** Someone is about to press one. */ onNear?: () => void }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
      <Choices group={show} look={TAB} className="-mx-1 flex max-w-full gap-5 overflow-x-auto px-1 [scrollbar-width:none]" onNear={onNear} />
      {also && <Choices group={also} look={PILL} className="flex gap-0.5" onNear={onNear} />}
    </div>
  );
}
