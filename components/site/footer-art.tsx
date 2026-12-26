"use client";

import { useEffect, useRef } from "react";

import { MARK } from "@/components/blocks/plain-mark";
import { cn } from "@/lib/utils";

type Playing = ReturnType<typeof import("./footer-mark").playMark>;

/**
 * The mark in dots at the bottom of every page, drawn by footer-mark.ts. It goes in the
 * element whose mouse it follows. Its code comes when someone gets near the footer, so
 * no page waits for it. It takes the logo from where it is drawn, so a new one shows here too.
 */
export function FooterArt({ className }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current;
    const area = element?.parentElement;
    if (!element || !area) return;
    let playing: Playing;
    let gone = false;
    const near = new IntersectionObserver(
      async (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        near.disconnect();
        /* Only decoration, so a page that can't get it goes on without. */
        const code = await import("./footer-mark").catch(() => null);
        if (!gone && code) playing = code.playMark(element, area, MARK.small);
      },
      { rootMargin: "600px" },
    );
    near.observe(element);
    return () => {
      gone = true;
      near.disconnect();
      playing?.stop();
    };
  }, []);

  return <canvas ref={canvas} aria-hidden data-footer-art className={cn("block w-full select-none", className)} />;
}
