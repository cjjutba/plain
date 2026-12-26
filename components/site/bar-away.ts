"use client";

import { useEffect } from "react";

/** A longer way than this at once is a link to a heading or the way back, and nobody scrolling. */
const JUMP = 400;
/** How long the page is still before a bar that is half way goes to the nearest side. */
const REST = 120;

/**
 * Lets the bar at the top leave and come back with the page, as far as the page itself moves.
 *
 * The bar sticks to the top of a box that starts where the page starts, and it can't leave that box.
 * So where the box ends says when the bar goes: the browser moves it there with the page, also while
 * this code is busy. This only moves the end along, so that it is never above the window or more
 * than a bar below its top. nav.tsx makes the box as tall as the page where the bar has to stay.
 */
export function useBarAway(bar: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = bar.current!;
    const box = el.parentElement!;
    const root = document.documentElement;
    /* Safari scrolls past both ends and back again. */
    const place = () => Math.max(0, Math.min(scrollY, root.scrollHeight - innerHeight));
    let last = place();
    let end = last + el.offsetHeight;
    let fingers = 0;
    let timer: ReturnType<typeof setTimeout>;

    /** `ahead` keeps a row under the bar from falling behind it. The browser can be a frame further than this code. */
    const put = (to: number, y: number, ahead = 0, time = "0s") => {
      const tall = el.offsetHeight;
      end = Math.round(Math.max(tall, y, Math.min(to, y + tall)));
      box.style.setProperty("--bar-end", `${end}px`);
      for (const { style } of document.querySelectorAll<HTMLElement>("[data-row-stays]")) {
        style.setProperty("--bar-room", `${Math.max(0, Math.min(end - y - ahead, tall))}px`);
        style.setProperty("--bar-time", time);
      }
    };
    /** The rest of the way, from where it is now. */
    const glide = (to: number) => {
      const y = place();
      const was = Math.min(0, end - el.offsetHeight - y);
      put(to, y, 0, "var(--motion-slow)");
      const way = was - Math.min(0, end - el.offsetHeight - y);
      if (!way) return;
      el.style.setProperty("--bar-way", `${way}px`);
      /* Reading a size in between starts the move in app/site.css again. */
      el.removeAttribute("data-glides");
      void el.offsetWidth;
      el.setAttribute("data-glides", "");
    };
    const settle = () => {
      const y = place();
      /* It moved, and the browser is about to say so. Then it isn't still, and the wait starts again. */
      if (y !== last) return;
      const tall = el.offsetHeight;
      const seen = box.clientHeight - y;
      glide(y >= tall && seen < tall / 2 ? y : y + tall);
    };
    const wait = () => {
      clearTimeout(timer);
      if (!fingers) timer = setTimeout(settle, REST);
    };
    const onScroll = () => {
      const y = place();
      const way = y - last;
      last = y;
      const to = box.clientHeight + (Math.abs(way) > JUMP ? way : 0);
      put(to, y, to < y + el.offsetHeight ? Math.max(0, way) : 0);
      wait();
    };
    const onTouch = (e: TouchEvent) => {
      fingers = e.touches.length;
      wait();
    };
    const show = () => end - place() < el.offsetHeight && glide(Infinity);
    const events = ["touchstart", "touchend", "touchcancel"] as const;

    put(end, last);
    el.addEventListener("focusin", show);
    window.addEventListener("scroll", onScroll, { passive: true });
    for (const event of events) window.addEventListener(event, onTouch, { passive: true });
    return () => {
      clearTimeout(timer);
      put(Infinity, place());
      box.style.removeProperty("--bar-end");
      el.removeEventListener("focusin", show);
      window.removeEventListener("scroll", onScroll);
      for (const event of events) window.removeEventListener(event, onTouch);
    };
  }, [bar]);
}
