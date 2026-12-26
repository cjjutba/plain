"use client";

import { useEffect, useRef, useState } from "react";

import { PauseIcon } from "@/components/icons/pause";
import { PlayIcon } from "@/components/icons/play";
import { Button } from "@/components/ui/button";

import { useLook } from "./look";
import { ProPicture } from "./pro-picture";
import { useLessMotion, useLetGo, useSeen } from "./seen";

const SIZE = { width: 1920, height: 1200 };

/**
 * The video of a product, which has no sound and goes round. Its still picture is there first and
 * stays when the video can't play. It loads and runs only while it is in the window. Someone who asked for less
 * motion sees the still, and the button plays it for them too.
 */
export function ProductVideo({ name, title }: { /** The name of the product in Plain Pro. */ name: string; title: string }) {
  const { mode } = useLook();
  const less = useLessMotion();
  const [box, seen] = useSeen<HTMLDivElement>();
  const video = useRef<HTMLVideoElement>(null);
  const times = useLetGo(video);
  /* What the button said last. Until it is pressed the video plays, but not for less motion. */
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
          <Button variant="secondary" size="icon-md" aria-label={wanted ? "Pause the video" : "Play the video"} onClick={() => setAsked(!wanted)} className="absolute right-3 bottom-3 border border-line bg-raised text-ink shadow-float">
            {wanted ? <PauseIcon /> : <PlayIcon />}
          </Button>
        </>
      )}
    </div>
  );
}
