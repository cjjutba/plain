"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import { ArrowLeftIcon } from "@/components/icons/arrow-left";
import { CodeIcon } from "@/components/icons/code";
import { MonitorIcon } from "@/components/icons/monitor";
import { SmartphoneIcon } from "@/components/icons/smartphone";
import { TabletIcon } from "@/components/icons/tablet";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { Mode } from "@/lib/look";

import { ModeHotkey, ModePair } from "./look";
import { Still, useReady, type StillPictures } from "./still";
import type { Shown } from "./view-talk";

/* The whole window, or the width of a device in the middle of it. */
const WIDTHS = [
  { id: "full", label: "Whole window", icon: MonitorIcon, width: undefined },
  { id: "tablet", label: "Tablet", icon: TabletIcon, width: 768 },
  { id: "phone", label: "Phone", icon: SmartphoneIcon, width: 390 },
] as const;

/** One screen, running, with a thin bar over it. */
export function TryWindow({ name, title, mode: own, still }: { name: string; title: string; /** The mode it starts in, for a screen with a look of its own. */ mode?: Mode; /** Its picture at phone size. */ still?: StillPictures }) {
  const asked = useSearchParams();
  const wish = asked.get("mode");
  /* The mode it opens in. Only a screen with a look of its own has one, the rest follow the site. */
  const start = own && (wish === "light" || wish === "dark" ? wish : own);
  const [mode, setMode] = useState(start);
  const [size, setSize] = useState("full");
  const frame = useRef<HTMLIFrameElement>(null);
  const [here, setHere] = useState(false);
  const ready = useReady(frame, here);
  /* A link in one screen opens the next in the frame, so the bar follows what is on show. */
  const [shown, setShown] = useState<Omit<Shown, "mode">>({ name, title });

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      const now: Shown | undefined = e.data?.shown;
      if (!now || e.origin !== location.origin || e.source !== frame.current?.contentWindow) return;
      setShown(now);
      setMode((mode) => mode && now.mode);
    };
    window.addEventListener("message", onMessage);
    /* The frame comes once this can hear it. Next keeps a page you left, hidden, so it goes with the page. */
    queueMicrotask(() => setHere(true));
    return () => {
      window.removeEventListener("message", onMessage);
      setHere(false);
    };
  }, []);

  /* The frame changes in place. A new address for it would lose what someone typed, and add a step to the Back button. */
  const change = mode && ((to: Mode) => (setMode(to), frame.current?.contentWindow?.postMessage({ mode: to }, location.origin)));

  const query = new URLSearchParams();
  if (start) query.set("mode", start);
  /* The step of a flow, or the view of a screen, that it opens on. */
  for (const key of ["step", "view"]) if (asked.get(key)) query.set(key, asked.get(key)!);
  const src = `/view/${name}${query.size ? `?${query}` : ""}`;

  return (
    <div className="flex h-dvh flex-col bg-canvas text-ink">
      <ModeHotkey value={mode} onChange={change} />
      <header className="flex h-[52px] shrink-0 items-center gap-2 border-b border-line bg-surface px-3">
        <Button asChild variant="ghost" size="icon-sm">
          <Link href="/screens" aria-label="All screens">
            <ArrowLeftIcon />
          </Link>
        </Button>
        <h1 className="min-w-0 flex-1 truncate text-[14.5px] font-medium">{shown.title}</h1>
        <ToggleGroup type="single" aria-label="Preview width" value={size} onValueChange={(value) => value && setSize(value)} className="hidden lg:inline-flex">
          {WIDTHS.map((one) => (
            <ToggleGroupItem key={one.id} value={one.id} aria-label={one.label} title={one.label} className="px-2">
              <one.icon />
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <ModePair value={mode} onChange={change} />
        <Button asChild size="sm">
          <Link href={`/screens/${shown.name}`}>
            <CodeIcon />
            Get the code
          </Link>
        </Button>
      </header>
      <main className="relative min-h-0 flex-1">
        {here && <iframe ref={frame} src={src} title={`${shown.title}, live`} className="mx-auto block size-full border-0 bg-page" style={{ maxWidth: WIDTHS.find((one) => one.id === size)?.width }} />}
        {/* The picture is of the first step, in the mode of the screen. */}
        {still && start === own && !asked.get("step") && !asked.get("view") && <Still pictures={still} gone={ready} />}
      </main>
    </div>
  );
}
