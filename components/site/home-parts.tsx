"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";

import { useSeen, useStill } from "./seen";

/** A few working parts that use themselves: the switch turns and the bar follows. Nobody can press them. */
export function HomeParts() {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const still = useStill();
  const [on, setOn] = useState(true);
  useEffect(() => {
    if (!seen || still) return;
    const timer = setInterval(() => setOn((now) => !now), 2400);
    return () => clearInterval(timer);
  }, [seen, still]);
  return (
    <div ref={ref} className="mx-auto grid h-full w-[min(230px,78%)] content-center gap-6">
      <div className="flex items-center justify-between text-[14px]">
        Weekly summary
        <Switch checked={on} aria-label="Weekly summary" />
      </div>
      <Progress value={on ? 72 : 38} aria-label="Storage" />
      <div className="flex gap-2">
        <Button className="flex-1">Save</Button>
        <Button variant="secondary" className="flex-1">
          Cancel
        </Button>
      </div>
    </div>
  );
}
