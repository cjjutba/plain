import { cn } from "@/lib/utils";

type Choice<T extends string> = { id: T; label: string; className?: string };
type Group<T extends string> = { /** What the choices are, for screen readers. */ label: string; choices: readonly Choice<T>[]; picked: T; onPick: (id: T) => void };

/** The row above a list of pictures: what to show on the left, and one more choice on the right. The library home and the products page share it. */
export function FilterRow<A extends string, B extends string>({ show, also, onNear }: { show: Group<A>; also: Group<B>; /** Someone is about to press one. */ onNear?: () => void }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
      <div role="group" aria-label={show.label} className="-mx-1 flex max-w-full gap-5 overflow-x-auto px-1 [scrollbar-width:none]">
        {show.choices.map(({ id, label, className }) => (
          <button
            key={id}
            type="button"
            aria-pressed={id === show.picked}
            onPointerEnter={onNear}
            onClick={() => show.onPick(id)}
            className={cn("shrink-0 border-b-[1.5px] border-transparent py-1.5 text-[15px] font-medium text-ink-2 transition-colors hover:text-ink focus-ring-inset aria-pressed:border-ink aria-pressed:text-ink", className)}
          >
            {label}
          </button>
        ))}
      </div>
      <div role="group" aria-label={also.label} className="flex gap-0.5">
        {also.choices.map(({ id, label, className }) => (
          <button
            key={id}
            type="button"
            aria-pressed={id === also.picked}
            onPointerEnter={onNear}
            onClick={() => also.onPick(id)}
            className={cn("h-8 rounded-pill px-3 text-[14px] text-ink-2 transition-colors hover:text-ink focus-ring aria-pressed:bg-fill aria-pressed:text-ink", className)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
