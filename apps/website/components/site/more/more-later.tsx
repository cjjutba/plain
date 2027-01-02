"use client";

import { useEffect, useRef, useState } from "react";

import { hasKeptPlace } from "../keep-place";
import type MoreList from "./more-list";
import type { MoreListProps } from "./more-list";

/* Once it is here it is drawn at once, so that Back finds the page as long as it was. */
let here: typeof MoreList | undefined;
let coming: Promise<typeof MoreList | undefined> | undefined;
const bring = () =>
  (coming ??= import("./more-list").then(
    (file) => (here = file.default),
    () => (coming = undefined),
  ));

/** How far ahead of the window it is asked for. */
const AHEAD = "1600px";

/** How long something is open in a view before its list is made. Someone who goes on from one to the next makes none on the way. */
const REST = 400;

/* What had its list before. Going back to it draws that at once. */
const had = new Set<string>();

/** The list under something that is open. Its code comes when someone gets near it, so what is above is there as soon as before. */
export function MoreLater(props: MoreListProps) {
  const place = useRef<HTMLDivElement>(null);
  const { within, href } = props;
  const [{ List }, setList] = useState(() => ({ List: !within || had.has(href) ? here : undefined }));
  useEffect(() => {
    if (List) return void had.add(href);
    let gone = false;
    let rest: ReturnType<typeof setTimeout> | undefined;
    const load = () => void bring().then((List) => List && !gone && setList({ List }));
    /* Someone was further down before a reload, and the page has to be as long as it was. */
    if (!within && hasKeptPlace(href)) return load();
    const near = new IntersectionObserver((news) => {
      /* A busy browser tells several things at once, and the last one is how it is now. */
      if (!news.at(-1)!.isIntersecting) return;
      near.disconnect();
      if (within) rest = setTimeout(load, REST);
      else load();
    }, { root: place.current!.closest('[data-item-view="open"]'), rootMargin: `0px 0px ${AHEAD}` });
    near.observe(place.current!);
    return () => {
      gone = true;
      clearTimeout(rest);
      near.disconnect();
    };
  }, [List, within, href]);
  return List ? <List {...props} /> : <div ref={place} aria-hidden="true" className="h-[70vh]" />;
}
