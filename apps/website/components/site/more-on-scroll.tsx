"use client";

import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

/** How long the skeletons stay at least, so it is clear that more is on its way. */
const SHOWN_FOR = 500;
/** After this many by themselves it waits for a press. A list of thousands stays light, and what is under it can be reached. */
const PAUSE = 240;

/** How many a list that grows by `step` shows once it has the one at this place. */
export const upTo = (at: number, step: number) => Math.ceil((at + 1) / step) * step;

/** A busy browser tells several things at once, such as out of sight and then in sight. The last one is how it is now, and it says it only once. */
const inSight = (news: IntersectionObserverEntry[]) => news.at(-1)!.isIntersecting;

/** Skeletons in the columns of the list, and only their first row, however many columns there are. */
const ONE_ROW = "auto-rows-[0px] grid-rows-[auto] gap-y-0! overflow-hidden *:overflow-hidden";

/**
 * The end of a list that grows while someone scrolls: a row of skeletons, and under it a line that
 * says what happens. When that line is in the window it waits a moment and calls `onMore`. Tab and End go
 * past the list, so after those it adds nothing until someone scrolls again, and
 * the button is there for more. Put it right under the list with `key` set to what the list
 * shows, so another list starts afresh.
 */
export function MoreOnScroll({
  shown,
  total,
  ready,
  failed,
  ahead,
  onWant,
  onMore,
  grid,
  skeletons,
  className,
}: {
  /** How many the list shows. */
  shown: number;
  /** How many there are. */
  total: number;
  /** The next ones are here and can be shown at once. */
  ready: boolean;
  failed?: boolean;
  /** The next ones are there before the end comes into sight, and it never waits for a press. For a list with nothing under it. */
  ahead?: boolean;
  /** Ask for the next ones. It is called often, so it does nothing while it already asks. */
  onWant: () => void;
  /** Show them. */
  onMore: () => void;
  /** The classes of the grid the list is in. */
  grid: string;
  /** A row of list items as large as the ones that come. Extra ones are cut. */
  skeletons: React.ReactNode;
  className?: string;
}) {
  const row = useRef<HTMLUListElement>(null);
  const end = useRef<HTMLDivElement>(null);
  /* Someone pressed the button for the ones that come next. */
  const pressed = useRef(false);
  const [passed, setPassed] = useState(false);
  /* The keyboard is on the button, so it stays. */
  const [held, setHeld] = useState(false);
  /* How many there were when it last began to add by itself. */
  const [since, setSince] = useState(shown);
  /* How many there were when the end was reached. It stops being true by itself when more are shown. */
  const [reached, setReached] = useState<number>();
  const done = shown >= total;
  const byItself = !done && !passed && !failed && (ahead || shown - since < PAUSE);
  const asked = reached === shown;

  useEffect(() => {
    let past = false;
    const key = ({ key, metaKey, target }: KeyboardEvent) => {
      if (key === "Tab" || key === "End" || (metaKey && key === "ArrowDown")) {
        past = true;
        setPassed(true);
        /* What the end asked for by itself would push away what is under it. */
        if (!pressed.current) setReached(undefined);
      } else if (/^(Arrow|Page)|^Home$/.test(key) || (key === " " && target === document.body)) past = false;
      /* Any other key scrolls nothing. After Enter on the button it has to stay where the focus is. */
    };
    const hand = () => {
      past = false;
    };
    /* A view over a list scrolls by itself, and the window doesn't hear of that by itself. Anything else that scrolls says nothing about the list. */
    const scroll = ({ target }: Event) => !past && target instanceof Node && target.contains(end.current) && setPassed(false);
    const hands = ["wheel", "touchmove", "pointerdown"];
    window.addEventListener("keydown", key);
    window.addEventListener("scroll", scroll, { passive: true, capture: true });
    for (const name of hands) window.addEventListener(name, hand, { passive: true });
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("scroll", scroll, { capture: true });
      for (const name of hands) window.removeEventListener(name, hand);
    };
  }, []);

  useEffect(() => {
    if (!byItself) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    /* A view over a list scrolls by itself, and room around the window counts for nothing in there. */
    const root = end.current!.closest('[data-item-view="open"]');
    /* The next ones are asked for a little ahead, so the wait at the end is short. */
    const near = new IntersectionObserver((news) => inSight(news) && !ready && onWant(), { root, rootMargin: `0px 0px ${ahead ? "2400px" : "1200px"}` });
    /* Above the window counts too: someone can jump past it. */
    const here = new IntersectionObserver((news) => inSight(news) && (timer ??= setTimeout(() => setReached(shown), ahead ? 0 : SHOWN_FOR)), { root, rootMargin: `1000000px 0px ${ahead ? "1600px" : "0px"}` });
    near.observe(row.current!);
    here.observe(end.current!);
    return () => {
      near.disconnect();
      here.disconnect();
      clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `onWant` is new each time, and a new observer is only needed when the end has moved
  }, [byItself, shown]);

  useEffect(() => {
    if (asked && ready) onMore();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `onMore` is new each time
  }, [asked, ready]);
  /* What came can be too little, so this looks after every change until there is enough. */
  useEffect(() => {
    if (asked && !ready && !failed) onWant();
  });

  /* The button that was pressed is gone, so whoever uses the keyboard goes on from here. */
  useEffect(() => {
    if (done && pressed.current && document.activeElement === document.body) end.current?.focus({ preventScroll: true });
    pressed.current = false;
  }, [done, shown]);

  const waits = byItself || (asked && !failed);
  return (
    /* The browser may not hold it in place, or what comes above it would never be seen. */
    <div className={cn("[overflow-anchor:none]", className)}>
      {!done && (
        <ul ref={row} role="list" aria-hidden="true" className={cn(grid, ONE_ROW, !waits && "opacity-40 [&_*]:animate-none!")}>
          {skeletons}
        </ul>
      )}
      <div ref={end} tabIndex={-1} className="mt-6 flex min-h-12 flex-wrap items-center justify-center gap-x-4 gap-y-3 text-[15px] text-ink-2 tabular-nums outline-none">
        <p role="status" className="flex items-center gap-2.5 empty:hidden">
          {done ? (
            `That is all ${total}.`
          ) : failed ? (
            "The next ones did not load."
          ) : waits ? (
            <>
              <Spinner role="presentation" aria-label={undefined} aria-hidden="true" />
              Loading more
            </>
          ) : null}
        </p>
        {!done && (!waits || passed || held) && (
          <Button
            size="lg"
            variant="secondary"
            onPointerEnter={() => !ready && !failed && onWant()}
            onFocus={(event) => setHeld(event.currentTarget.matches(":focus-visible"))}
            onBlur={() => setHeld(false)}
            onClick={() => {
              pressed.current = true;
              if (!ready) onWant();
              setSince(shown);
              setReached(shown);
            }}
          >
            {failed ? "Try again" : "Show more"}
          </Button>
        )}
        {!done && !waits && !failed && total < Infinity && (
          <p>
            {shown} of {total}
          </p>
        )}
      </div>
    </div>
  );
}
