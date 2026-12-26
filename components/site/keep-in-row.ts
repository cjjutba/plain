import { useEffect, useRef } from "react";

/** For a row that is wider than its box: brings the one that matches into it when `now` changes or the box does, without moving the page. It keeps clear of the box's scroll padding. */
export function useKeepInRow<T extends HTMLElement>(match: string, now: string) {
  const row = useRef<T>(null);
  useEffect(() => {
    const box = row.current;
    if (!box) return;
    const keep = () => {
      const one = box.querySelector(match);
      if (!one) return;
      const a = one.getBoundingClientRect();
      const b = box.getBoundingClientRect();
      const { scrollPaddingLeft, scrollPaddingRight } = getComputedStyle(box);
      /* It is "auto" where there is none. */
      if (a.left < b.left + (parseFloat(scrollPaddingLeft) || 0) || a.right > b.right - (parseFloat(scrollPaddingRight) || 0)) box.scrollLeft += a.left - b.left - (b.width - a.width) / 2;
    };
    keep();
    const watch = new ResizeObserver(keep);
    watch.observe(box);
    return () => watch.disconnect();
  }, [match, now]);
  return row;
}
