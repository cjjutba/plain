"use client";

import { cn } from "@/lib/utils";

import { useTurns } from "./home-swap";

/* Where a tile is, counted from the one in the middle. The ones further away wait there unseen. */
const PLACES: Record<number, string> = {
  [-1]: "-translate-x-[118px] scale-[0.8] opacity-40",
  0: "z-1",
  1: "translate-x-[118px] scale-[0.8] opacity-40",
};

/**
 * A row of tiles that glides one place to the left at a time. The one in the middle is the largest.
 * will-change keeps a tile and its icon in one piece: without it Safari draws the icon off its middle after a move.
 */
export function HomeDeck({ items }: { items: React.ReactNode[] }) {
  const [ref, turn] = useTurns<HTMLSpanElement>(2800);
  return (
    <span ref={ref} className="absolute inset-0 grid place-items-center">
      {items.map((item, n) => {
        const far = (((n - turn) % items.length) + items.length) % items.length;
        const place = far > items.length / 2 ? far - items.length : far;
        return (
          <span key={n} className={cn("col-start-1 row-start-1 size-[116px] will-change-transform transition-[translate,scale,opacity] duration-1000 ease-[cubic-bezier(0.45,0,0.15,1)] motion-reduce:transition-none", PLACES[place] ?? cn("scale-[0.6] opacity-0", place < 0 ? "-translate-x-[204px]" : "translate-x-[204px]"))}>
            {item}
          </span>
        );
      })}
    </span>
  );
}
