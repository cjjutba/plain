"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type RefObject } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(changed: () => void) {
  const query = matchMedia(QUERY);
  query.addEventListener("change", changed);
  return () => query.removeEventListener("change", changed);
}

/** True for people who ask for less motion. Nothing may move by itself for them. */
export const useLessMotion = () => useSyncExternalStore(subscribe, () => matchMedia(QUERY).matches, () => false);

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

/**
 * Lets go of a video when someone leaves the page. In Firefox the next page can wait forever for one that
 * just began to load. The number changes when the browser brings the page back as it was, and
 * as a part of the `key` of the video it makes a fresh one.
 */
export function useLetGo(video: RefObject<HTMLVideoElement | null>) {
  const [times, setTimes] = useState(0);
  useEffect(() => {
    const leave = () => {
      const el = video.current;
      if (!el) return;
      el.pause();
      el.removeAttribute("src");
      el.load();
    };
    const back = ({ persisted }: PageTransitionEvent) => persisted && setTimes((n) => n + 1);
    window.addEventListener("pagehide", leave);
    window.addEventListener("pageshow", back);
    return () => {
      window.removeEventListener("pagehide", leave);
      window.removeEventListener("pageshow", back);
    };
  }, [video]);
  return times;
}
