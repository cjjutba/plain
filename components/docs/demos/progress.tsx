"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

export default function ProgressDemo() {
  const [value, setValue] = useState(40);
  return (
    <div className="grid w-full max-w-[300px] gap-7">
      <div className="grid gap-2.5">
        <div className="flex items-center justify-between text-[13px]">
          <span className="font-medium">Uploading 3 files</span>
          <span className="font-mono text-ink-2">{value}%</span>
        </div>
        <Progress value={value} aria-label="Upload" />
        <div className="flex gap-2">
          <Button size="sm" variant="secondary" onClick={() => setValue((v) => Math.min(100, v + 20))}>
            Add 20%
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setValue(0)}>
            Reset
          </Button>
        </div>
      </div>
      <div className="grid gap-2.5">
        <span className="text-[13px] font-medium">Waiting for the server</span>
        <Progress aria-label="Waiting" />
      </div>
    </div>
  );
}
