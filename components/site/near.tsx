"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

import { WHOLE_PAGES } from "@/lib/ahead";

/** How long a pointer or the focus stays on a link before its page loads, in milliseconds. One that only passes over a list asks for nothing. */
const REST = 50;

/**
 * How to ask for a whole page ahead. On Cloudflare a page is a file, and "shell" brings all of it. There Next asks for
 * "full" at the address of the page itself, gets the HTML, and a click on that link then waits for good.
 */
export const WHOLE = { kind: WHOLE_PAGES ? "shell" : "full" } as const;

/** The parts of the site that have pages. The files, the frames and the addresses of accounts are links too, and some of those do something when they are asked for. A test fails when a new part is not here. */
export const PAGES = /^\/(?:(?:blocks|components|design-system|docs|icons|products|screens|try)(?:\/[\w/-]+)?|pricing|privacy|pro|refunds|skills|terms)?$/;

/** People who save data get only what they ask for, and offline there is nothing to get. */
export function saves() {
  const { connection, onLine } = navigator as { connection?: { saveData?: boolean; effectiveType?: string }; onLine?: boolean };
  return onLine === false || !!connection?.saveData || !!connection?.effectiveType?.includes("2g");
}

/** The address of the page a link leads to, if it is another page of the site. */
export function pageOf(link: HTMLAnchorElement) {
  const { origin, pathname, search, target } = link;
  return origin === location.origin && pathname !== location.pathname && PAGES.test(pathname) && !target ? pathname + search : undefined;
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
      timer = window.setTimeout(() => router.prefetch(href, WHOLE), REST);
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
 * For a phone where the links of a list load nothing by themselves (WHOLE_PAGES in lib/ahead.ts). A finger does
 * not rest on a link before it taps, so the first pages in view load once the one that opened has nothing left to do.
 */
export function LoadFirst() {
  const router = useRouter();
  const path = usePathname();
  useEffect(() => {
    let stop: (() => void) | undefined;
    let left = false;
    /* On its own, because only one copy of the site needs it and this file is on every page. */
    import("./quiet").then(
      (quiet) => {
        if (!left) stop = quiet.loadFirst(router, path);
      },
      () => {},
    );
    return () => {
      left = true;
      stop?.();
    };
  }, [router, path]);
  return null;
}
