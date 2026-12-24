"use client";

import { useState } from "react";
import Link from "next/link";

import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { CheckIcon } from "@/components/icons/check";
import { Composer, ComposerBar, ComposerInput, ComposerSend } from "@/components/ui/composer";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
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

function Tile({ name, href, className, children }: { name: string; href: string; className?: string; children: React.ReactNode }) {
  return (
    <li className={cn("flex min-w-0 flex-col rounded-[28px] border border-line bg-surface", className)}>
      <div className="flex min-h-[176px] sm:min-h-[210px] flex-1 flex-col justify-center px-6 pt-7 pb-3 sm:px-8">{children}</div>
      <Link href={href} className="group mx-6 mb-5 inline-flex w-fit items-center gap-1 rounded-sm text-[14px] text-ink-2 transition-colors hover:text-ink focus-ring sm:mx-8">
        {name}
        <ArrowRightIcon className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" />
      </Link>
    </li>
  );
}

function Message() {
  const [sent, setSent] = useState("Can we launch on Monday?");
  return (
    <div className="grid gap-4">
      <p key={sent} aria-live="polite" className="ml-auto max-w-[85%] animate-in rounded-[18px] bg-fill px-4 py-2.5 text-[15px] wrap-anywhere duration-300 fade-in-0 slide-in-from-bottom-2 motion-reduce:animate-none">
        {sent}
      </p>
      <Composer onSend={setSent}>
        <ComposerInput placeholder="Write a reply" aria-label="Reply" />
        <ComposerBar>
          <ComposerSend />
        </ComposerBar>
      </Composer>
    </div>
  );
}

function Seats() {
  const [seats, setSeats] = useState(12);
  const [paid, setPaid] = useState("month");
  return (
    <div>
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
      <div className="mt-6 flex items-baseline gap-2">
        <StatValue className="text-[56px] leading-none! tracking-[-0.05em]">${(seats * (paid === "month" ? 8 : 80)).toLocaleString("en-US")}</StatValue>
        <span className="text-[15px] text-ink-2">
          for {seats} {seats === 1 ? "seat" : "seats"}
        </span>
      </div>
      <Slider aria-label="Seats" value={[seats]} onValueChange={([next]) => setSeats(next)} min={1} max={50} getValueText={(value) => `${value} seats`} className="mt-7" />
    </div>
  );
}

function Verify() {
  const [code, setCode] = useState("20");
  const done = code.length === 6;
  return (
    <div className="grid justify-items-center gap-4">
      <InputOTP aria-label="Six digit code" maxLength={6} inputMode="numeric" value={code} onChange={(next) => /^\d*$/.test(next) && setCode(next)}>
        <InputOTPGroup>
          {[0, 1, 2, 3, 4, 5].map((n) => (
            <InputOTPSlot key={n} index={n} />
          ))}
        </InputOTPGroup>
      </InputOTP>
      <p aria-live="polite" className={cn("flex h-5 items-center gap-1.5 text-[14px] text-ink-2", done && "text-ok-ink")}>
        {done ? (
          <>
            <CheckIcon play="mount" className="size-4" />
            Code accepted
          </>
        ) : (
          "Type any six digits"
        )}
      </p>
    </div>
  );
}

const ALERTS = ["New sign-ups", "Failed payments", "Weekly summary"];

/** Free parts in a grid that work, and one switch that changes the accent of all of them. */
export function Playground({ icons, blocks }: { icons: React.ReactNode[]; blocks: React.ReactNode }) {
  const [accent, setAccent] = useState(0);
  const { value, ink } = ACCENTS[accent];
  const style = accent ? ({ "--brand": value, "--brand-ink": ink, "--focus": value } as React.CSSProperties) : undefined;
  return (
    /* Keeps the blue for its own button when the accent below is another colour. */
    <div style={{ "--home-blue": "var(--brand)" } as React.CSSProperties}>
      <ul style={style} className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        <Tile name="Composer" href="/components/composer" className="lg:col-span-3">
          <Message />
        </Tile>
        <Tile name="Slider" href="/components/slider" className="lg:col-span-3">
          <Seats />
        </Tile>
        <Tile name="Code input" href="/components/input-otp" className="lg:col-span-2">
          <Verify />
        </Tile>
        <Tile name="Switch" href="/components/switch" className="lg:col-span-2">
          <div className="grid gap-5">
            {ALERTS.map((label, n) => (
              <Label key={label} className="flex items-center justify-between text-[15px] font-normal">
                {label}
                <Switch defaultChecked={n < 2} />
              </Label>
            ))}
          </div>
        </Tile>
        <Tile name="Theming" href="/docs/theming" className="lg:col-span-2">
          <div role="group" aria-label="Accent colour of these parts" className="flex flex-wrap justify-center gap-3">
            {ACCENTS.map((one, n) => (
              <button key={one.name} type="button" aria-label={one.name} aria-pressed={n === accent} onClick={() => setAccent(n)} className={cn("grid size-10 place-items-center rounded-pill border-2 border-transparent transition-colors focus-ring", n === accent && "border-ink")}>
                <span className="size-7 rounded-pill" style={{ background: n === 0 ? "var(--home-blue)" : one.value }} />
              </button>
            ))}
          </div>
          <p className="mt-4 text-center text-[14px] text-ink-2">One line changes every part.</p>
        </Tile>
        <Tile name="Icons" href="/icons" className="lg:col-span-3">
          <ul aria-hidden className="grid grid-cols-6 gap-1 sm:grid-cols-8">
            {icons.map((icon, n) => (
              <li key={n} className="grid aspect-square place-items-center rounded-[12px] transition-colors hover:bg-fill [&_svg]:size-5">
                {icon}
              </li>
            ))}
          </ul>
        </Tile>
        <li className="group relative min-h-[270px] min-w-0 overflow-hidden rounded-[28px] border border-line bg-page md:col-span-2 lg:col-span-3">
          {blocks}
          <span aria-hidden className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-page from-45% to-transparent" />
          <Link href="/blocks" className="absolute inset-0 flex items-end gap-1 rounded-[inherit] px-6 pb-5 text-[14px] text-ink-2 transition-colors hover:text-ink focus-ring-inset sm:px-8">
            Blocks
            <ArrowRightIcon className="mb-0.5 size-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
          </Link>
        </li>
      </ul>
    </div>
  );
}
