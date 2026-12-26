"use client";

import { useEffect, useRef, useState } from "react";

import { PauseIcon } from "@/components/icons/pause";
import { PlayIcon } from "@/components/icons/play";
import { cn } from "@/lib/utils";

import { useLook } from "./look";
import { ProPicture } from "./pro-picture";
import { useLessMotion, useLetGo, useSeen } from "./seen";

const SIZE = { width: 1920, height: 1200 };
/** How long the icon stays after a press, in milliseconds. */
const SHOWS = 1200;

/**
 * The video of a product, which has no sound and goes round. Its still picture is there first and
 * stays when the video can't play. It loads and runs only while it is in the window. A press anywhere on it pauses it and
 * plays it again. While it plays the icon shows only under the mouse, for the keyboard, and for a moment after a press. While it
 * waits the icon stays, or on a phone nobody would know that it is a video. Someone who asked for less motion sees the
 * still, and a press plays it for them.
 */
export function ProductVideo({ name, title }: { /** The name of the product in Plain Pro. */ name: string; title: string }) {
  const { mode } = useLook();
  const less = useLessMotion();
  const [box, seen] = useSeen<HTMLDivElement>();
  const video = useRef<HTMLVideoElement>(null);
  const times = useLetGo(video);
  /* What a press said last. Until it is pressed the video plays, but not for less motion. */
  const [asked, setAsked] = useState<boolean>();
  /* The file that shows now, and the one that could not play. The other mode is another file. */
  const [shows, setShows] = useState<string>();
  const [broken, setBroken] = useState<string>();
  const wanted = asked ?? !less;
  const file = `/pro/${name}-video-${mode}`;
  const src = `${file}.mp4`;
  /* Safari loads a video even with preload="none", so it gets the file when it first plays. */
  const runs = seen && wanted;
  const [begun, setBegun] = useState(false);
  if (runs && !begun) setBegun(true);
  const [pressed, setPressed] = useState(0);
  useEffect(() => {
    if (!pressed) return;
    const timer = setTimeout(() => setPressed(0), SHOWS);
    return () => clearTimeout(timer);
  }, [pressed]);
  function press() {
    setAsked(!wanted);
    setPressed((n) => n + 1);
  }
  const still = (one: "light" | "dark") => ({ src: `/pro/${name}-video-${one}.avif`, ...SIZE });

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    /* A browser that saves power can say no, and then the still stays. */
    if (runs) el.play().catch((why: DOMException) => why.name === "NotAllowedError" && setAsked(false));
    else el.pause();
    /* Next keeps a page you left, hidden, and it would play on there. */
    return () => el.pause();
  }, [runs, src, times]);

  return (
    <div ref={box} className="relative aspect-[1.6] w-full overflow-hidden rounded-[12px] bg-fill after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:border after:border-line sm:rounded-card">
      <ProPicture pictures={{ light: still("light"), dark: still("dark") }} alt={`A look around the ${title}`} />
      {broken !== src && (
        <>
          <video
            key={`${src} ${times}`}
            ref={video}
            src={begun ? src : undefined}
            {...SIZE}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            onPlaying={() => setShows(`${src} ${times}`)}
            onError={() => setBroken(src)}
            className={shows === `${src} ${times}` ? "absolute inset-0 size-full" : "invisible absolute inset-0 size-full"}
          />
          <button
            type="button"
            aria-label={wanted ? "Pause the video" : "Play the video"}
            onClick={press}
            className="group absolute inset-0 size-full rounded-[inherit] focus-ring-inset"
          >
            <span
              className={cn(
                "absolute right-3 bottom-3 grid size-9 place-items-center rounded-full border border-line bg-raised text-ink shadow-float transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none",
                wanted && !pressed && "opacity-0"
              )}
            >
              {wanted ? <PauseIcon /> : <PlayIcon />}
            </span>
          </button>
        </>
      )}
    </div>
  );
}
