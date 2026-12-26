"use client";

import { useEffect, useState } from "react";

import { PRO_URL } from "@/lib/site";

/** Plain Pro next to the site on one computer (pnpm dev:pro). */
const LOCAL = /^https?:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/.test(PRO_URL ?? "");

/* On one computer it is enough that it answers. */
const answers = () => fetch(`${PRO_URL}/robots.txt`, { mode: "no-cors", cache: "no-store" }).then(() => true);
/* Online it can be closed for a while. */
const isOpen = () =>
  fetch(`${PRO_URL}/open.json`, { cache: "no-store", signal: AbortSignal.timeout(4000) })
    .then((answer) => answer.json())
    .then((said: { open?: boolean }) => said.open === true);

/* Online it is asked once for each page load. A question that failed is asked again. */
let asked: Promise<boolean> | undefined;
let known: boolean | undefined = PRO_URL ? undefined : false;
const ask = () =>
  (asked = LOCAL ? answers() : (asked ?? isOpen())).then(
    (yes) => (known = yes),
    () => ((asked = undefined), (known = false)),
  );

/**
 * True when Plain Pro runs live at PRO_URL, false when there are only pictures, and undefined until
 * that is known. This is the one place that decides between the two. `apart` is for the screens that
 * belong to no product: online there are only the products.
 */
export function useProOpen(apart = false) {
  const [open, setOpen] = useState(known);
  useEffect(() => {
    if (!PRO_URL) return;
    let here = true;
    const look = () => void ask().then((yes) => here && setOpen(yes));
    look();
    /* It may start after the page did. */
    const again = LOCAL ? window.setInterval(look, 5000) : undefined;
    return () => {
      here = false;
      window.clearInterval(again);
    };
  }, []);
  return apart && !LOCAL ? false : open;
}

/** What an app in a frame may use: its own Copy buttons and its own full screen. */
export const PRO_ALLOWS = "clipboard-write; fullscreen";

/** True while the page is on the screen. Next keeps a page you left, hidden, and an app would run on in it. */
export function useHere() {
  const [here, setHere] = useState(false);
  useEffect(() => {
    queueMicrotask(() => setHere(true));
    return () => setHere(false);
  }, []);
  return here;
}
