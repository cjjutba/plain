"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { PauseIcon } from "@/components/icons/pause";
import { PlayIcon } from "@/components/icons/play";
import { Button } from "@/components/ui/button";
import type { Mode } from "@/lib/look";
import { cn } from "@/lib/utils";

import { useLook } from "./look";
import { setStopped, useLessMotion, useLetGo, useSeen, useStopped } from "./seen";

/* The tall film is for phones, where the wide one would be too small to read. */
const PHONE = "(max-width: 639px)";
const WIDE_SIZE = { width: 1600, height: 1000 };
const TALL_SIZE = { width: 780, height: 1170 };

function onPhone(changed: () => void) {
  const query = matchMedia(PHONE);
  query.addEventListener("change", changed);
  return () => query.removeEventListener("change", changed);
}
/* Nothing starts before the page is there, so the film never holds it up. */
function onLoad(changed: () => void) {
  window.addEventListener("load", changed);
  return () => window.removeEventListener("load", changed);
}
const never = () => () => {};
const savesData = () => (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;

/**
 * The film under the headline of the home page: products of Pro in use, with no sound, going round.
 * Its first picture is part of the page, and the film goes on from there once the page has loaded.
 * It plays only while it is in the window. Someone who asked for less motion or saves data
 * keeps the picture, and the button plays the film for them too.
 */
export function HomeFilm() {
  const { mode } = useLook();
  const phone = useSyncExternalStore(onPhone, () => matchMedia(PHONE).matches, () => false);
  const loaded = useSyncExternalStore(onLoad, () => document.readyState === "complete", () => false);
  const saves = useSyncExternalStore(never, savesData, () => false);
  const less = useLessMotion();
  const stopped = useStopped();
  const [box, seen] = useSeen<HTMLDivElement>();
  const video = useRef<HTMLVideoElement>(null);
  const times = useLetGo(video);
  /* A phone that saves power says no to a film that starts by itself. */
  const [refused, setRefused] = useState(false);
  const [asked, setAsked] = useState(false);
  /* The film that shows now, and the one that could not play. */
  const [shows, setShows] = useState<string>();
  const [broken, setBroken] = useState<string>();
  const waits = less || saves || refused;
  const plays = !stopped && (!waits || asked);
  const file = (tall: boolean, mode: Mode) => `/home/film-${tall ? "tall" : "wide"}-${mode}`;
  const src = `${file(phone, mode)}.mp4`;
  const runs = loaded && seen && plays;
  /* The film gets its file when it first plays. Safari reads a part of the file before that, also of the one for the other size. */
  const [begun, setBegun] = useState(false);
  if (runs && !begun) setBegun(true);
  /* The same button as the one of the screens further down: it stops everything that moves. */
  function press() {
    setAsked(!plays);
    setStopped(plays);
  }

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (runs)
      el.play().catch((why: DOMException) => {
        if (why.name !== "NotAllowedError") return;
        setRefused(true);
        setAsked(false);
      });
    else el.pause();
    /* Next keeps a page you left, hidden, and it would play on there. */
    return () => el.pause();
  }, [runs, src, times]);

  return (
    <div
      ref={box}
      className="relative aspect-[2/3] overflow-hidden rounded-[20px] bg-fill after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:border after:border-line sm:aspect-[1.6] sm:rounded-[24px]"
    >
      {(["light", "dark"] as const).map((one) => (
        /* The picture that is hidden never loads, because it is lazy. */
        <picture key={one} className={one === "dark" ? "hidden dark:block" : "dark:hidden"}>
          <source media={PHONE} srcSet={`${file(true, one)}.avif`} {...TALL_SIZE} />
          <img src={`${file(false, one)}.avif`} {...WIDE_SIZE} alt="Products from Plain Pro in use: numbers, an AI chat, a gallery and a payment" loading="lazy" decoding="async" className="block size-full" />
        </picture>
      ))}
      {broken !== src && (
        <>
          <video
            key={`${src} ${times}`}
            ref={video}
            src={begun ? src : undefined}
            {...(phone ? TALL_SIZE : WIDE_SIZE)}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            onPlaying={() => setShows(`${src} ${times}`)}
            onError={() => setBroken(src)}
            className={cn("absolute inset-0 size-full", shows !== `${src} ${times}` && "invisible")}
          />
          <Button
            variant="secondary"
            size="icon-md"
            aria-label={plays ? "Pause the film" : "Play the film"}
            onClick={press}
            className="absolute right-3 bottom-3 border border-line bg-raised text-ink shadow-float sm:right-4 sm:bottom-4"
          >
            {plays ? <PauseIcon /> : <PlayIcon />}
          </Button>
        </>
      )}
    </div>
  );
}
