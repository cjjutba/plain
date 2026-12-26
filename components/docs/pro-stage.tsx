"use client";

import { Suspense, useEffect, useEffectEvent, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";

import { ArrowLeftIcon } from "@/components/icons/arrow-left";
import { ArrowRightIcon } from "@/components/icons/arrow-right";
import { ExpandIcon } from "@/components/icons/expand";
import { MonitorIcon } from "@/components/icons/monitor";
import { PlayIcon } from "@/components/icons/play";
import { SmartphoneIcon } from "@/components/icons/smartphone";
import { ModePair, useFrameMode } from "@/components/site/look";
import { PartPicture, phonePictures, ProPicture } from "@/components/site/pro-picture";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import type { Mode } from "@/lib/look";
import type { Pictures, ProLinks } from "@/lib/pro";
import { PRO_URL } from "@/lib/site";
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
export type Size = "desktop" | "phone";
export const useOnPhone = () => useSyncExternalStore(watchPhone, () => window.matchMedia(PHONE).matches, () => false);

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
/* A button on top of a picture. */
const OVER = "border border-line bg-raised text-ink shadow-float";
const SIZES = "(min-width: 1200px) 1152px, 100vw";

/**
 * The preview of something in Plain Pro. Everyone sees pictures first. The links on the
 * pictures of a product can be pressed, so it can be clicked through like the app. There is
 * nothing under them: the size comes
 * from the page (product-preview.tsx), the mode from the site, and the app
 * itself has a window of its own (components/site/product-window.tsx).
 * For the rest, where Plain Pro is open for this browser (pro-open.ts), Try it puts the real
 * thing in the same place, and Full screen opens it in a tab of its own.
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
  size,
}: {
  title: string;
  /** The first one shows first. */
  views: ProView[];
  /** The mode it starts in, for a screen with a look of its own. */
  mode?: Mode;
  /** A component or a block: its picture can have any shape. */
  part?: boolean;
  /** The name of the list of views. Without it there is no list. A product has none. */
  list?: string;
  /** The name of the product, to make the links on its pictures work. */
  product?: string;
  /** The view it opens on, when that is not the first. */
  start?: string;
  /** The view to show, when something around it picks that. */
  at?: string;
  /** The size of a product, which is picked outside of this. */
  size?: Size;
}) {
  const open = useProOpen() && !product;
  const onPhone = useOnPhone();
  const links = useLinks(product);
  const [picked, setPicked] = useState<Mode | undefined>(own);
  const [chosen, setDevice] = useState<string>();
  const device = size ?? chosen;
  const [walked, setAt] = useState(start ?? views[0].id);
  /** The pages someone came through, for the back button. */
  const [before, setBefore] = useState<string[]>([]);
  /** The view that runs. Another one starts as a picture again, but not inside a product that is running. */
  const [tried, setTried] = useState<string>();
  const stage = useRef<HTMLDivElement>(null);
  const names = useMemo(() => new Map(views.flatMap((one) => (one.name ? [[one.name, one] as const] : []))), [views]);

  const view = views.find((one) => one.id === (given ?? walked)) ?? views[0];
  const pictures = view.pictures ?? {};
  const running = open && tried === view.id;
  const siteMode = useFrameMode(running);
  const mode = picked ?? siteMode;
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
    const shown = phone && next ? phonePictures(next) : next;
    const picture = shown?.[mode] ?? (phone ? shown?.light : undefined);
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
  /* Some pages have no link to press, most of them at phone size. Then a button goes to the next one. The links load late, and nothing is known before. */
  /* A flow has the picture of the screen it starts on, so from that screen it goes on after the flow. */
  const following = listed[(listed.findIndex((one) => one.id === view.id || (view.unlisted && one.name === view.name)) + 1) % listed.length];
  const stuck = Boolean(product) && Object.keys(links).length > 0 && !spots?.[phone ? "phone" : "wide"]?.some(([, , , , to]) => names.has(to));

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
      {given === undefined && (
        <Suspense fallback={null}>
          <AskedView onAsk={(id) => views.some((one) => one.id === id && one.pictures) && setAt(id)} />
        </Suspense>
      )}
      <div ref={stage} className="scroll-mt-20">
        <div className="relative grid justify-items-center">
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
                  <ProPicture pictures={phonePictures(pictures)} mode={mode} alt={`${title}, ${view.label}, on a phone`} eager={!follows} />
                  {layer("phone")}
                </div>
              )}
            </>
          )}
          {product && (before.length > 0 || stuck) && (
            <div className="absolute right-3 bottom-3 z-10 flex gap-1.5">
              {before.length > 0 && (
                <Button variant="secondary" size="icon-md" aria-label="Back to the page before" title="Back" onClick={back} className={OVER}>
                  <ArrowLeftIcon />
                </Button>
              )}
              {stuck && (
                <Button variant="secondary" size="icon-md" aria-label="Go to the next page" title="Next" onClick={() => go(following.id)} className={OVER}>
                  <ArrowRightIcon />
                </Button>
              )}
            </div>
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

        {product && (
          <p role="status" className="sr-only">
            {view.label}
          </p>
        )}
        {!product && (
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
        )}
      </div>

      {list && (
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
