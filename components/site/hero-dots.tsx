"use client";

import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

import { useStopped } from "./seen";

/** A computer: a wide window and a mouse. The same as `lg:pointer-fine:` on the canvas. */
const COMPUTER = "(min-width: 64rem) and (pointer: fine)";

type Water = ReturnType<typeof import("./hero-water").playWater>;

/**
 * The rings of dots behind the headline of the home page, drawn by hero-water.ts. It goes
 * beside the words it keeps clear of, which are in an element with data-words. Its code
 * comes after the page has loaded, so nothing waits for it, and the dots fade in. They are
 * for computers: on a phone the words fill the width, so on a touch screen and in a
 * narrow window the canvas is hidden and its code never comes.
 */
export function HeroDots({ className }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const paused = useStopped();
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
    let asked = false;
    const computer = window.matchMedia(COMPUTER);
    const load = async () => {
      if (asked || !computer.matches || document.readyState !== "complete") return;
      asked = true;
      /* Only decoration, so a page that can't get it goes on without. */
      const code = await import("./hero-water").catch(() => null);
      if (gone || !code) return;
      water.current = code.playWater(element, area, words, () => stopped.current);
      element.style.opacity = "1";
    };
    load();
    window.addEventListener("load", load);
    /* A window that grows gets the rings then. Once they are there, a hidden canvas rests by itself. */
    computer.addEventListener("change", load);
    return () => {
      gone = true;
      window.removeEventListener("load", load);
      computer.removeEventListener("change", load);
      water.current?.stop();
    };
  }, []);

  return <canvas ref={canvas} aria-hidden data-hero-dots className={cn("hidden opacity-0 transition-opacity duration-1000 select-none motion-reduce:transition-none lg:pointer-fine:block", className)} />;
}
