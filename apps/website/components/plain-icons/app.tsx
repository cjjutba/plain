"use client";

/*
 * Plain Icons: a page of the library like the others, with its row of filters, a card for every icon and a
 * bar at the bottom for the one that was picked. The address follows the pick, so /icons/bell is the same page
 * with the bell picked, to share or to come back to. ?q= has the words of the search and #icons-files the kind.
 */
import { useCallback, useEffect, useEffectEvent, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

import { IconStyleSync, useIconStyle } from "@/components/docs/icon-style";
import { IconSounds, playIconSound } from "@/components/icons/icon-sounds";
import { VolumeIcon } from "@/components/icons/volume";
import { VolumeOffIcon } from "@/components/icons/volume-off";
import { CollectionBar } from "@/components/site/collection-bar";
import { PILL } from "@/components/site/filter-row";
import { GUTTER } from "@/components/site/frame";
import { ListNote } from "@/components/site/list-note";
import { useOpened } from "@/components/site/opened";
import { CollectionPage } from "@/components/site/page-top";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { ACCOUNTS_ON, ICONS_BY_EMAIL } from "@/lib/accounts";
import { sayAddress } from "@/lib/address";
import { find } from "@/lib/find";
import { ICON_CATEGORIES, ICON_PIXELS, ICON_STYLE, ICON_STYLES } from "@/lib/icons";
import type { Entry } from "@/lib/library";
import { later } from "@/lib/later";
import { addRecent } from "@/lib/recent";
import { cn } from "@/lib/utils";

import { Dock } from "./dock";
import { DrawingsContext, AHEAD, fetchJson, useDrawings, type Drawings } from "./drawings";
import type { ListedIcon } from "./types";
import { FullSet, ProWait } from "./full-set";
import { forgetKey, useProIcons } from "./unlock";
import { Wall, type Section } from "./wall";

/* The card for the email is extra, so the page does without it when its file doesn't come. */
/* The window for a key comes when it is asked for, and the page stays when it doesn't. */
function NoKeyWindow({ onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  useEffect(() => {
    toast.error("That didn't load. Reload the page and try again.");
    onOpenChange(false);
  }, [onOpenChange]);
  return null;
}
/** What the panel under the free icons says is left: of a kind, of a search or of all. */
function fullSetTitle(locked: number, usable: number, label: string | undefined, of: "all" | "kind" | "search") {
  const many = locked.toLocaleString("en");
  if (of === "search") return `${many} more ${locked === 1 ? "match" : "matches"} in Plain Pro`;
  if (of === "all") return `${many} more ${locked === 1 ? "icon" : "icons"} with Plain Pro`;
  return usable ? `${many} more in ${label} with Plain Pro` : `${many} ${locked === 1 ? "icon" : "icons"} in ${label} with Plain Pro`;
}

const KeyWindow = later(() => import("./key-window").then((m) => m.KeyWindow, () => NoKeyWindow));
const SendIcons = later(() => import("./send-icons").then((m) => m.SendIcons, () => () => null));

/* The sizes of the kit, and two larger ones to look closely. */
const SIZES = [...ICON_PIXELS, 40, 48].map((px) => ({ id: String(px), label: `${px}px` }));
type Kind = "all" | (typeof ICON_CATEGORIES)[number]["id"];
const isOf = (icon: ListedIcon, kind: Kind) => kind === "all" || icon.category === kind;

const labelOf = Object.fromEntries(ICON_CATEGORIES.map(({ id, label }) => [id, label]));
/* What the search of the site knows of an icon, so it is found by the same words and spelling mistakes here. */
const entryOf = ({ name, title, category, words }: ListedIcon): Entry => ({ kind: "icon", title, text: "", from: labelOf[category], href: name, pro: false, words });

const LINK = "rounded-sm transition-colors hover:text-ink focus-ring";

/* A press on an icon plays its sound. Someone who turns it off keeps it off on their next visit. */
const MUTED = "plain-icons-muted";
const muteListeners = new Set<() => void>();
let mutedNow: boolean | undefined;
function readMuted() {
  if (mutedNow === undefined) {
    try {
      mutedNow = localStorage.getItem(MUTED) === "1";
    } catch {
      mutedNow = false;
    }
  }
  return mutedNow;
}
function setMuted(muted: boolean) {
  mutedNow = muted;
  try {
    localStorage.setItem(MUTED, muted ? "1" : "0");
  } catch {
    /* Without a place to keep it, it holds for this visit. */
  }
  muteListeners.forEach((tell) => tell());
}
const onMuted = (tell: () => void) => {
  muteListeners.add(tell);
  return () => void muteListeners.delete(tell);
};

/** The kind the address names, as in /icons#icons-files. */
const kindIn = (hash: string): Kind | undefined => {
  const id = hash.replace(/^#icons-/, "");
  return hash.startsWith("#icons-") && ICON_CATEGORIES.some((c) => c.id === id) ? (id as Kind) : undefined;
};

/** Writes what is picked and which kind shows into the address, keeping the style that is in it. It makes no step for Back. */
function writeAddress(picked: string | undefined, kind: Kind) {
  const url = new URL(window.location.href);
  url.pathname = picked ? `/icons/${picked}` : "/icons";
  url.hash = kind === "all" ? "" : `icons-${kind}`;
  window.history.replaceState(window.history.state, "", url);
  sayAddress();
}

export function IconsApp({ listed, outlines, arrived, total, free }: {
  /** Every icon. The page of one icon leaves it out, so there are not 1,600 of them in each of 1,600 pages, and asks for it. */
  listed?: readonly ListedIcon[];
  /** The drawings that come with the page. */
  outlines: Drawings;
  /** The icon whose page this is. */
  arrived?: ListedIcon;
  total: number;
  free: number;
}) {
  const [fetched, setFetched] = useState<readonly ListedIcon[]>();
  const all = listed ?? fetched;
  /* For who has Pro the drawings of its icons come too, and they are then used like the free ones. */
  const { pro, wait, retry } = useProIcons();
  const icons = useMemo(() => (pro ? all?.map((icon) => (icon.sheet && pro.icons[icon.name] ? { ...icon, sheet: undefined, pro: true, sound: icon.name } : icon)) : all), [all, pro]);
  const open = Boolean(pro);
  /* The window that takes a license key: nothing until it is asked for. */
  const [keying, setKeying] = useState<boolean>();
  const askKey = ACCOUNTS_ON ? () => setKeying(true) : undefined;
  /* Only unlocked drawings need the site's preview files. */
  const previews = useMemo(() => {
    if (!pro) return;
    const files: Record<string, string> = {};
    for (const name of Object.keys(pro.icons)) files[name] = `/icon-sounds/${name}.mp3`;
    return files;
  }, [pro]);
  const [failed, setFailed] = useState(false);
  const [tries, setTries] = useState(0);
  /* The page and the search ask for the list once between them, and both have it when it comes. */
  const asking = useRef<Promise<readonly ListedIcon[]>>(undefined);
  const loadList = useCallback(
    () =>
      (asking.current ??= fetchJson<ListedIcon[]>("/api/icons/all").then(
        (all) => {
          setFetched(all);
          return all;
        },
        (error) => {
          asking.current = undefined;
          setFailed(true);
          throw error;
        },
      )),
    [],
  );
  useEffect(() => {
    if (!listed) loadList().catch(() => {});
  }, [listed, tries, loadList]);

  const [freeDrawings, need] = useDrawings(outlines);
  const drawings = useMemo(() => (pro ? { ...freeDrawings, ...pro.icons } : freeDrawings), [freeDrawings, pro]);
  const [style, setStyle] = useIconStyle();
  const muted = useSyncExternalStore(onMuted, readMuted, () => false);
  const Sound = muted ? VolumeOffIcon : VolumeIcon;
  const [size, setSize] = useState("24");
  const [kind, setKind] = useState<Kind>("all");
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState(arrived?.name);
  const pickedIcon = picked ? (icons?.find((icon) => icon.name === picked) ?? (arrived?.name === picked ? arrived : undefined)) : undefined;

  useOpened("icon", pickedIcon && `icons/${pickedIcon.name}`, !!(pickedIcon?.pro || pickedIcon?.sheet));

  const dock = useRef<HTMLElement>(null);
  /* The search of the site shows what was opened last, and an icon that was picked was. */
  useEffect(() => addRecent(picked ? `/icons/${picked}` : "/icons"), [picked]);

  const choose = (next: Kind) => {
    setKind(next);
    writeAddress(picked, next);
  };
  const search = (words: string) => {
    setQuery(words);
    const url = new URL(window.location.href);
    if (words.trim()) url.searchParams.set("q", words.trim());
    else url.searchParams.delete("q");
    window.history.replaceState(window.history.state, "", url);
  };

  /* A pick from the keyboard goes on to the bar, where the ways to take the icon are. */
  const toDock = useRef(false);
  useEffect(() => {
    if (!toDock.current) return;
    toDock.current = false;
    dock.current?.focus({ preventScroll: true });
  }, [picked]);

  const pick = useCallback((name: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    /* A new tab or a new window is the browser's to open. */
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const drawing = e.currentTarget.querySelector("svg[data-sound]");
    /* IconSounds handles a drawing. A card can be pressed before its drawing arrives. */
    if (!drawing) playIconSound(icons?.find((icon) => icon.name === name)?.sound ?? name);
    e.currentTarget.querySelector("svg")?.dispatchEvent(new Event("icon-play"));
    /* From the keyboard there is no pointer behind the press. Firefox still counts it as one click. */
    if (e.detail === 0 || (e.nativeEvent as PointerEvent).pointerType === "") {
      if (e.currentTarget.hasAttribute("aria-current")) dock.current?.focus({ preventScroll: true });
      else toDock.current = true;
    }
    setPicked(name);
    writeAddress(name, kind);
  }, [icons, kind]);

  function close() {
    const back = dock.current?.contains(document.activeElement);
    const name = picked;
    setPicked(undefined);
    writeAddress(undefined, kind);
    if (!back) return;
    const card = document.querySelector<HTMLElement>(`[data-item="${name}"] a`);
    /* An icon that is not on the wall has no card to go back to, so the search has the focus, and the page stays. */
    if (card) card.focus();
    else document.querySelector<HTMLElement>("[data-icons] input[type=search]")?.focus({ preventScroll: true });
  }

  const onEscape = useEffectEvent((e: KeyboardEvent) => {
    /* A menu or a window that is open takes its own Escape. */
    if (e.key !== "Escape" || e.defaultPrevented || !picked) return;
    if (e.target instanceof Element && e.target.closest("input, [role=menu], [role=dialog]")) return;
    close();
  });
  useEffect(() => {
    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, []);

  /* What the address says: a kind, an old link to an icon as a part of this page (/icons#lock), or the icon that was
     picked here before someone went away and came back. */
  const follow = useEffectEvent(() => {
    const { hash, pathname, search } = window.location;
    setQuery(new URLSearchParams(search).get("q") ?? "");
    const at = /^\/icons\/([a-z0-9-]+)$/.exec(pathname)?.[1];
    if (at && !picked) setPicked(at);
    const named = kindIn(hash);
    /* Without a kind in the address it is all of them, also after a press on "Icons" in the sidebar. */
    if (named || !hash) setKind(named ?? "all");
    /* "Icons" in the sidebar leaves nothing picked. */
    if (picked && pathname === "/icons" && !hash) setPicked(undefined);
    if (named || !hash) return;
    const old = icons?.find((icon) => icon.name === hash.slice(1));
    if (!old) return;
    setPicked(old.name);
    writeAddress(old.name, "all");
  });
  useEffect(() => {
    const frame = requestAnimationFrame(follow);
    window.addEventListener("hashchange", follow);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", follow);
    };
  }, []);

  /* Paper shows the whole list. */
  const [printing, setPrinting] = useState(false);
  useEffect(() => {
    const before = () => flushSync(() => setPrinting(true));
    const after = () => setPrinting(false);
    window.addEventListener("beforeprint", before);
    window.addEventListener("afterprint", after);
    return () => {
      window.removeEventListener("beforeprint", before);
      window.removeEventListener("afterprint", after);
    };
  }, []);

  const asked = query.trim();
  const found = useMemo(() => (asked && icons ? find(icons.map(entryOf), asked).hits.map(({ entry }) => entry.href) : undefined), [asked, icons]);
  const inKind = (icons ?? []).filter((icon) => isOf(icon, kind));
  const offered = found ? found.flatMap((name) => inKind.find((icon) => icon.name === name) ?? []) : inKind;
  /* The wall has what can be used here. What is left is Pro, and only counted and hinted at under it. */
  const usable = offered.filter((icon) => !icon.sheet);
  const locked = offered.filter((icon) => icon.sheet);
  /* A search has the best first, and without one they stand by kind. */
  const ordered = found ? usable : ICON_CATEGORIES.flatMap((c) => usable.filter((icon) => icon.category === c.id));
  const price = open ? "unlocked" : "free";
  const sections: Section[] = ordered.length ? [{ id: `${price}-${kind}${found ? `-${asked}` : ""}`, price, icons: ordered }] : [];
  /* The menu counts what can be used here, so without Pro only the free ones. Some kinds have none of those. */
  const count = (of: Kind) => icons?.filter((icon) => isOf(icon, of) && !icon.sheet).length;
  const listedIn = (of: Kind) => !icons || icons.some((icon) => isOf(icon, of));
  const kinds: { id: Kind; label: string; count?: number }[] = [
    { id: "all" as const, label: "All categories", count: count("all") ?? (open ? total : free) },
    ...ICON_CATEGORIES.map(({ id, label }) => ({ id, label, count: count(id) })).filter((one) => one.id === kind || listedIn(one.id)),
  ];
  const kindName = kind === "all" ? "all categories" : labelOf[kind];
  /* What shows of all there is, which is not the same as the number in the title. */
  const shows = `${usable.length.toLocaleString("en")} ${open ? "" : "free "}${usable.length === 1 ? "icon" : "icons"}${kind === "all" ? "" : ` in ${kindName}`}${asked ? ` for “${asked}”` : ""}`;

  /* The categories with an icon that has no drawing yet. Each comes as one of its places comes near. */
  const missing = [...new Set(offered.filter((icon) => !icon.sheet && !(icon.name in drawings)).map((icon) => icon.category))].join(" ");
  const wall = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (pickedIcon && !pickedIcon.sheet && !(pickedIcon.name in drawings)) need(pickedIcon.category);
  }, [pickedIcon, drawings, need]);
  useEffect(() => {
    if (!missing) return;
    if (printing) return missing.split(" ").forEach(need);
    /* A place can lose its name in the moment before this stops watching it, as another kind comes up. */
    const near = new IntersectionObserver((entries) => entries.forEach(({ isIntersecting, target }) => {
      const category = (target as HTMLElement).dataset.iconCategory;
      if (isIntersecting && category) need(category);
    }), { rootMargin: AHEAD });
    for (const category of missing.split(" ")) wall.current?.querySelectorAll(`[data-icon-category="${category}"]`).forEach((place) => near.observe(place));
    return () => near.disconnect();
    /* The places are others in another kind or search, or once every icon is unlocked. */
  }, [missing, printing, need, kind, asked, open]);

  return (
    <DrawingsContext value={drawings}>
      <IconStyleSync />
      <IconSounds on={!muted} sounds={previews} />
      <div data-icons className="flex flex-1 flex-col">
        <CollectionPage
          title={arrived && picked === arrived.name ? `${arrived.title} icon` : "Icons"}
          text={`${total.toLocaleString("en")} animated icons. ${free.toLocaleString("en")} are free, the rest come with Pro.`}
        >
          <CollectionBar
            category={{ label: "Category", picked: kind, choices: kinds, onPick: (id) => choose(id as Kind) }}
            search={{ value: query, label: "Search icons", onChange: search }}
            filters={[
              { label: "Style", picked: style, usual: ICON_STYLE, choices: ICON_STYLES, onPick: (id) => setStyle(id as typeof style) },
              { label: "Size", picked: size, usual: "24", choices: SIZES, onPick: setSize },
            ]}
            end={
              <button type="button" data-silent aria-label="Sound" aria-pressed={!muted} data-tip={muted ? "Turn the sound on" : "Turn the sound off"} onClick={() => setMuted(!muted)} className={cn(PILL, "w-9 justify-center px-0 text-ink hover:bg-fill aria-pressed:border-line aria-pressed:bg-transparent aria-pressed:text-ink aria-pressed:hover:bg-fill aria-pressed:hover:text-ink sm:px-0")}>
                <Sound play="none" className="size-4" />
              </button>
            }
          />
          {/* The long name of an icon at the edge, which shows only for the mouse and the keyboard, makes the page no wider. */}
          <div className={cn(GUTTER, "overflow-x-clip pt-4 pb-12")}>
            <div ref={wall} className="[overflow-anchor:none]">
              {!icons ? (
                <ListNote role="status">
                  {failed ? (
                    <>
                      The icons did not load.
                      <Button size="sm" variant="secondary" onClick={() => (setFailed(false), setTries(tries + 1))}>
                        Try again
                      </Button>
                    </>
                  ) : (
                    "Loading the icons"
                  )}
                </ListNote>
              ) : (
                <>
                  <p aria-live="polite" className="mb-3 text-[13px] text-ink-2 tabular-nums">
                    {shows}
                  </p>
                  {sections.length > 0 && <Wall sections={sections} style={style} size={Number(size)} picked={picked} printing={printing} onPick={pick} />}
                  {!offered.length && (
                    <ListNote>
                      No icon fits. Try another word, or all categories.
                      <Button size="sm" variant="secondary" onClick={() => (search(""), choose("all"))}>
                        Show all
                      </Button>
                    </ListNote>
                  )}
                  {!open && locked.length > 0 &&
                    (wait ? (
                      <ProWait count={locked.length} failed={wait === "failed"} onRetry={retry} />
                    ) : (
                      <FullSet icons={locked} title={fullSetTitle(locked.length, usable.length, asked ? undefined : kindName, asked ? "search" : kind === "all" ? "all" : "kind")} style={style} onKey={askKey} />
                    ))}
                </>
              )}
              {icons && !open && ICONS_BY_EMAIL && <SendIcons free={free} />}
            </div>
            {pro?.by === "key" && (
              <button type="button" onClick={forgetKey} className={cn(LINK, "mt-6 cursor-pointer text-[13px] text-ink-2")}>
                Remove license key
              </button>
            )}
          </div>
        </CollectionPage>
        {/* Inside, because it stands in the middle of the panel and reads where that starts. */}
        <Dock ref={dock} icon={pickedIcon} style={style} onClose={close} onKey={askKey} />
      </div>
      {/* Once it was asked for it stays, so it can close the way it opened. */}
      {keying !== undefined && <KeyWindow open={keying} onOpenChange={setKeying} />}
    </DrawingsContext>
  );
}
