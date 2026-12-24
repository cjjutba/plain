"use client";

import { AppWindowIcon } from "@/components/icons/app-window";
import { BlocksIcon } from "@/components/icons/blocks";
import { BookOpenIcon } from "@/components/icons/book-open";
import { BoxIcon } from "@/components/icons/box";
import { CornerDownLeftIcon } from "@/components/icons/corner-down-left";
import { MoonIcon } from "@/components/icons/moon";
import { ShapesIcon } from "@/components/icons/shapes";
import { SunIcon } from "@/components/icons/sun";
import { SwatchBookIcon } from "@/components/icons/swatch-book";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from "@/components/ui/command";
import { Kbd } from "@/components/ui/kbd";
import type { NavIndex } from "@/lib/catalog";

import { useLook } from "./look";
import { ICON_PICKED } from "./search";

type Props = {
  index: NavIndex;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  query: string;
  onQueryChange: (query: string) => void;
  /** Empty until the first search has loaded them. */
  icons: readonly { name: string; title: string; words: string }[];
  go: (href: string) => void;
};

/** What the site search opens. search.tsx loads it when it is needed. */
export function SearchDialog({ index, open, onOpenChange, query, onQueryChange, icons, go }: Props) {
  const { mode, setMode } = useLook();
  return (
    <CommandDialog open={open} onOpenChange={onOpenChange} title="Search" description="Search the docs, the design system, the components, the blocks, the screens and the icons.">
      <CommandInput value={query} onValueChange={onQueryChange} placeholder="Search docs, components, blocks, screens and icons" />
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
              onOpenChange(false);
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
  );
}
