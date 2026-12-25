"use client";

import { Fragment, Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

/** Stands in for a server. */
export const later = (ms = 900) => new Promise<void>((done) => setTimeout(done, ms));

export const search = () => toast("Open your command menu here");

/*
 * Next keeps a page you left and shows it again as it was. A new key each
 * time it hides makes the screen read the data above when you come back.
 */
export function Fresh({ children }: { children: React.ReactNode }) {
  const [visit, setVisit] = useState(0);
  useEffect(() => () => setVisit((n) => n + 1), []);
  return <Fragment key={visit}>{children}</Fragment>;
}

/** True on a wide window. A demo opens an item or places its menu by it. Null until it knows. */
export function useWide() {
  const [wide, setWide] = useState<boolean | null>(null);
  useEffect(() => {
    queueMicrotask(() => setWide(window.matchMedia("(min-width: 1024px)").matches));
  }, []);
  return wide;
}

export async function checkCode(code: string) {
  await later();
  if (code !== "123456") return "That code is wrong. In this demo it is 123456.";
}

/** The mark of a demo: a plain half circle over a line. */
export const HalfCircleMark = () => (
  <svg viewBox="0 0 16 16" className="size-5" fill="currentColor" aria-hidden="true">
    <path d="M2 8.5a6 6 0 0 1 12 0Z" />
    <rect x="2" y="10.5" width="12" height="2.5" rx="1.25" />
  </svg>
);

/** The mark of a demo: a plain ring with a dot in it. */
export const RingMark = ({ className = "size-5" }: { className?: string }) => (
  <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <circle cx="8" cy="8" r="5.5" />
    <circle cx="8" cy="8" r="1.75" fill="currentColor" stroke="none" />
  </svg>
);

/** A flow reads ?step= from the address, which a page can only do inside a Suspense. */
export function Asked({ children }: { children: React.ReactNode }) {
  return <Suspense>{children}</Suspense>;
}

/* The menu of a demo. Not part of the screen. */
function Picker<Value extends string>({ label, value, options, onPick, place, trigger }: { label: string; value: Value; options: readonly { value: Value; label: string }[]; onPick: (value: Value) => void; place: string; trigger?: string }) {
  return (
    <div className={place}>
      <Select value={value} onValueChange={(next) => onPick(next as Value)}>
        <SelectTrigger aria-label={label} className={cn("shadow-float", trigger)}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((one) => (
            <SelectItem key={one.value} value={one.value}>
              {one.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

/*
 * Starts a flow on any of its steps, or on ?step=. `from` is where the screen
 * starts, `setAt` tells the menu where it is now. `past` says if a step comes before `from`.
 * Picking a step starts it again from there.
 * `finish` is for onDone. There is no app behind a flow here, so it says `done`
 * and starts again on the first step.
 * On a phone the menu is at the top, or at the bottom for a screen with a bar there.
 * `place` moves it, with classes, on a screen that has something of its own in that corner.
 */
export function useSteps<Step extends string>(steps: { value: Step; label: string }[], hasBar = false, done = "You are signed in", place?: string) {
  const asked = useSearchParams().get("step");
  const first = steps.find((s) => s.value === asked)?.value ?? steps[0].value;
  const [from, setFrom] = useState(first);
  const [at, setAt] = useState(first);
  const [picked, setPicked] = useState(0);
  const start = (step: Step) => {
    setFrom(step);
    setAt(step);
    setPicked((n) => n + 1);
  };
  const finish = () => {
    toast.success(done, { id: "flow-demo", description: "This is a demo, so it starts again here. Your app opens its own page." });
    start(steps[0].value);
  };
  const past = (step: Step) => steps.findIndex((s) => s.value === from) > steps.findIndex((s) => s.value === step);
  const picker = (
    <Picker
      label="Step to show"
      value={at}
      options={steps.map((s, n) => ({ value: s.value, label: `${n + 1}. ${s.label}` }))}
      onPick={start}
      place={cn("fixed bottom-4 left-4", !hasBar && "max-sm:top-4 max-sm:right-4 max-sm:bottom-auto max-sm:left-auto", place)}
    />
  );
  return { from, past, picked, setAt, finish, picker };
}

/*
 * For a screen that is one place and not a flow: opens it in one of its views,
 * or on ?view=. `view` is the one that was picked, and `picked` is a key that
 * starts the screen again. `place` keeps the menu off what the screen has there.
 */
export function useViews<View extends string>(
  views: readonly { value: View; label: string }[],
  place: "bottom-left" | "bottom-right" | "bottom" | "top" | "top-right" | "above-bar" = "bottom-left"
) {
  const asked = useSearchParams().get("view");
  const [view, setView] = useState(views.find((v) => v.value === asked)?.value ?? views[0].value);
  const [picked, setPicked] = useState(0);
  const picker = (
    <Picker
      label="View to show"
      value={view}
      options={views}
      onPick={(value) => {
        setView(value);
        setPicked((n) => n + 1);
      }}
      place={cn(
        "fixed z-40",
        place === "bottom-left" && "bottom-4 left-4",
        place === "bottom-right" && "right-4 bottom-4",
        place === "bottom" && "inset-x-0 bottom-4 mx-auto w-fit",
        place === "top" && "inset-x-0 top-2 mx-auto w-fit",
        place === "top-right" && "top-4 right-4",
        /* A bar and a message box can be at the bottom of a phone. */
        place === "above-bar" && "right-3 bottom-32"
      )}
      /* On a phone only the arrow, so it covers as little of the screen as it can. */
      trigger="max-md:size-9 max-md:justify-center max-md:p-0 max-md:*:data-[slot=select-value]:hidden"
    />
  );
  return { view, picked, picker };
}
