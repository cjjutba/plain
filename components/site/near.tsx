"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

/** How long a pointer or the focus stays on a link before its page loads, in milliseconds. One that only passes over a list asks for nothing. */
const REST = 50;

/** The parts of the site that have pages. The files, the frames and the addresses of accounts are links too, and some of those do something when they are asked for. A test fails when a new part is not here. */
export const PAGES = /^\/(?:(?:blocks|components|design-system|docs|icons|products|screens|try)(?:\/[\w/-]+)?|pricing|privacy|pro|refunds|terms)?$/;

/** How many pages a phone loads ahead where links load nothing by themselves. */
const FIRST = 3;

/* People who save data get only what they ask for, and offline there is nothing to get. */
function saves() {
  const { connection, onLine } = navigator as { connection?: { saveData?: boolean; effectiveType?: string }; onLine?: boolean };
  return onLine === false || !!connection?.saveData || !!connection?.effectiveType?.includes("2g");
}

/** The address of the page a link leads to, if it is another page of the site. */
function pageOf(link: HTMLAnchorElement) {
  const { origin, pathname, search, target } = link;
  return origin === location.origin && pathname !== location.pathname && PAGES.test(pathname) && !target ? pathname + search : undefined;
}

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
 * Loads a page when someone rests on a link to it, with a pointer, a finger or the focus. By itself
 * a link loads only the outline that all pages of a kind share, and the rest came after the click.
 * One listener for the whole site, so a link needs nothing. Next keeps what it has, so it asks once.
 */
export function LoadNear() {
  const router = useRouter();
  useEffect(() => {
    let timer = 0;
    let focused = false;
    let at = "";
    const near = (e: Event) => {
      /* Tab scrolls too, and that is no reason to stop. */
      if (e.type === "scroll" && focused) return;
      if (e.type === "pointerover" || e.type === "pointermove") {
        const { clientX, clientY } = e as PointerEvent;
        const was = at;
        at = `${clientX} ${clientY}`;
        /* When a page scrolls under a pointer that stands still, the browser says that it moved. */
        if (at === was) return;
      }
      focused = e.type === "focusin";
      window.clearTimeout(timer);
      const link = e.type !== "pointercancel" && e.target instanceof Element && e.target.closest<HTMLAnchorElement>("a[href]");
      const href = link && pageOf(link);
      if (!href || saves()) return;
      timer = window.setTimeout(() => router.prefetch(href, { kind: "full" }), REST);
    };
    /* A move or a scroll starts the wait again. A finger that scrolls ends with pointercancel. */
    const events = ["pointerover", "pointermove", "pointerdown", "pointercancel", "scroll", "focusin"];
    for (const name of events) document.addEventListener(name, near, { capture: true, passive: true });
    return () => {
      window.clearTimeout(timer);
      for (const name of events) document.removeEventListener(name, near, true);
    };
  }, [router]);
  return null;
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

/**
 * For a phone where the links of a list load nothing by themselves (WHOLE_PAGES in lib/ahead.ts). A finger does
 * not rest on a link before it taps, so the first pages in view load once the one that opened has nothing left to do.
 */
export function LoadFirst() {
  const router = useRouter();
  const path = usePathname();
  useEffect(() => {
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
  }, [router, path]);
  return null;
}
