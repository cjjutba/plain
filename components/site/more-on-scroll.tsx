"use client";

import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

/** How long the skeletons stay at least where nobody has scrolled yet, so it is clear that more is on its way. */
const SHOWN_FOR = 500;
/** After this many by themselves it waits for a press. A list of thousands stays light, and the footer can be reached. */
const PAUSE = 240;

/** Skeletons in the columns of the list, and only their first row, however many columns there are. */
const ONE_ROW = "auto-rows-[0px] grid-rows-[auto] gap-y-0! overflow-hidden *:overflow-hidden";

/**
 * The end of a list that grows while someone scrolls: a row of skeletons, and under it a line that
 * says what happens. It calls `onMore` a little ahead of the window, so someone who scrolls only sees
 * the skeletons when the next ones are not here yet. Tab and End go
 * past the list to the footer, so after those it adds nothing until someone scrolls again, and
 * the button is there for more. Put it right under the list with `key` set to what the list
 * shows, so another list starts afresh.
 */
export function MoreOnScroll({
  shown,
  total,
  ready,
  failed,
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
  /** Ask for the next ones. It is called often, also while some are still here, so it does nothing while it already asks or has enough. */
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
  /* Nothing is added ahead before the first scroll, so a page starts with no more than it had. */
  const [moved, setMoved] = useState(false);
  /* The keyboard is on the button, so it stays. */
  const [held, setHeld] = useState(false);
  /* How many there were when it last began to add by itself. */
  const [since, setSince] = useState(shown);
  /* How many there were when the end was reached. It stops being true by itself when more are shown. */
  const [reached, setReached] = useState<number>();
  const done = shown >= total;
  const byItself = !done && !passed && !failed && shown - since < PAUSE;
  const asked = reached === shown;

  useEffect(() => {
    let past = false;
    const key = ({ key, metaKey, target }: KeyboardEvent) => {
      if (key === "Tab" || key === "End" || (metaKey && key === "ArrowDown")) {
        past = true;
        setPassed(true);
        /* What the end asked for by itself would push the footer away. */
        if (!pressed.current) setReached(undefined);
      } else if (/^(Arrow|Page)|^Home$/.test(key) || (key === " " && target === document.body)) past = false;
      /* Any other key scrolls nothing. After Enter on the button it has to stay where the focus is. */
    };
    const hand = () => {
      past = false;
    };
    const scroll = () => {
      if (past) return;
      setPassed(false);
      setMoved(true);
    };
    const hands = ["wheel", "touchmove", "pointerdown"];
    window.addEventListener("keydown", key);
    window.addEventListener("scroll", scroll, { passive: true });
    for (const name of hands) window.addEventListener(name, hand, { passive: true });
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("scroll", scroll);
      for (const name of hands) window.removeEventListener(name, hand);
    };
  }, []);

  useEffect(() => {
    if (!byItself) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    /* The next ones are asked for a little ahead, and shown there too once they are here. Above the window counts too: someone can jump past it. */
    const near = new IntersectionObserver(
      ([{ isIntersecting }]) => {
        if (!isIntersecting) return;
        if (!ready || moved) onWant();
        if (ready && moved) setReached(shown);
      },
      { rootMargin: "1000000px 0px 1200px" },
    );
    const here = new IntersectionObserver(([{ isIntersecting }]) => isIntersecting && (timer ??= setTimeout(() => setReached(shown), SHOWN_FOR)), { rootMargin: "1000000px 0px 0px" });
    near.observe(row.current!);
    here.observe(end.current!);
    return () => {
      near.disconnect();
      here.disconnect();
      clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `onWant` is new each time, and a new observer is only needed when the end has moved
  }, [byItself, shown, ready, moved]);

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
        {!done && !waits && !failed && (
          <p>
            {shown} of {total}
          </p>
        )}
      </div>
    </div>
  );
}
