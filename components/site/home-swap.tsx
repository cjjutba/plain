"use client";

import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

import { useSeen, useStill } from "./seen";

/**
 * Shows one of its items at a time, and turns to the next one while it is in view. The old
 * one goes up and out, and the new one comes from below. They are only for the eye.
 */
export function HomeSwap({ items, every = 2600, delay = 0, className }: { items: React.ReactNode[]; every?: number; /** Before the first turn, so two beside each other don't turn at once. */ delay?: number; className?: string }) {
  const [ref, seen] = useSeen<HTMLSpanElement>();
  const still = useStill();
  const [at, setAt] = useState(0);
  useEffect(() => {
    if (!seen || still) return;
    let timer = setTimeout(function next() {
      setAt((now) => now + 1);
      timer = setTimeout(next, every);
    }, every + delay);
    return () => clearTimeout(timer);
  }, [seen, still, every, delay]);
  const now = at % items.length;
  return (
    <span ref={ref} aria-hidden className={cn("relative inline-block overflow-hidden", className)}>
      {/* The next one is there already, so its picture is ready when its turn comes. */}
      {items.map((item, n) => {
        const place = (n - now + items.length) % items.length;
        const gone = place === items.length - 1 && items.length > 2;
        if (place > 1 && !gone) return null;
        return (
          <span key={n} className={cn("absolute inset-0 transition-[translate,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none", place === 0 ? "" : gone ? "-translate-y-full opacity-0" : "translate-y-full opacity-0")}>
            {item}
          </span>
        );
      })}
    </span>
  );
}
