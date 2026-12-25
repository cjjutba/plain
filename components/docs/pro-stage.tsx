"use client";

import { Suspense, useEffect, useEffectEvent, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";

import { ArrowLeftIcon } from "@/components/icons/arrow-left";
import { ExpandIcon } from "@/components/icons/expand";
import { MonitorIcon } from "@/components/icons/monitor";
import { PlayIcon } from "@/components/icons/play";
import { SmartphoneIcon } from "@/components/icons/smartphone";
import { useKeepInRow } from "@/components/site/keep-in-row";
import { ModePair, useLook } from "@/components/site/look";
import { PartPicture, ProPicture } from "@/components/site/pro-picture";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { Mode } from "@/lib/look";
import type { Pictures, ProLinks } from "@/lib/pro";
import { PRO_URL } from "@/lib/site";
import { THUMB_SIZE, thumbFile } from "@/lib/thumbs";
import { cn } from "@/lib/utils";

import { BlockFrame } from "./block-frame";
import { ProLinksLayer } from "./pro-links";
import { useProOpen } from "./pro-open";

export type ProView = {
  id: string;
  label: string;
  /** Where it runs in Plain Pro. */
  live: string;
  pictures?: Pictures;
  /** The name of its picture. Links on other pictures lead to it by this. */
  name?: string;
  /** Only a link on another picture leads to it, so the list leaves it out. */
  unlisted?: boolean;
};

/** The search opens the page or state that was asked for, as ?view=. It can ask for another one while the page is open. */
function AskedView({ onAsk }: { onAsk: (id: string) => void }) {
  const asked = useSearchParams().get("view");
  const ask = useEffectEvent(onAsk);
  useEffect(() => {
    if (asked) ask(asked);
  }, [asked]);
  return null;
}

const PHONE = "(max-width: 639px)";
const watchPhone = (tell: () => void) => {
  const query = window.matchMedia(PHONE);
  query.addEventListener("change", tell);
  return () => query.removeEventListener("change", tell);
};
const useOnPhone = () => useSyncExternalStore(watchPhone, () => window.matchMedia(PHONE).matches, () => false);

/** Where the links are on the pictures of a product. They load after the page, because it works without them. */
function useLinks(product: string | undefined) {
  const [links, setLinks] = useState<ProLinks>({});
  useEffect(() => {
    if (!product) return;
    let here = true;
    import(`@/content/pro/links/${product}.json`).then(
      (file) => here && setLinks(file.default),
      () => {},
    );
    return () => {
      here = false;
    };
  }, [product]);
  return links;
}

/* The picture takes the whole width of its place. A phone is as tall as the wide page, in the middle. */
const PAGE = "relative w-full overflow-hidden bg-page after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:border after:border-line";
const WIDE = "rounded-[12px] sm:rounded-card";
const NARROW = "max-w-[360px] rounded-[28px] sm:w-[max(31.25%,260px)]";
const SIZES = "(min-width: 1200px) 1152px, 100vw";
/*
 * On the page of a product the picture lies on a card that runs from side to side. It keeps the size it is sharp at,
 * half of its 2016 pixels, in any window with room for it. In the dark the card is darker than most apps, so their edge shows.
 */
const CARD = "rounded-[20px] bg-fill p-4 sm:rounded-[24px] sm:p-10 lg:p-16 dark:bg-surface";

/** The views of a product as small pictures in one row. The one that shows is marked, and stays in sight. */
function Strip({ label, views, at, onPick }: { label: string; views: ProView[]; at: string; onPick: (id: string) => void }) {
  const row = useKeepInRow<HTMLUListElement>('[aria-pressed="true"]', at);
  return (
    <section aria-label={label}>
      {/* The room around the row is for the outlines, which a box that scrolls would cut. */}
      <ul ref={row} className="-mx-5 flex gap-3 overflow-x-auto px-5 py-1 [scrollbar-width:none] sm:-mx-1 sm:px-1 [&::-webkit-scrollbar]:hidden">
        {views.map((one) => (
          <li key={one.id} className="w-[128px] shrink-0 sm:w-[160px]">
            <button type="button" aria-pressed={one.id === at} onClick={() => onPick(one.id)} className="group block w-full rounded-[10px] text-left text-[13px] text-ink-2 transition-colors hover:text-ink focus-ring aria-pressed:text-ink">
              <span className="relative block aspect-[16/10] overflow-hidden rounded-[10px] bg-fill after:absolute after:inset-0 after:rounded-[inherit] after:border after:border-line group-aria-pressed:after:border-2 group-aria-pressed:after:border-brand">
                {one.name &&
                  (["light", "dark"] as const).map((mode) =>
                    one.pictures?.[mode] ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img key={mode} src={thumbFile(one.name!, mode)} {...THUMB_SIZE} alt="" loading="lazy" decoding="async" className={cn("h-auto w-full", one.pictures.light && one.pictures.dark && (mode === "dark" ? "hidden dark:block" : "dark:hidden"))} />
                    ) : null,
                  )}
              </span>
              <span className="mt-1.5 block truncate">{one.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

/**
 * The preview of something in Plain Pro. Everyone sees pictures first. The links on the
 * pictures of a product can be pressed, so it can be clicked through like the app.
 * Where Plain Pro is open for this browser (pro-open.ts), Try it puts the real thing in
 * the same place, and Full screen opens it in a tab of its own.
 */
export function ProStage({
  title,
  views,
  mode: own,
  part = false,
  list,
  product,
  start,
  at: given,
}: {
  title: string;
  /** The first one shows first. */
  views: ProView[];
  /** The mode it starts in, for a screen with a look of its own. */
  mode?: Mode;
  /** A component or a block: its picture can have any shape. */
  part?: boolean;
  /** The name of the list of views. Without it there is no list. */
  list?: string;
  /** The name of the product, to make the links on its pictures work. */
  product?: string;
  /** The view it opens on, when that is not the first. */
  start?: string;
  /** The view to show, when something around it picks that. */
  at?: string;
}) {
  const open = useProOpen();
  const look = useLook();
  const onPhone = useOnPhone();
  const links = useLinks(open ? undefined : product);
  const [picked, setPicked] = useState<Mode | undefined>(own);
  const [device, setDevice] = useState<string>();
  const [walked, setAt] = useState(start ?? views[0].id);
  /** The pages someone came through, for the back button. */
  const [before, setBefore] = useState<string[]>([]);
  /** The view that runs. Another one starts as a picture again, but not inside a product that is running. */
  const [tried, setTried] = useState<string>();
  const stage = useRef<HTMLDivElement>(null);
  const names = useMemo(() => new Map(views.flatMap((one) => (one.name ? [[one.name, one] as const] : []))), [views]);

  const mode = picked ?? look.mode;
  const view = views.find((one) => one.id === (given ?? walked)) ?? views[0];
  const pictures = view.pictures ?? {};
  const running = open && tried === view.id;
  /* Until someone picks a size, a phone gets the picture of the page on a phone. CSS does that, so it is right before this has loaded. */
  const follows = !device && Boolean(pictures.phone) && !part;
  const phone = (device ? device === "phone" : onPhone && !part) && (running || Boolean(pictures.phone));
  const src = `${PRO_URL}${view.live}${view.live.includes("?") ? "&" : "?"}mode=${mode}`;
  /* A view with one picture has it in one mode, so there is nothing to switch. */
  const modes = running || Boolean(pictures.light && pictures.dark && !phone);
  const spots = running ? undefined : links[view.name ?? ""];

  const show = (id: string) => {
    setAt(id);
    if (tried) setTried(id);
    /* The list is under the preview, so on a small window the preview can be out of sight. */
    if (stage.current && stage.current.getBoundingClientRect().top < 0) stage.current.scrollIntoView({ block: "start" });
  };
  const go = (id: string) => {
    if (id === view.id) return;
    setBefore((all) => [...all, view.id]);
    show(id);
  };
  const back = () => {
    show(before.at(-1)!);
    setBefore((all) => all.slice(0, -1));
  };
  /* The picture of the next page is on its way before the press, so the page changes at once. */
  const reach = (to: string) => {
    const next = names.get(to)?.pictures;
    const picture = phone ? next?.phone : next?.[mode];
    if (!picture) return;
    const img = new Image();
    if (picture.srcSet) {
      img.sizes = SIZES;
      img.srcset = picture.srcSet;
    }
    img.src = picture.src;
  };
  const layer = (size: "wide" | "phone") => {
    const here = spots?.[size]?.filter(([, , , , to]) => names.has(to));
    if (!here?.length) return null;
    return <ProLinksLayer key={`${view.id}-${size}`} size={size} links={here} titleOf={(to) => names.get(to)!.label} onReach={reach} onOpen={(to) => go(names.get(to)!.id)} />;
  };

  const listed = views.filter((one) => !one.unlisted);

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      {given === undefined && (
        <Suspense fallback={null}>
          <AskedView onAsk={(id) => views.some((one) => one.id === id && one.pictures) && setAt(id)} />
        </Suspense>
      )}
      <div ref={stage} className="scroll-mt-20">
        <div className={cn(product && CARD)}>
          <div className={cn("relative grid justify-items-center", product && "mx-auto max-w-[1008px]")}>
            {running ? (
              <BlockFrame
                key={src}
                src={src}
                title={`${title}, ${view.label}`}
                width={phone ? 390 : 1280}
                height={phone ? 780 : 800}
                className={cn(PAGE, phone ? NARROW : WIDE)}
              />
            ) : part ? (
              <PartPicture pictures={pictures} mode={mode} alt={`${title}, ${view.label}`} eager className={cn("min-h-[min(420px,50dvh)] w-full p-4 sm:p-8", WIDE)} imageClassName="max-h-[max(260px,calc(100dvh-380px))]" />
            ) : (
              <>
                {(follows || !phone) && (
                  <div className={cn(PAGE, WIDE, follows && "max-sm:hidden")}>
                    <ProPicture pictures={pictures} mode={mode} alt={`${title}, ${view.label}`} sizes={SIZES} eager={!follows} />
                    {layer("wide")}
                  </div>
                )}
                {(follows || phone) && (
                  <div className={cn(PAGE, NARROW, follows && "sm:hidden")}>
                    <ProPicture pictures={{ light: pictures.phone }} alt={`${title}, ${view.label}, on a phone`} eager={!follows} />
                    {layer("phone")}
                  </div>
                )}
              </>
            )}
            {open && !running && (
              <div className="pointer-events-none absolute inset-0 z-10 grid place-items-center">
                <Button size="lg" className="pointer-events-auto shadow-pop max-sm:hidden" onClick={() => setTried(view.id)}>
                  <PlayIcon />
                  Try it
                </Button>
                {/* There is no room for an app inside a page on a phone. */}
                <Button asChild size="lg" className="pointer-events-auto shadow-pop sm:hidden">
                  <a href={src} target="_blank" rel="noreferrer">
                    <PlayIcon />
                    Try it
                  </a>
                </Button>
              </div>
            )}
          </div>
        </div>

        <div className="mt-3 flex min-h-9 items-center gap-1.5">
          {before.length > 0 && (
            <Button variant="ghost" size="icon-sm" aria-label="Back to the page before" onClick={back}>
              <ArrowLeftIcon />
            </Button>
          )}
          <p aria-live="polite" className="min-w-0 flex-1 truncate text-[14.5px] font-medium">
            {given === undefined && (views.length > 1 ? view.label : title)}
          </p>
          <ToggleGroup type="single" aria-label="Preview width" value={phone ? "phone" : "desktop"} onValueChange={(value) => value && setDevice(value)} className={cn(part && !pictures.phone && !running && "hidden")}>
            <ToggleGroupItem value="desktop" aria-label="Desktop" title="Desktop" className="px-2">
              <MonitorIcon />
            </ToggleGroupItem>
            <ToggleGroupItem value="phone" aria-label="Phone" title="Phone" className="px-2" disabled={!running && !pictures.phone}>
              <SmartphoneIcon />
            </ToggleGroupItem>
          </ToggleGroup>
          {modes && <ModePair value={mode} onChange={setPicked} />}
          {open && (
            <Button asChild variant="ghost" size="icon-sm" className="max-sm:hidden">
              <a href={src} target="_blank" rel="noreferrer" aria-label={`Open ${title} full screen, in a new tab`} title="Full screen">
                <ExpandIcon />
              </a>
            </Button>
          )}
        </div>
      </div>

      {list && product && <Strip label={list} views={listed} at={view.id} onPick={go} />}
      {list && !product && (
        <section aria-label={list}>
          <h2 className="mb-3 text-[17px] font-semibold tracking-[-0.015em]">
            {list} <span className="font-normal text-ink-2 tabular-nums">{listed.length}</span>
          </h2>
          <ul className="flex flex-wrap gap-1.5">
            {listed.map((one) => (
              <li key={one.id}>
                {open || one.pictures ? (
                  <button
                    type="button"
                    aria-pressed={one.id === view.id}
                    onClick={() => go(one.id)}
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
          {!open && listed.some((one) => !one.pictures) && <p className="mt-3 text-[13.5px] text-ink-2">Press a filled one for its picture. All of them come with the code.</p>}
        </section>
      )}
    </div>
  );
}
