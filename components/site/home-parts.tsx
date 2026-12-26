"use client";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

import { useTurns } from "./home-swap";

/** A few working parts that use themselves: the switch turns on, the bar fills, the button is pressed, and it all goes back. Nobody can press them. */
export function HomeParts() {
  const [ref, turn] = useTurns<HTMLDivElement>(1100, 400);
  /* It starts, and stands still, with everything on. */
  const step = (turn + 1) % 4;
  return (
    <div ref={ref} className="mx-auto grid h-full w-[min(230px,78%)] content-center gap-6">
      <div className="flex items-center justify-between text-[14px]">
        Weekly summary
        <Switch checked={step < 3} aria-label="Weekly summary" />
      </div>
      <Progress value={step === 1 || step === 2 ? 72 : 38} aria-label="Storage" />
      <div className="flex gap-2">
        <Button className={cn("flex-1", step === 2 && "home-press")}>Save</Button>
        <Button variant="secondary" className="flex-1">
          Cancel
        </Button>
      </div>
    </div>
  );
}
