"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";
const EVENT = "plain:stop";
let stopped = false;

function subscribe(changed: () => void) {
  const query = matchMedia(QUERY);
  query.addEventListener("change", changed);
  window.addEventListener(EVENT, changed);
  return () => {
    query.removeEventListener("change", changed);
    window.removeEventListener(EVENT, changed);
  };
}

/** Everything on the home page that moves by itself stops with one button, and starts again with it. */
export function setStopped(stop: boolean) {
  stopped = stop;
  window.dispatchEvent(new Event(EVENT));
}
export const useStopped = () => useSyncExternalStore(subscribe, () => stopped, () => false);
/** True for people who ask for less motion. */
export const useLessMotion = () => useSyncExternalStore(subscribe, () => matchMedia(QUERY).matches, () => false);

/** True when nothing may move by itself. */
export function useStill() {
  const less = useLessMotion();
  const stop = useStopped();
  return less || stop;
}

/** True while the element is in the window, so nothing moves where nobody looks. It is never there while it is hidden. */
export function useSeen<T extends Element>(amount = 0.3) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const watch = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: amount });
    watch.observe(el);
    return () => watch.disconnect();
  }, [amount]);
  return [ref, seen] as const;
}
