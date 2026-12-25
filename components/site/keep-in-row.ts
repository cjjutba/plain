import { useEffect, useRef } from "react";

/** For a row that is wider than its box: brings the one that matches into it when `now` changes, without moving the page. */
export function useKeepInRow<T extends HTMLElement>(match: string, now: string) {
  const row = useRef<T>(null);
  useEffect(() => {
    const box = row.current;
    const one = box?.querySelector(match);
    if (!box || !one) return;
    const a = one.getBoundingClientRect();
    const b = box.getBoundingClientRect();
    if (a.left < b.left || a.right > b.right) box.scrollLeft += a.left - b.left - (b.width - a.width) / 2;
  }, [match, now]);
  return row;
}
