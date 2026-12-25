"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import { Demo } from "./demos";

/*
 * A demo that loads when its card comes near the window. The components page
 * has dozens of them, and loading all of them at once is more code than the rest
 * of the site. `now` draws it on the server, for the cards people see first.
 */
export function NearDemo({ name, now = false }: { name: string; now?: boolean }) {
  const [near, setNear] = useState(now);
  const mark = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const box = mark.current?.parentElement;
    if (near || !box) return;
    const seen = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && setNear(true), { rootMargin: "600px 0px" });
    seen.observe(box);
    return () => seen.disconnect();
  }, [near]);

  return near ? <Demo name={name} /> : <span ref={mark} hidden />;
}

/*
 * The stage of a card, where the demo works. The card is a link, and its ::after
 * covers it. A demo with something to use stands above that, and one that is only
 * to look at stays under it, so a click on it opens the page.
 *
 * It is one of dozens on a long page, so three things differ from the page of a component:
 * a sample link goes nowhere, Tab leaves the code editor, and a scroll that reaches
 * the end of a list goes on down the page.
 */
export function CardStage({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      onClick={(event) => (event.target as Element).closest('a[href="#"]') && event.preventDefault()}
      onKeyDownCapture={(event) => event.key === "Tab" && (event.target as Element).closest("[data-slot=code-editor]") && event.stopPropagation()}
      className={cn("**:overscroll-auto", className)}
    >
      {/* The space beside the demo is the card's, so only the demo itself takes the pointer. */}
      <div className="pointer-events-none grid w-full grid-cols-1 place-items-center *:pointer-events-auto has-[a,button,input,textarea,[tabindex='0'],[data-slot=scroll-area],[data-slot=context-menu-trigger]]:relative has-[a,button,input,textarea,[tabindex='0'],[data-slot=scroll-area],[data-slot=context-menu-trigger]]:z-1">
        {children}
      </div>
    </div>
  );
}
