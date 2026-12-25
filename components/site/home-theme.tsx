"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { StatValue } from "@/components/ui/stat";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

import { useLook } from "./look";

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

const ALERTS = ["New sign ups", "Failed payments", "Weekly summary"];

/** Parts of a settings page that work. They only know the tokens around them. */
function Preview() {
  const [seats, setSeats] = useState(12);
  const [paid, setPaid] = useState("month");
  return (
    <div className="grid w-full max-w-[420px] gap-6 rounded-card border border-line bg-surface p-6 text-[length:var(--fs-ui)] shadow-card sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-[17px] font-semibold tracking-[-0.02em]">Your team</span>
        <Tabs value={paid} onValueChange={setPaid}>
          <TabsList variant="segmented" aria-label="How to pay">
            <TabsTrigger value="month" aria-controls={undefined}>
              Monthly
            </TabsTrigger>
            <TabsTrigger value="year" aria-controls={undefined}>
              Yearly
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>
      <div>
        <div className="flex items-baseline gap-2">
          <StatValue className="text-[44px] leading-none! tracking-[-0.05em]">${(seats * (paid === "month" ? 8 : 80)).toLocaleString("en-US")}</StatValue>
          <span className="text-ink-2">
            for {seats} {seats === 1 ? "seat" : "seats"}
          </span>
        </div>
        <Slider aria-label="Seats" value={[seats]} onValueChange={([next]) => setSeats(next)} min={1} max={50} getValueText={(value) => `${value} seats`} className="mt-5" />
      </div>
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
    </div>
  );
}

function Control({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid min-h-10 grid-cols-[64px_minmax(0,1fr)] sm:grid-cols-[88px_minmax(0,1fr)] items-center gap-4">
      <span className="text-[15px] text-ink-2">{label}</span>
      {children}
    </div>
  );
}

/** Three tokens to change, the parts that follow them, and the lines to write. */
export function HomeTheme({ heading }: { heading: React.ReactNode }) {
  const { mode } = useLook();
  const [accent, setAccent] = useState(0);
  const [radius, setRadius] = useState(10);
  const [size, setSize] = useState("comfortable");
  const preview = useRef<HTMLDivElement>(null);
  /* The colour as it is written in the tokens, for the mode the site is in. */
  const [colour, setColour] = useState("");
  useEffect(() => {
    setColour(getComputedStyle(preview.current!).getPropertyValue("--brand").trim());
  }, [accent, mode]);

  const { value, ink } = ACCENTS[accent];
  /* The card grows with the rest: 18px where the others are 10px. */
  const card = Math.round(radius * 1.8);
  const style = {
    ...(size === "comfortable" && COMFORTABLE),
    ...(accent && { "--brand": value, "--brand-ink": ink, "--focus": value }),
    "--radius": `${radius}px`,
    "--card-radius": `${card}px`,
  } as React.CSSProperties;

  return (
    <div className="grid gap-x-14 gap-y-10 max-lg:grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)]">
      <div className="flex flex-col">
        {heading}
        <div className="mt-8 grid gap-3">
          <Control label="Accent">
            <div role="group" aria-label="Accent" className="-ml-1.5 flex gap-1">
              {ACCENTS.map((one, n) => (
                <button key={one.name} type="button" aria-label={one.name} aria-pressed={n === accent} onClick={() => setAccent(n)} className={cn("grid size-10 place-items-center rounded-pill border-2 border-transparent transition-colors focus-ring", n === accent && "border-ink")}>
                  <span className="size-6 rounded-pill" style={{ background: one.value }} />
                </button>
              ))}
            </div>
          </Control>
          <Control label="Corners">
            <Slider aria-label="Corners" value={[radius]} onValueChange={([next]) => setRadius(next)} min={0} max={16} step={2} getValueText={(at) => `${at} pixels`} className="max-w-[230px]" />
          </Control>
          <Control label="Size">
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
          </Control>
        </div>
        <pre className="mt-8 overflow-x-auto rounded-[16px] bg-fill p-5 font-mono text-[13px] leading-[1.8] text-ink-2 focus-ring" tabIndex={0} aria-label="The lines to write">
          {`${mode === "dark" ? ".dark" : ":root, .light"} { --brand: `}
          <span className="text-ink">{colour || "…"}</span>
          {`; }\n:root:root { --radius: `}
          <span className="text-ink">{radius}px</span>
          {`; }\n:root:root { --card-radius: `}
          <span className="text-ink">{card}px</span>
          {`; }\n<html data-density="`}
          <span className="text-ink">{size}</span>
          {`">`}
        </pre>
        <Button asChild size="lg" variant="outline" className="mt-6 w-fit">
          <Link href="/docs/theming">See theming</Link>
        </Button>
      </div>
      <div ref={preview} style={style} data-density={size} className="grid place-items-center rounded-[28px] bg-canvas px-4 py-10 sm:p-12">
        <Preview />
      </div>
    </div>
  );
}
