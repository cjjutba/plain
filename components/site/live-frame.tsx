"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

/*
 * A real screen in a window of its own, scaled down to the box it is given.
 *
 * It only runs while it is on screen or close to it, so a page can have many
 * of these and never run more than the few you can see. `keep` leaves it
 * running once it has started, for the one a visitor types in.
 */
export function LiveFrame({
  src,
  title,
  width,
  height,
  still = false,
  keep = false,
  colour,
  className,
}: {
  src: string;
  title: string;
  /** The size it is laid out at. The box around it has the same shape. */
  width: number;
  height: number;
  /** A picture of it: it can't be clicked or tabbed into. */
  still?: boolean;
  keep?: boolean;
  /** The screen's own page colour, shown until it has loaded. */
  colour?: string;
  className?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState(0);
  const [near, setNear] = useState(false);
  const [loaded, setLoaded] = useState("");

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const size = new ResizeObserver(([entry]) => setRoom(entry.contentRect.width));
    size.observe(el);
    /* scrollMargin does for a row that scrolls sideways what rootMargin does for the page. */
    const margins = { rootMargin: "120px 0px", scrollMargin: "0px 200px" } as IntersectionObserverInit;
    const seen = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) return setNear(true);
      if (keep) return;
      setNear(false);
      setLoaded("");
    }, margins);
    seen.observe(el);
    return () => {
      size.disconnect();
      seen.disconnect();
    };
  }, [keep]);

  return (
    <div ref={box} inert={still} className={cn("relative overflow-hidden bg-surface", className)} style={{ aspectRatio: `${width} / ${height}`, background: colour }}>
      {near && room > 0 && (
        <iframe
          src={src}
          title={title}
          tabIndex={still ? -1 : undefined}
          onLoad={() => setLoaded(src)}
          className={cn(
            "absolute top-0 left-0 block origin-top-left border-0 transition-opacity duration-300",
            still && "pointer-events-none",
            loaded !== src && "opacity-0",
          )}
          style={{ width, height, scale: room / width }}
        />
      )}
    </div>
  );
}
