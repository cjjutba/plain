"use client";

import { useEffect } from "react";

/** How far down hides the bar, how far up brings it back, and how near the top it always shows. */
const DOWN = 64;
const UP = 4;
const TOP = 160;
/** A longer way than this at once is a link to a heading or the way back, and nobody scrolling. */
const JUMP = 400;

/**
 * Hides the bar at the top while someone reads down, and brings it back when they scroll up.
 * It stays beside a sidebar (data-rail): the two are one frame. A phone has no sidebar on screen,
 * so there it hides on every page. It only marks <html>, and app/site.css moves the bar.
 */
export function useBarAway(bar: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = document.documentElement;
    const set = (away: boolean) => root.toggleAttribute("data-bar-away", away);
    const show = () => set(false);
    let last = scrollY;
    /** The highest place since it came back, or the lowest since it left. */
    let from = last;
    const onScroll = () => {
      /* Safari scrolls past both ends and back again. */
      const y = Math.min(Math.max(scrollY, 0), root.scrollHeight - innerHeight);
      const away = root.hasAttribute("data-bar-away");
      const rail = document.querySelector<HTMLElement>("[data-rail]")?.offsetWidth;
      if (Math.abs(y - last) > JUMP) from = y;
      last = y;
      from = away ? Math.max(from, y) : Math.min(from, y);
      if (away ? !rail && y >= from - UP && y > TOP : rail || y <= from + DOWN || y <= TOP || bar.current?.querySelector("[aria-expanded=true], :focus-visible")) return;
      set(!away);
      from = y;
    };
    const el = bar.current;
    el?.addEventListener("focusin", show);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      show();
      el?.removeEventListener("focusin", show);
      window.removeEventListener("scroll", onScroll);
    };
  }, [bar]);
}
