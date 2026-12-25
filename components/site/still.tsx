"use client";

import { useEffect, useState } from "react";

import type { Mode } from "@/lib/look";
import { cn } from "@/lib/utils";

/** The pictures of a screen that is about to run: at phone size, and for a wide window if there is room for one. Both in the mode it starts in. */
export type StillPictures = { mode: Mode; phone: string; wide?: string };

/**
 * True once the view in a frame is drawn (ViewReady in view-talk.tsx). A frame that loads and
 * never says so may be broken, so after a while the picture goes and shows what is under it.
 */
export function useReady(frame: React.RefObject<HTMLIFrameElement | null>, there: boolean) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const view = frame.current;
    if (!there || !view) return;
    let late: ReturnType<typeof setTimeout>;
    const done = () => setReady(true);
    const onMessage = (e: MessageEvent) => e.data?.ready && e.origin === location.origin && e.source === view.contentWindow && done();
    const onLoad = () => (late = setTimeout(done, 5000));
    window.addEventListener("message", onMessage);
    view.addEventListener("load", onLoad);
    return () => {
      window.removeEventListener("message", onMessage);
      view.removeEventListener("load", onLoad);
      clearTimeout(late);
      /* A page you come back to loads its frame again. */
      setReady(false);
    };
  }, [frame, there]);
  return ready;
}

/** The picture over a frame until its view is drawn. On a slow phone that takes seconds, and the frame would be empty for as long. */
export function Still({ pictures, gone }: { pictures: StillPictures; gone: boolean }) {
  const look = "absolute inset-0 size-full object-contain object-top";
  return (
    <div className={cn(pictures.mode, "@container pointer-events-none absolute inset-0 bg-page transition-opacity duration-(--motion-base) motion-reduce:transition-none", gone && "opacity-0")} data-still>
      {/* eslint-disable-next-line @next/next/no-img-element -- made at this size already */}
      <img src={pictures.phone} alt="" loading="lazy" className={cn(look, "@min-[640px]:hidden")} />
      {/* eslint-disable-next-line @next/next/no-img-element -- made at this size already */}
      {pictures.wide && <img src={pictures.wide} alt="" loading="lazy" className={cn(look, "@max-[640px]:hidden")} />}
    </div>
  );
}
