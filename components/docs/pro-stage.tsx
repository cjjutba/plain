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
import { PRO_ALLOWS, useHere, useOwnTab, useProOpen, withMode } from "./pro-open";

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
const PART = "min-h-[min(420px,50dvh)]";
/* A button on top of a picture. */
const OVER = "border border-line bg-raised text-ink shadow-float";
const SIZES = "(min-width: 1200px) 1152px, 100vw";

/** The picture over something that runs, until it is there. */
const cover = (gone: boolean) => cn("pointer-events-none absolute inset-0 bg-page transition-opacity duration-(--motion-base) motion-reduce:transition-none", gone && "opacity-0");

/** False until it may start. Once it runs it goes on, also behind its picture. */
function useBegun(waits: boolean) {
  const [begun, setBegun] = useState(!waits);
  if (!waits && !begun) setBegun(true);
  return begun;
}

/** Something that runs, with its picture over it until it is there. */
function Live({ src, title, phone, picture, waits = false }: { src: string; title: string; phone: boolean; picture?: React.ReactNode; /** Only its picture shows for now. */ waits?: boolean }) {
  const [there, setThere] = useState(false);
  const begun = useBegun(waits);
  const loads = useRef(0);
  const soon = useRef<ReturnType<typeof setTimeout>>(undefined);
  /* The frame goes when the page is left, so it starts again from its picture. */
  useEffect(
    () => () => {
      clearTimeout(soon.current);
      loads.current = 0;
      setThere(false);
    },
    [],
  );
  /* The frame is on another address, so all this hears is that a page has loaded. An app comes second, after the page that signs someone in. */
  const last = src.includes("/preview?") ? 2 : 1;
  const onLoad = () => {
    clearTimeout(soon.current);
    soon.current = setTimeout(() => setThere(true), ++loads.current >= last ? 400 : 4000);
  };
  return (
    <div className={cn(PAGE, phone ? NARROW : WIDE)}>
      {begun ? <BlockFrame src={src} title={title} width={phone ? 390 : 1280} height={phone ? 780 : 800} onLoad={onLoad} allow={PRO_ALLOWS} /> : <div className="aspect-[1280/800]" />}
      {picture && <div className={cover(there && !waits)}>{picture}</div>}
    </div>
  );
}

const PRO_ORIGIN = PRO_URL && URL.canParse(PRO_URL) ? new URL(PRO_URL).origin : undefined;

/** Escape in an app that has no use for it closes the dialog around it, like anywhere else in the dialog. */
function useEscapeFrom(running: boolean) {
  useEffect(() => {
    if (!running) return;
    const onMessage = (e: MessageEvent) => {
      if (e.origin === PRO_ORIGIN && e.data?.key === "Escape") document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [running]);
}

/** A component or a block that runs, at its real size. It says how tall it is. With a picture over it until then it has the shape of its card, and grows when it is taller. */
function LivePart({ src, title, phone, picture, waits = false }: { src: string; title: string; phone: boolean; picture?: React.ReactNode; waits?: boolean }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(0);
  const here = useHere();
  const begun = useBegun(waits);
  const silent = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin === PRO_ORIGIN && e.source === frame.current?.contentWindow && typeof e.data?.height === "number") setHeight(Math.min(1200, Math.ceil(e.data.height)));
    };
    window.addEventListener("message", onMessage);
    return () => {
      clearTimeout(silent.current);
      window.removeEventListener("message", onMessage);
    };
  }, []);
  /* Plain Pro on your own computer doesn't say it. */
  const onLoad = () => {
    clearTimeout(silent.current);
    silent.current = setTimeout(() => setHeight((said) => said || 800), 1000);
  };
  return (
    <div className={cn(PAGE, WIDE, phone && "max-w-[390px]", /* What runs in it has a box of its own, on the colour of the page. */ picture && "grid aspect-[16/10] after:hidden")}>
      {here && begun ? <iframe ref={frame} src={src} title={title} loading="lazy" allow={PRO_ALLOWS} onLoad={onLoad} className={cn("block w-full border-0", picture ? "min-h-full" : PART)} style={{ height }} /> : !picture && <div className={PART} />}
      {picture && <div className={cover(height > 0 && !waits)}>{picture}</div>}
    </div>
  );
}

/**
 * The preview of something in Plain Pro. The preview of a product is pictures, and the links on the
 * pictures of a product can be pressed, so it can be clicked through like the app. There is
 * nothing under them: the size comes
 * from the page (product-window.tsx), the mode from the site, and the app
 * itself opens in a tab of its own (components/site/preview-link.tsx).
 * For the rest, where Plain Pro is open (pro-open.ts), the real thing runs in the same place, over
 * its picture until it is there. Full screen opens it in a tab of its own, and so does Try it on a phone.
 * A dialog (components/site/product-dialog.tsx) has its own buttons and shows it `bare`.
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
  apart,
  bare,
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
  /** A screen that belongs to no product. */
  apart?: boolean;
  /** Only the preview, for a dialog with buttons of its own. "waits" while the dialog moves, so an app never loads in the middle of that. */
  bare?: "waits" | "runs";
}) {
  const open = useProOpen(apart) === true && !product;
  const onPhone = useOnPhone();
  const links = useLinks(product);
  const [picked, setPicked] = useState<Mode | undefined>(own);
  const [chosen, setDevice] = useState<string>();
  const device = size ?? chosen;
  const [walked, setAt] = useState(start ?? views[0].id);
  /** The pages someone came through, for the back button. */
  const [before, setBefore] = useState<string[]>([]);
  const stage = useRef<HTMLDivElement>(null);
  const names = useMemo(() => new Map(views.flatMap((one) => (one.name ? [[one.name, one] as const] : []))), [views]);

  const view = views.find((one) => one.id === (given ?? walked)) ?? views[0];
  const pictures = view.pictures ?? {};
  /* There is no room for an app inside a page on a phone. */
  const running = open && !onPhone;
  const siteMode = useFrameMode(running);
  useEscapeFrom(running);
  const mode = picked ?? siteMode;
  /* Until someone picks a size, a phone gets the picture of the page on a phone. CSS does that, so it is right before this has loaded. */
  const follows = !device && Boolean(pictures.phone) && !part;
  const phone = (device ? device === "phone" : onPhone && !part) && (running || Boolean(pictures.phone));
  const shownNow = phone ? pictures.phone && phonePictures(pictures) : (pictures.light ?? pictures.dark) && pictures;
  const src = `${PRO_URL}${withMode(view.live, mode)}`;
  const tab = useOwnTab(view.live, mode);
  /* A view with one picture has it in one mode, so there is nothing to switch. */
  const modes = running || Boolean(pictures.light && pictures.dark && !phone);
  const spots = running ? undefined : links[view.name ?? ""];

  const show = (id: string) => {
    setAt(id);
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
          {running && part ? (
            <LivePart key={src} src={src} title={bare ? title : `${title}, ${view.label}`} phone={phone} waits={bare === "waits"} picture={bare && <PartPicture pictures={pictures} mode={mode} alt="" eager className="h-full p-4 sm:p-8" imageClassName="max-h-full" />} />
          ) : running ? (
            <Live key={`${src} ${phone}`} src={src} title={bare ? title : `${title}, ${view.label}`} phone={phone} waits={bare === "waits"} picture={bare && shownNow && <ProPicture pictures={shownNow} mode={mode} alt="" sizes={SIZES} eager />} />
          ) : part ? (
            <PartPicture pictures={pictures} mode={mode} alt={`${title}, ${view.label}`} eager className={cn("w-full p-4 sm:p-8", PART, WIDE)} imageClassName="max-h-[max(260px,calc(100dvh-380px))]" />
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
          {open && !running && !bare && (
            <div className="pointer-events-none absolute inset-0 z-10 grid place-items-center">
              <Button asChild size="lg" className="pointer-events-auto shadow-pop">
                <a href={tab} target="_blank" rel="noreferrer">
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
        {!product && !bare && (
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
                <a href={tab} target="_blank" rel="noreferrer" aria-label={`Open ${title} full screen, in a new tab`} title="Full screen">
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
