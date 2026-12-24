"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import { AppWindowIcon } from "@/components/icons/app-window";
import { BlocksIcon } from "@/components/icons/blocks";
import { BookOpenIcon } from "@/components/icons/book-open";
import { BoxIcon } from "@/components/icons/box";
import { CornerDownLeftIcon } from "@/components/icons/corner-down-left";
import { MoonIcon } from "@/components/icons/moon";
import { SearchIcon } from "@/components/icons/search";
import { ShapesIcon } from "@/components/icons/shapes";
import { SunIcon } from "@/components/icons/sun";
import { SwatchBookIcon } from "@/components/icons/swatch-book";
import { Button } from "@/components/ui/button";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from "@/components/ui/command";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import type { NavIndex } from "@/lib/catalog";
import { cn } from "@/lib/utils";

import { useLook } from "./look";
import { ModKey } from "./mod-key";

/** Sent to the window with the name of an icon picked here. A page that is already open on /icons shows it. */
export const ICON_PICKED = "plain:icon-picked";

/** Opens the search from somewhere else, with the words already typed there. */
export const OPEN_SEARCH = "plain:open-search";

/** The site search. ⌘K or Ctrl K opens it from any page. */
export function Search({ index, field = false }: { index: NavIndex; field?: boolean }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { mode, setMode } = useLook();
  const [query, setQuery] = useState("");
  const [icons, setIcons] = useState<readonly { name: string; title: string; words: string }[]>([]);
  const asked = useRef(false);

  /* The icon names load with the first search, not with every page. */
  const load = (next: string) => {
    setQuery(next);
    if (!next.trim() || asked.current) return;
    asked.current = true;
    import("@/lib/icons").then(
      (m) => setIcons(m.ICONS),
      () => (asked.current = false),
    );
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    const onOpen = (e: Event) => {
      load((e as CustomEvent<string>).detail);
      setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_SEARCH, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_SEARCH, onOpen);
    };
  }, []);

  const go = (href: string) => {
    setOpen(false);
    setQuery("");
    router.push(href);
  };

  return (
    <>
      {field && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="hidden h-control w-60 min-w-36 shrink items-center gap-2 rounded-pill border border-line bg-field pr-1.5 pl-3 text-left text-ink-2 transition-colors hover:border-line-strong hover:text-ink-2 focus-ring xl:flex"
        >
          <SearchIcon className="size-4 shrink-0" />
          <span className="flex-1 truncate">Search</span>
          <KbdGroup>
            <Kbd>
              <ModKey />
            </Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
        </button>
      )}
      <Button variant="ghost" size="icon" aria-label="Search" className={cn(field && "xl:hidden")} onClick={() => setOpen(true)}>
        <SearchIcon />
      </Button>

      <CommandDialog open={open} onOpenChange={setOpen} title="Search" description="Search the docs, the design system, the components, the blocks, the screens and the icons.">
        <CommandInput value={query} onValueChange={load} placeholder="Search docs, components, blocks, screens and icons" />
        <CommandList>
          <CommandEmpty>Nothing found.</CommandEmpty>
          <CommandGroup heading="Docs">
            {index.docs.map((p) => (
              <CommandItem key={p.href} value={`Docs ${p.title}`} onSelect={() => go(p.href)}>
                <BookOpenIcon />
                {p.title}
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandGroup heading="Design system">
            {index.design.map((p) => (
              <CommandItem key={p.href} value={`Design system ${p.title}`} onSelect={() => go(p.href)}>
                <SwatchBookIcon />
                {p.title}
              </CommandItem>
            ))}
          </CommandGroup>
          {index.groups.map((g) => (
            <CommandGroup key={g.id} heading={g.label}>
              {g.items.map((c) => (
                <CommandItem key={c.name} value={`${c.title} ${c.name} ${g.label}`} onSelect={() => go(`/components/${c.name}`)}>
                  <BoxIcon />
                  {c.title}
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
          <CommandGroup heading="Blocks">
            {index.blocks.flatMap((g) =>
              g.items.map((b) => (
                <CommandItem key={b.name} value={`Block ${b.title} ${b.name} ${g.label}`} onSelect={() => go(`/blocks/${b.name}`)}>
                  <BlocksIcon />
                  {b.title}
                </CommandItem>
              )),
            )}
          </CommandGroup>
          <CommandGroup heading="Screens">
            {index.screens.flatMap((g) =>
              g.items.map((s) => (
                <CommandItem key={s.name} value={`Screen ${s.title} ${s.name} ${g.label}`} onSelect={() => go(`/screens/${s.name}`)}>
                  <AppWindowIcon />
                  {s.title}
                </CommandItem>
              )),
            )}
          </CommandGroup>
          <CommandGroup heading="Icons">
            <CommandItem value="Icons icon library animated svg" onSelect={() => go("/icons")}>
              <ShapesIcon />
              All icons
            </CommandItem>
            {query.trim() !== "" &&
              icons.map((i) => (
                <CommandItem key={i.name} value={`Icon ${i.title} ${i.name}`} keywords={i.words.split(" ")} onSelect={() => {
                    go(`/icons#${i.name}`);
                    window.dispatchEvent(new CustomEvent(ICON_PICKED, { detail: i.name }));
                  }}
                >
                  <ShapesIcon />
                  {i.title}
                </CommandItem>
              ))}
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Look">
            <CommandItem
              value="switch light dark mode theme"
              onSelect={() => {
                setMode(mode === "dark" ? "light" : "dark");
                setOpen(false);
              }}
            >
              {mode === "dark" ? <SunIcon /> : <MoonIcon />}
              Switch to {mode === "dark" ? "light" : "dark"} mode
            </CommandItem>
          </CommandGroup>
        </CommandList>
        <div className="flex h-10 items-center justify-end gap-2 border-t border-line px-4 text-[12.5px] text-ink-2">
          Open
          <Kbd>
            <CornerDownLeftIcon className="size-3" />
          </Kbd>
        </div>
      </CommandDialog>
    </>
  );
}
