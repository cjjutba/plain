"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

/*
 * A block in its own window. The frame is laid out at `width`, so the block's
 * breakpoints follow that width and not the browser's, then scaled down when
 * there is less room than that. It never scales up.
 */
export function BlockFrame({
  name,
  src = `/view/${name}`,
  title,
  width,
  height,
  still = false,
  className,
}: {
  name: string;
  /** What the frame loads, when it is not a block or a screen. */
  src?: string;
  title: string;
  /** Left out, it is a phone where there is little room and a desktop elsewhere. */
  width?: number;
  height: number;
  /** A picture for a card: it can't be clicked or tabbed into. */
  still?: boolean;
  className?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState(0);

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
    <div ref={box} inert={still} className={cn("overflow-hidden bg-page", !still && !room && "aspect-[var(--wide)/var(--tall)] max-sm:aspect-[var(--narrow)/var(--tall)]", className)} style={still ? undefined : room ? { height: height * scale } : guess}>
      {room > 0 && (
        <iframe
          src={src}
          title={title}
          loading="lazy"
          tabIndex={still ? -1 : undefined}
          /* A picture needs no scrollbar. */
          scrolling={still ? "no" : undefined}
          className={cn("mx-auto block origin-top-left border-0", still && "pointer-events-none")}
          style={{ width: wide, height, scale, marginLeft: Math.max(0, (room - wide * scale) / 2) }}
        />
      )}
    </div>
  );
}
