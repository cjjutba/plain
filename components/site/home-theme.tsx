"use client";

import { useState } from "react";
import type { DateRange } from "react-day-picker";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { StatValue } from "@/components/ui/stat";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

/* Names of Plain's own colours, so each one is right in light and in dark. */
const ACCENTS = [
  { name: "Blue", value: "var(--brand)", ink: "var(--brand-ink)" },
  { name: "Green", value: "var(--ok-ink)", ink: "var(--page)" },
  { name: "Amber", value: "var(--warn-ink)", ink: "var(--page)" },
  { name: "Red", value: "var(--danger-ink)", ink: "var(--page)" },
  { name: "Ink", value: "var(--ink)", ink: "var(--page)" },
];

/* The comfortable values of tokens.css. Only compact has a rule of its own, so on a compact site the parts would stay small. */
const COMFORTABLE = { "--control": "32px", "--row": "42px", "--nav": "34px", "--fs-ui": "14px" };

/* A month that never changes, so the page is the same on the server and in every time zone. */
const MONTH = new Date(2027, 0, 1);
const STAY: DateRange = { from: new Date(2027, 0, 12), to: new Date(2027, 0, 16) };

const ALERTS = ["New sign ups", "Failed payments", "Weekly summary"];

/* A thin line round each part, and nothing behind it: no fill, no shadow and no panel. */
const PART = "min-w-0 rounded-card border border-line p-6 sm:p-7";

/* Orders on seven days. A bar is in the full accent when it reaches the goal. */
const ORDERS = [14, 22, 17, 31, 26, 38, 29];

function Goal() {
  const [goal, setGoal] = useState(24);
  return (
    <div className={cn(PART, "flex flex-col justify-between gap-7")}>
      <div className="flex items-baseline gap-2">
        <StatValue className="text-[44px] leading-none! font-medium tracking-[-0.045em]">{goal}</StatValue>
        <span className="text-ink-2">orders a day</span>
      </div>
      <div aria-hidden className="flex h-32 items-end gap-2">
        {ORDERS.map((count, n) => (
          <span key={n} className={cn("flex-1 rounded-[min(var(--radius),12px)] bg-brand transition-opacity duration-(--motion-base) ease-plain", count < goal && "opacity-25")} style={{ height: `${(count / 40) * 100}%` }} />
        ))}
      </div>
      <Slider aria-label="Goal" value={[goal]} onValueChange={([next]) => setGoal(next)} min={10} max={40} getValueText={(value) => `${value} orders a day`} />
    </div>
  );
}

function Dates() {
  const [range, setRange] = useState<DateRange | undefined>(STAY);
  return (
    <div className={cn(PART, "grid place-items-center")}>
      <Calendar mode="range" selected={range} onSelect={setRange} defaultMonth={MONTH} today={MONTH} fixedWeeks />
    </div>
  );
}

function Team() {
  return (
    <div className={cn(PART, "flex flex-col justify-between gap-6 max-lg:hidden")}>
      <div className="grid gap-2">
        <Label htmlFor="home-team">Team name</Label>
        <Input id="home-team" defaultValue="Harbour Studio" autoComplete="off" />
      </div>
      <div className="grid gap-3.5">
        {ALERTS.map((label, n) => (
          <Label key={label} className="flex items-center justify-between font-normal">
            {label}
            <Switch defaultChecked={n < 2} />
          </Label>
        ))}
      </div>
      <Button className="w-full">Save</Button>
    </div>
  );
}

/** Three tokens to change, and working parts of an app that follow them. The parts stand on the page, with no panel behind them. The parts only know the tokens around them. */
export function HomeTheme({ heading }: { heading: React.ReactNode }) {
  const [accent, setAccent] = useState(0);
  const [radius, setRadius] = useState(10);
  const [size, setSize] = useState("comfortable");

  const { value, ink } = ACCENTS[accent];
  const style = {
    ...(size === "comfortable" && COMFORTABLE),
    ...(accent && { "--brand": value, "--brand-ink": ink, "--focus": value }),
    "--radius": `${radius}px`,
    /* The line round a part grows with the rest: 18px where the others are 10px. */
    "--card-radius": `${Math.round(radius * 1.8)}px`,
  } as React.CSSProperties;

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-7">
        {heading}
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
          <div role="group" aria-label="Accent" className="-mx-1.5 flex">
            {ACCENTS.map((one, n) => (
              <button key={one.name} type="button" aria-label={one.name} aria-pressed={n === accent} onClick={() => setAccent(n)} className={cn("grid size-10 place-items-center rounded-pill border-2 border-transparent transition-colors focus-ring", n === accent && "border-ink")}>
                <span className="size-6 rounded-pill" style={{ background: one.value }} />
              </button>
            ))}
          </div>
          {/* The two corners say what the slider does. */}
          <div className="flex items-center gap-2.5">
            <span aria-hidden className="size-3 border-t-2 border-l-2 border-ink-3" />
            <Slider aria-label="Corners" value={[radius]} onValueChange={([next]) => setRadius(next)} min={0} max={16} step={2} getValueText={(at) => `${at} pixels`} className="w-32" />
            <span aria-hidden className="size-3 rounded-tl-full border-t-2 border-l-2 border-ink-3" />
          </div>
          <Tabs value={size} onValueChange={setSize}>
            <TabsList variant="segmented" aria-label="Size">
              <TabsTrigger value="comfortable" aria-controls={undefined}>
                Comfortable
              </TabsTrigger>
              <TabsTrigger value="compact" aria-controls={undefined}>
                Compact
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>
      <div style={style} data-density={size} className="mt-9 grid gap-4 text-[length:var(--fs-ui)] sm:mt-12 sm:grid-cols-2 lg:grid-cols-3">
        <Goal />
        <Dates />
        <Team />
      </div>
    </>
  );
}
