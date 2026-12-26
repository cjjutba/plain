"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";

import { Still, useReady, type StillPictures } from "@/components/site/still";
import { cn } from "@/lib/utils";

/*
 * A block in its own window. The frame is laid out at `width`, so the block's
 * breakpoints follow that width and not the browser's, then scaled down when
 * there is less room than that. It never scales up.
 */
export function BlockFrame({
  src,
  title,
  width,
  height,
  still,
  onDrawn,
  onLoad,
  allow,
  className,
}: {
  src: string;
  title: string;
  /** Left out, it is a phone where there is little room and a desktop elsewhere. */
  width?: number;
  height: number;
  /** Shown over the frame until it is drawn. */
  still?: StillPictures;
  /** Called once what is in the frame is drawn. */
  onDrawn?: () => void;
  /** Called each time a page has loaded in it. */
  onLoad?: () => void;
  /** What the page in it may use. */
  allow?: string;
  className?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [room, setRoom] = useState(0);
  const ready = useReady(frame, room > 0);
  const drawn = useEffectEvent(() => onDrawn?.());

  useEffect(() => {
    if (ready) drawn();
  }, [ready]);

  useEffect(() => {
    if (!box.current) return;
    const watch = new ResizeObserver(([entry]) => setRoom(entry.contentRect.width));
    watch.observe(box.current);
    /* Next keeps a page you left, hidden. Its frame goes, or it would load and run there. */
    return () => {
      watch.disconnect();
      setRoom(0);
    };
  }, []);

  const wide = width ?? (room < 640 ? 390 : 1280);
  /* Until the box is measured, CSS holds the same shape, so nothing below it jumps. */
  const guess = { "--wide": width ?? 1280, "--narrow": width ?? 390, "--tall": height, maxHeight: height } as React.CSSProperties;
  const scale = room ? Math.min(1, room / wide) : 1;

  return (
    <div ref={box} className={cn("relative overflow-hidden bg-page", !room && "aspect-[var(--wide)/var(--tall)] max-sm:aspect-[var(--narrow)/var(--tall)]", className)} style={room ? { height: height * scale } : guess}>
      {room > 0 && (
        <iframe
          ref={frame}
          src={src}
          title={title}
          loading="lazy"
          onLoad={onLoad}
          allow={allow}
          className="mx-auto block origin-top-left border-0"
          style={{ width: wide, height, scale, marginLeft: Math.max(0, (room - wide * scale) / 2) }}
        />
      )}
      {still && <Still pictures={still} gone={ready} />}
    </div>
  );
}
