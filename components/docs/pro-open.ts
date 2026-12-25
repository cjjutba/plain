"use client";

import { useEffect, useState } from "react";

import { PRO_URL } from "@/lib/site";

const LOCAL = /^https?:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/;

/* Next to the site on one computer (pnpm dev:pro) it has no lock, and that it answers is enough. */
const answers = () => fetch(`${PRO_URL}/robots.txt`, { mode: "no-cors", cache: "no-store" }).then(() => true);
/* Online it has a lock. A locked one answers too, so it has to say that it is open for this browser. */
const isOpen = () =>
  fetch(`${PRO_URL}/open`, { credentials: "include", cache: "no-store" })
    .then((answer) => answer.json())
    .then((said: { open?: boolean }) => said.open === true);

/** True when this browser may use Plain Pro live, at PRO_URL. Always false where PRO_URL is not set. This is the one place that decides between a picture and the real thing. */
export function useProOpen() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!PRO_URL) return;
    let here = true;
    const local = LOCAL.test(PRO_URL);
    const ask = () => void (local ? answers() : isOpen()).then((yes) => here && setOpen(yes), () => here && setOpen(false));
    ask();
    /* It may start, or be unlocked in another tab, after the page did. */
    const again = local ? window.setInterval(ask, 5000) : undefined;
    if (!local) window.addEventListener("focus", ask);
    return () => {
      here = false;
      window.clearInterval(again);
      window.removeEventListener("focus", ask);
    };
  }, []);
  return open;
}
