"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/** How long a pointer or the focus stays on a link before its page loads, in milliseconds. One that only passes over a list asks for nothing. */
const REST = 50;

/** The parts of the site that have pages. The files, the frames and the addresses of accounts are links too, and some of those do something when they are asked for. */
const PAGES = /^\/(?:(?:blocks|components|design-system|docs|icons|products|screens|try)(?:\/[\w/-]+)?|pricing|pro|skills)?$/;

/* People who save data get only what they ask for. */
function saves() {
  const { connection } = navigator as { connection?: { saveData?: boolean; effectiveType?: string } };
  return !!connection?.saveData || !!connection?.effectiveType?.includes("2g");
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
      if (!link || link.origin !== location.origin || link.pathname === location.pathname || !PAGES.test(link.pathname) || link.target || saves()) return;
      timer = window.setTimeout(() => router.prefetch(link.pathname + link.search, { kind: "full" }), REST);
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

/** Loads that outline once, for a list whose links don't. Without it the first click waits for the outline. */
export function LoadOutline({ href }: { href: string }) {
  const router = useRouter();
  useEffect(() => {
    if (!saves()) router.prefetch(href, { kind: "shell" });
  }, [router, href]);
  return null;
}
