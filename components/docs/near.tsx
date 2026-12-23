"use client";

import { useEffect, useRef, useState } from "react";

import { Demo } from "./demos";

/*
 * A demo that loads when its card comes near the window. The components page
 * has 66 of them, and loading all of them at once is more code than the rest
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
