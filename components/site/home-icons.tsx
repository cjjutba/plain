"use client";

import { useEffect } from "react";

import { useTurns } from "./home-swap";

/** Plays the motion of its icons one after another, all over the place, with a rest after each round. */
export function HomeIcons({ children, className }: { children: React.ReactNode; className?: string }) {
  const [ref, turn] = useTurns<HTMLSpanElement>(480);
  useEffect(() => {
    const icons = ref.current?.querySelectorAll("svg");
    if (!turn || !icons?.length) return;
    const at = turn % (icons.length + 4);
    /* An icon plays when it is pointed at. Steps of seven never have two neighbours in a row. */
    if (at < icons.length) icons[(at * 7) % icons.length].dispatchEvent(new PointerEvent("pointerenter"));
  }, [turn, ref]);
  return (
    <span ref={ref} className={className}>
      {children}
    </span>
  );
}
