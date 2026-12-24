"use client";

import { Fragment, Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

/** Stands in for a server. */
export const later = (ms = 900) => new Promise<void>((done) => setTimeout(done, ms));

/*
 * The screens are one small app. A link in one of them goes to the next
 * inside the same window, so the frame on a screen's page is that app too.
 */
export const ROUTES: Record<string, string> = {
  "/overview": "/view/overview-screen",
  "/inbox": "/view/inbox-screen",
  "/issues": "/view/issues-screen",
  "/board": "/view/board-screen",
  "/projects": "/view/projects-screen",
  "/calendar": "/view/calendar-screen",
  "/ask": "/view/ask-screen",
  "/settings": "/view/settings-screen",
  "/settings/members": "/view/settings-screen?page=members",
  "/settings/billing": "/view/settings-screen?page=billing",
  "/plans": "/view/plans-screen",
  "/sign-in": "/view/pill-auth-screen",
  "/welcome": "/view/onboarding-screen",
};

export function useGo() {
  const router = useRouter();
  return (href: string) => {
    if (href.startsWith("/ask/")) return router.push("/view/chat-screen");
    if (href.startsWith("/issues/")) return router.push(`/view/issue-detail-screen?id=${href.slice(8)}`);
    /* A project is its issues. */
    if (href.startsWith("/projects/")) return router.push("/view/issues-screen");
    if (href === "#") return;
    /* Anything else is a page the demo does not have, which has a screen too. */
    router.push(ROUTES[href] ?? "/view/status-screen");
  };
}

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

/** Opens an item at the start on a wide window only, so a phone starts on the list. Null until it knows. */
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

/** A flow reads ?step= from the address, which a page can only do inside a Suspense. */
export function Asked({ children }: { children: React.ReactNode }) {
  return <Suspense>{children}</Suspense>;
}

/*
 * Starts a flow on any of its steps, or on ?step=. `from` is where the screen
 * starts, `at` is where it is now. Picking a step starts it again from there.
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
  /* Not part of the screen. */
  const picker = (
    <div className={cn("fixed bottom-4 left-4", !hasBar && "max-sm:top-4 max-sm:right-4 max-sm:bottom-auto max-sm:left-auto", place)}>
      <Select value={at} onValueChange={(value) => start(value as Step)}>
        <SelectTrigger aria-label="Step to show" className="shadow-float">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {steps.map((s, n) => (
            <SelectItem key={s.value} value={s.value}>
              {n + 1}. {s.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
  return { from, picked, setAt, finish, picker };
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
  /* Not part of the screen. */
  const picker = (
    <div
      className={cn(
        "fixed z-40",
        place === "bottom-left" && "bottom-4 left-4",
        place === "bottom-right" && "right-4 bottom-4",
        place === "bottom" && "inset-x-0 bottom-4 mx-auto w-fit",
        place === "top" && "inset-x-0 top-2 mx-auto w-fit",
        place === "top-right" && "top-4 right-4",
        /* A bar and a message box can be at the bottom of a phone. */
        place === "above-bar" && "right-3 bottom-32"
      )}
    >
      <Select
        value={view}
        onValueChange={(value) => {
          setView(value as View);
          setPicked((n) => n + 1);
        }}
      >
        {/* On a phone only the arrow, so it covers as little of the screen as it can. */}
        <SelectTrigger
          aria-label="View to show"
          className="shadow-float max-md:size-9 max-md:justify-center max-md:p-0 max-md:*:data-[slot=select-value]:hidden"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {views.map((v) => (
            <SelectItem key={v.value} value={v.value}>
              {v.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
  return { view, picked, picker };
}
