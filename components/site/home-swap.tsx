"use client";

import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

import { useSeen, useStill } from "./seen";

/** Counts the turns of something that moves by itself, while it is in view and nothing asks it to stand still. */
export function useTurns<T extends Element>(every: number, delay = 0) {
  const [ref, seen] = useSeen<T>();
  const still = useStill();
  const [turn, setTurn] = useState(0);
  useEffect(() => {
    if (!seen || still) return;
    let timer = setTimeout(function next() {
      setTurn((now) => now + 1);
      timer = setTimeout(next, every);
    }, every + delay);
    return () => clearTimeout(timer);
  }, [seen, still, every, delay]);
  return [ref, turn] as const;
}

/*
 * How one item gives way to the next. What is on show always covers its whole place or has nothing
 * behind it, so no edge ever runs across it.
 */
const MOVES = {
  /* For a sign on a tile. The tile stands still, and the old sign is gone before the new one is there. */
  sign: { now: "duration-500 delay-150", next: "scale-75 opacity-0", old: "scale-75 opacity-0 duration-200" },
  /* For a picture. The new one settles over the old one, which stays whole until it is covered. */
  fade: { now: "z-1 duration-900", next: "scale-[1.04] opacity-0", old: "opacity-0 duration-0 delay-900" },
  /* For a sheet that comes from under the edge of its card, while the old one steps back. */
  rise: { now: "z-1 duration-1000", next: "translate-y-full", old: "scale-[0.94] opacity-0 duration-600 delay-200" },
};

/** One of the items, and the next one waiting. */
function Items({ items, move, turn }: { items: React.ReactNode[]; move: keyof typeof MOVES; turn: number }) {
  const now = turn % items.length;
  /* The next one is there already, so its picture is ready when its turn comes. */
  return items.map((item, n) => {
    const place = (n - now + items.length) % items.length;
    const at = place === 0 ? "now" : place === 1 ? "next" : place === items.length - 1 && turn > 0 ? "old" : undefined;
    if (!at) return null;
    return (
      <span key={n} className={cn("absolute inset-0 transition-[translate,scale,opacity] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none", MOVES[move][at])}>
        {item}
      </span>
    );
  });
}

/** Shows one of its items at a time, and turns to the next one while it is in view. They are only for the eye. */
export function HomeSwap({ items, move, every = 2600, delay = 0, className }: { items: React.ReactNode[]; move: keyof typeof MOVES; every?: number; /** Before the first turn, so two beside each other don't turn at once. */ delay?: number; className?: string }) {
  const [ref, turn] = useTurns<HTMLSpanElement>(every, delay);
  return (
    <span ref={ref} aria-hidden className={cn("relative isolate inline-block", className)}>
      <Items items={items} move={move} turn={turn} />
    </span>
  );
}

/** Two phones that turn one after the other. They share one count and start two apart, so they never show the same screen. */
export function HomePhones({ items }: { items: React.ReactNode[] }) {
  const [ref, turn] = useTurns<HTMLSpanElement>(2200);
  const phone = "relative isolate h-[400px] w-[180px]";
  return (
    <span ref={ref} aria-hidden className="absolute inset-x-0 top-7 flex justify-center gap-4">
      <span className={phone}>
        <Items items={items} move="rise" turn={Math.ceil(turn / 2)} />
      </span>
      <span className={phone}>
        <Items items={[...items.slice(2), ...items.slice(0, 2)]} move="rise" turn={Math.floor(turn / 2)} />
      </span>
    </span>
  );
}
