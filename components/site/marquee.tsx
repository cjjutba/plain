"use client";

import { useState } from "react";

import { PauseIcon } from "@/components/icons/pause";
import { PlayIcon } from "@/components/icons/play";
import { Button } from "@/components/ui/button";

/*
 * Holds the moving rows and the button that stops them. Until the button has
 * been used, the rows also stop while it has focus or the pointer is over them.
 * There is nothing to stop for people who ask for less motion, so the button
 * goes too.
 */
export function MarqueeBox({ children }: { children: React.ReactNode }) {
  const [playing, setPlaying] = useState<boolean>();
  const paused = playing === false;
  return (
    <div className="marquee-box" data-motion={playing === undefined ? "auto" : playing ? "playing" : "paused"}>
      {children}
      <div className="mt-4 flex justify-center motion-reduce:hidden">
        <Button variant="ghost" size="sm" onClick={() => setPlaying(paused)}>
          {paused ? <PlayIcon /> : <PauseIcon />}
          {paused ? "Play the preview" : "Pause the preview"}
        </Button>
      </div>
    </div>
  );
}
