"use client";

import { Suspense, useEffect, useEffectEvent, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";

import { ArrowUpRightIcon } from "@/components/icons/arrow-up-right";
import { MonitorIcon } from "@/components/icons/monitor";
import { SmartphoneIcon } from "@/components/icons/smartphone";
import { ModePair, useLook } from "@/components/site/look";
import { ProPicture } from "@/components/site/pro-picture";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { Mode } from "@/lib/look";
import type { Pictures } from "@/lib/pro";
import { PRO_URL } from "@/lib/site";
import { cn } from "@/lib/utils";

import { BlockFrame } from "./block-frame";

export type ProView = { id: string; label: string; /** Where it runs in Plain Pro. */ live: string; pictures?: Pictures };

/** True once Plain Pro answers at PRO_URL. Always false on the public site, where PRO_URL is not set. */
function useProRunning() {
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!PRO_URL) return;
    let here = true;
    /* The answer can't be read from another address. That there is one is enough. */
    const ask = () => fetch(`${PRO_URL}/robots.txt`, { mode: "no-cors", cache: "no-store" }).then(() => here && setRunning(true), () => here && setRunning(false));
    void ask();
    /* It may start after the page did. */
    const again = window.setInterval(ask, 5000);
    return () => {
      here = false;
      window.clearInterval(again);
    };
  }, []);
  return running;
}

/** The search opens the page or state that was asked for, as ?view=. It can ask for another one while the page is open. */
function AskedView({ onAsk }: { onAsk: (id: string) => void }) {
  const asked = useSearchParams().get("view");
  const ask = useEffectEvent(onAsk);
  useEffect(() => {
    if (asked) ask(asked);
  }, [asked]);
  return null;
}

/**
 * The preview of something in Plain Pro. The public site shows pictures of it,
 * because a live preview would send its code to every visitor. When Plain Pro
 * runs on the same computer (pnpm dev:pro), the real thing is in the frame.
 */
export function ProStage({
  title,
  views,
  mode: own,
  part = false,
  list,
}: {
  title: string;
  /** The first one shows first. */
  views: ProView[];
  /** The mode it starts in, for a screen with a look of its own. */
  mode?: Mode;
  /** A component or a block: its picture can have any shape. */
  part?: boolean;
  /** The heading over the list of views. Without it there is no list. */
  list?: string;
}) {
  const running = useProRunning();
  const look = useLook();
  const [picked, setPicked] = useState<Mode | undefined>(own);
  const [device, setDevice] = useState("desktop");
  const [at, setAt] = useState(views[0].id);
  const stage = useRef<HTMLDivElement>(null);
  const pick = (id: string) => {
    setAt(id);
    /* The list is under the preview, so on a small window the preview can be out of sight. */
    if (stage.current && stage.current.getBoundingClientRect().top < 0) stage.current.scrollIntoView({ block: "start" });
  };

  const mode = picked ?? look.mode;
  const view = views.find((one) => one.id === at) ?? views[0];
  const pictures = view.pictures ?? {};
  const phone = device === "phone" && (running || Boolean(pictures.phone));
  const src = running ? `${PRO_URL}${view.live}${view.live.includes("?") ? "&" : "?"}mode=${mode}` : "";
  /* A view with one picture has it in one mode, so there is nothing to switch. */
  const modes = running || Boolean(pictures.light && pictures.dark && !phone);
  const open = (one: ProView) => running || Boolean(one.pictures);

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-8">
      <Suspense fallback={null}>
        <AskedView onAsk={(id) => views.some((one) => one.id === id && one.pictures) && setAt(id)} />
      </Suspense>
      <div ref={stage} className="scroll-mt-20 overflow-hidden rounded-(--card-radius) border border-line bg-surface shadow-card">
        <div className="flex h-[52px] items-center gap-2 border-b border-line px-3">
          <ToggleGroup type="single" aria-label="Preview width" value={phone ? "phone" : "desktop"} onValueChange={(value) => value && setDevice(value)}>
            <ToggleGroupItem value="desktop" aria-label="Desktop" title="Desktop" className="px-2">
              <MonitorIcon />
            </ToggleGroupItem>
            <ToggleGroupItem value="phone" aria-label="Phone" title="Phone" className="px-2" disabled={!running && !pictures.phone}>
              <SmartphoneIcon />
            </ToggleGroupItem>
          </ToggleGroup>
          <p aria-live="polite" className="min-w-0 flex-1 truncate px-1 text-[13.5px] text-ink-2">
            {views.length > 1 ? view.label : title}
          </p>
          {running && (
            <Button asChild variant="ghost" size="sm" className="max-sm:hidden">
              <a href={src} target="_blank" rel="noreferrer">
                Open alone
                <ArrowUpRightIcon />
              </a>
            </Button>
          )}
          {modes && <ModePair value={mode} onChange={setPicked} />}
        </div>
        {running ? (
          <BlockFrame key={src} name={view.id} src={src} title={`${title}, ${view.label}`} width={phone ? 390 : undefined} height={phone ? 780 : 900} className="bg-canvas" />
        ) : (
          <div className={cn("grid justify-items-center bg-canvas", part && "place-items-center bg-page p-6 sm:p-10", phone && "py-8")}>
            {phone ? (
              <ProPicture pictures={{ light: pictures.phone }} alt={`${title} on a phone`} eager className="max-w-[390px] rounded-[28px] border border-line" />
            ) : (
              <ProPicture pictures={pictures} mode={mode} alt={`${title}, ${view.label}`} eager className={part ? "w-auto max-w-full" : undefined} />
            )}
          </div>
        )}
      </div>

      {list && (
        <section aria-label={list}>
          <h2 className="text-[17px] font-semibold tracking-[-0.015em]">
            {list} <span className="font-normal text-ink-2 tabular-nums">{views.length}</span>
          </h2>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {views.map((one) => (
              <li key={one.id}>
                {open(one) ? (
                  <button
                    type="button"
                    aria-pressed={one.id === view.id}
                    onClick={() => pick(one.id)}
                    className={cn("h-8 rounded-pill bg-fill px-3.5 text-[13.5px] transition-colors hover:bg-hover focus-ring", one.id === view.id && "bg-ink text-page hover:bg-ink")}
                  >
                    {one.label}
                  </button>
                ) : (
                  <span className="inline-flex h-8 items-center rounded-pill border border-line px-3.5 text-[13.5px] text-ink-2">{one.label}</span>
                )}
              </li>
            ))}
          </ul>
          {!running && views.some((one) => !one.pictures) && <p className="mt-3 text-[13.5px] text-ink-2">Press a filled one for its picture. All of them come with the code.</p>}
        </section>
      )}
    </div>
  );
}
