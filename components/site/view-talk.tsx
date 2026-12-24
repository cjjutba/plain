"use client";

import { useEffect } from "react";

import { pinMode, type Mode } from "@/lib/look";

import { useLook } from "./look";

/** What a view tells the window around it: what it shows now, and in which mode. */
export type Shown = { name: string; title: string; kind: "block" | "screen"; mode: Mode };

/**
 * On a view, for the window that holds it (try-window.tsx). A link in one screen opens the next in
 * the same frame, so the bar over it hears which one is on show. The other way, the bar can change
 * the mode of the frame without loading it again.
 */
export function ViewTalk({ name, title, kind }: Omit<Shown, "mode">) {
  const { mode } = useLook();

  useEffect(() => {
    if (window.parent !== window) window.parent.postMessage({ shown: { name, title, kind, mode } satisfies Shown }, location.origin);
  }, [name, title, kind, mode]);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== location.origin || e.source !== window.parent) return;
      if (e.data?.mode === "light" || e.data?.mode === "dark") pinMode(e.data.mode);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return null;
}
