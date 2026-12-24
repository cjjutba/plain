"use client";

import * as React from "react";

import { PlayIcon } from "@/components/icons/play";
import { RotateCcwIcon } from "@/components/icons/rotate-ccw";
import { Button } from "@/components/ui/button";
import { LogView, type LogGroup, type LogLine } from "@/components/ui/log-view";

/* A made up build of a made up shop. */
const STEPS = [
  { id: "install", title: "Install packages" },
  { id: "build", title: "Build the app" },
  { id: "check", title: "Check the pages" },
];

const SCRIPT: [group: string, text: string, level?: LogLine["level"]][] = [
  ["install", "Reading package.json"],
  ["install", "Fetched 214 packages in \u001b[1m3.1s\u001b[0m"],
  ["install", "\u001b[33mwarn\u001b[0m left-shelf@2.0.0 is deprecated", "warn"],
  ["install", "\u001b[32mdone\u001b[0m Packages are in place", "ok"],
  ["build", "$ shop build --mode production"],
  ["build", "Compiling 42 routes"],
  ["build", "routes/cart        18.2 kB"],
  ["build", "routes/checkout    24.6 kB"],
  ["build", "routes/orders      11.9 kB"],
  ["build", "Images resized: 36"],
  ["build", "\u001b[32mCompiled\u001b[0m in 8.4s", "ok"],
  ["check", "Opening 42 pages"],
  ["check", "GET /cart 200 in 41ms"],
  ["check", "GET /checkout 500 in 12ms", "error"],
  ["check", "TypeError: price is not a number", "error"],
  ["check", "    at total (routes/checkout.ts:31:18)", "debug"],
  ["check", "1 page failed", "error"],
];

const lineAt = (i: number): LogLine => {
  const [group, text, level] = SCRIPT[i];
  const seconds = String(Math.floor(i * 0.9)).padStart(2, "0");
  return { id: `demo-${i}`, group, text, level, time: `09:41:${seconds}` };
};

export default function LogViewDemo() {
  const [shown, setShown] = React.useState(8);
  const [run, setRun] = React.useState(0);
  const running = shown < SCRIPT.length;

  React.useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setShown((n) => n + 1), 700);
    return () => clearTimeout(timer);
  }, [shown, running]);

  const lines = React.useMemo(() => Array.from({ length: shown }, (_, i) => lineAt(i)), [shown]);
  const at = lines[lines.length - 1]?.group;
  const groups: LogGroup[] = STEPS.map((step, i) => {
    const now = STEPS.findIndex((other) => other.id === at);
    const failed = lines.some((line) => line.group === step.id && line.level === "error");
    const state = failed ? "error" : i > now ? "waiting" : i === now && running ? "running" : "ok";
    return { ...step, state, duration: state === "waiting" || state === "running" ? undefined : ["3s", "8s", "5s"][i] };
  });

  return (
    <LogView
      key={run}
      className="w-full max-w-[660px]"
      aria-label="Build log"
      lines={lines}
      groups={groups}
      cause={running ? undefined : "demo-14"}
      waiting={running}
      defaultFollow
      searchable
      header={
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => {
            setShown(running ? SCRIPT.length : 1);
            if (!running) setRun(run + 1);
          }}
        >
          {running ? <PlayIcon /> : <RotateCcwIcon />}
          {running ? "Skip to the end" : "Run again"}
        </Button>
      }
    />
  );
}
