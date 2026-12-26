"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { pageOf, saves } from "./near";

/* What loads ahead by itself, once the page that opened has nothing left to do. */

/** How many pages a phone loads ahead where links load nothing by themselves. */
const FIRST = 3;

/** Runs once the page has loaded and has nothing left to do. Safari can't say when that is. */
function whenQuiet(run: () => void) {
  let stop = () => window.removeEventListener("load", wait);
  function wait() {
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(run);
      stop = () => window.cancelIdleCallback(id);
    } else {
      const id = window.setTimeout(run, 200);
      stop = () => window.clearTimeout(id);
    }
  }
  if (document.readyState === "complete") wait();
  else window.addEventListener("load", wait, { once: true });
  return () => stop();
}

/**
 * Loads that outline once, for a list whose links don't. Without it the first click waits for the outline.
 * It comes after the page itself. Someone who rests on a link before that gets it with the page they rest on.
 */
export function LoadOutline({ href }: { href: string }) {
  const router = useRouter();
  useEffect(
    () =>
      whenQuiet(() => {
        if (!saves()) router.prefetch(href, { kind: "shell" });
      }),
    [router, href],
  );
  return null;
}

/** The first pages in view, for a phone. LoadFirst in near.tsx says when. */
export function loadFirst(router: ReturnType<typeof useRouter>, path: string) {
  if (!window.matchMedia("(hover: none)").matches) return;
  return whenQuiet(() => {
    if (saves()) return;
    const pages = new Set<string>();
    for (const link of document.querySelectorAll<HTMLAnchorElement>("main a[href]")) {
      const { top, bottom, width } = link.getBoundingClientRect();
      const href = width > 0 && bottom > 0 && top < window.innerHeight && pageOf(link);
      if (href) pages.add(href);
    }
    /* On a list, what it lists comes before the other links above it. */
    const inside = (href: string) => Number(path !== "/" && href.startsWith(`${path}/`));
    const first = [...pages].sort((a, b) => inside(b) - inside(a)).slice(0, FIRST);
    for (const href of first) router.prefetch(href, { kind: "full" });
  });
}
