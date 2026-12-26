"use client";

import { useEffect, useState } from "react";

import type { Mode } from "@/lib/look";
import { PRO_URL } from "@/lib/site";

/** Plain Pro next to the site on one computer (pnpm dev:pro). */
const LOCAL = /^https?:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/.test(PRO_URL ?? "");

/** Open, with the address of each product that has its own, by the name of the product. False when it is closed. */
type Answer = { addresses: Record<string, string> } | false;

/* On one computer it is enough that it answers. */
const answers = () => fetch(`${PRO_URL}/robots.txt`, { mode: "no-cors", cache: "no-store" }).then((): Answer => ({ addresses: {} }));
/* Online it can be closed for a while. */
const isOpen = () =>
  fetch(`${PRO_URL}/open.json`, { cache: "no-store", signal: AbortSignal.timeout(4000) })
    .then((answer) => answer.json())
    .then((said: { open?: boolean; addresses?: Record<string, string> }): Answer => said.open === true && { addresses: said.addresses ?? {} });

/* Online it is asked once for each page load. A question that failed is asked again. */
let asked: Promise<Answer> | undefined;
let known: Answer | undefined = PRO_URL ? undefined : false;
const ask = () =>
  (asked = LOCAL ? answers() : (asked ?? isOpen())).then(
    (answer) => (known = answer),
    () => ((asked = undefined), (known = false as const)),
  );

function useAnswer() {
  const [answer, setAnswer] = useState(known);
  useEffect(() => {
    if (!PRO_URL) return;
    let here = true;
    /* On one computer it is asked again and again, and only a new answer draws the page again. */
    const look = () => void ask().then((next) => here && setAnswer((last) => (last && next && LOCAL ? last : next)));
    look();
    /* It may start after the page did. */
    const again = LOCAL ? window.setInterval(look, 5000) : undefined;
    return () => {
      here = false;
      window.clearInterval(again);
    };
  }, []);
  return answer;
}

/**
 * True when Plain Pro runs live at PRO_URL, false when there are only pictures, and undefined until
 * that is known. This is the one place that decides between the two. `apart` is for the screens that
 * belong to no product: online there are only the products.
 */
export function useProOpen(apart = false) {
  const answer = useAnswer();
  return apart && !LOCAL ? false : answer && true;
}

/**
 * Where something of Plain Pro opens in a tab of its own. A page of a product (inApp in pro-page.tsx) is at the address
 * of that product, and all the rest is at PRO_URL. Undefined while it isn't open. A frame always uses PRO_URL.
 */
export function useOwnTab(live: string, mode: Mode) {
  const answer = useAnswer();
  if (!answer) return undefined;
  const product = /^\/preview\?to=%2F(\w+)/.exec(live)?.[1];
  return `${(product && answer.addresses[product]) || PRO_URL}${withMode(live, mode)}`;
}

export const withMode = (live: string, mode: Mode) => `${live}${live.includes("?") ? "&" : "?"}mode=${mode}`;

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
