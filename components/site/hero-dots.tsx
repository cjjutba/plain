"use client";

import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

import { useHeroPaused } from "./hero-motion";

type Water = ReturnType<typeof import("./hero-water").playWater>;

/**
 * The rings of dots behind the headline of the home page, drawn by hero-water.ts. It goes
 * beside the words it keeps clear of, which are in an element with data-words. Its code
 * comes after the page has loaded, so nothing waits for it, and the dots fade in.
 */
export function HeroDots({ className }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [paused] = useHeroPaused();
  const stopped = useRef(paused);
  const water = useRef<Water>(undefined);

  useEffect(() => {
    stopped.current = paused;
    water.current?.wake();
  }, [paused]);

  useEffect(() => {
    const element = canvas.current;
    const area = element?.parentElement;
    const words = area?.querySelector<HTMLElement>("[data-words]");
    if (!element || !area || !words) return;
    let gone = false;
    const load = async () => {
      /* Only decoration, so a page that can't get it goes on without. */
      const code = await import("./hero-water").catch(() => null);
      if (gone || !code) return;
      water.current = code.playWater(element, area, words, () => stopped.current);
      element.style.opacity = "1";
    };
    if (document.readyState === "complete") load();
    else window.addEventListener("load", load, { once: true });
    return () => {
      gone = true;
      window.removeEventListener("load", load);
      water.current?.stop();
    };
  }, []);

  return <canvas ref={canvas} aria-hidden data-hero-dots className={cn("opacity-0 transition-opacity duration-1000 select-none motion-reduce:transition-none", className)} />;
}
