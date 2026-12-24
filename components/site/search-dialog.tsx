"use client";

import { useEffect } from "react";

import { AppWindowIcon } from "@/components/icons/app-window";
import { BlocksIcon } from "@/components/icons/blocks";
import { BookOpenIcon } from "@/components/icons/book-open";
import { BoxIcon } from "@/components/icons/box";
import { CornerDownLeftIcon } from "@/components/icons/corner-down-left";
import { ListChecksIcon } from "@/components/icons/list-checks";
import { MoonIcon } from "@/components/icons/moon";
import { ShapesIcon } from "@/components/icons/shapes";
import { SunIcon } from "@/components/icons/sun";
import { SwatchBookIcon } from "@/components/icons/swatch-book";
import { Button } from "@/components/ui/button";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from "@/components/ui/command";
import { Kbd } from "@/components/ui/kbd";
import type { NavIndex } from "@/lib/catalog";
import { CATEGORY_WORDS } from "@/lib/find-words";
import { matchScore } from "@/lib/find";
import type { Entry, Kind } from "@/lib/library";
import { useLibrary } from "@/lib/use-library";

import { useLook } from "./look";
import { ProBadge } from "./pro-badge";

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

const PRO_ICONS = { product: AppWindowIcon, set: AppWindowIcon, flow: ListChecksIcon, screen: AppWindowIcon, block: BlocksIcon, component: BoxIcon };

/** Things from Plain Pro, each with the badge and the product it belongs to. */
function ProItems({ entries, kinds, go }: { entries: Entry[]; kinds: Kind[]; go: (href: string) => void }) {
  return entries
    .filter((entry) => entry.pro && kinds.includes(entry.kind))
    .map((entry) => {
      const Icon = PRO_ICONS[entry.kind];
      return (
        <CommandItem key={entry.href} value={`${entry.title} · ${entry.href}`} keywords={entry.words.split(" ")} onSelect={() => go(entry.href)}>
          <Icon />
          <span className="truncate">{entry.title}</span>
          <ProBadge className="shrink-0" />
          {entry.from && <span className="ml-auto truncate pl-3 text-[12.5px] text-ink-2">{entry.from}</span>}
        </CommandItem>
      );
    });
}

/** What the site search opens. search.tsx loads it when it is needed. */
export function SearchDialog({ index, open, onOpenChange, query, onQueryChange, icons, go }: Props) {
  const { mode, setMode } = useLook();
  const { entries: loaded, failed, want } = useLibrary();
  const entries = loaded ?? [];
  useEffect(() => {
    if (open) want();
  }, [open, want]);
  /* The long lists wait for a word, so the menu opens on the products and the pages. */
  const typed = query.trim() !== "";
  return (
    <CommandDialog open={open} onOpenChange={onOpenChange} title="Search" filter={matchScore} description="Search the products, the screens, the blocks, the components, the icons and the docs.">
      {/* It takes the focus itself. The dialog would also select the letters that were typed before it came, and the next one would replace them. */}
      <CommandInput
        autoFocus
        onFocus={(e) => e.currentTarget.setSelectionRange(e.currentTarget.value.length, e.currentTarget.value.length)}
        value={query}
        onValueChange={onQueryChange}
        placeholder="Search products, screens, components and docs"
      />
      <CommandList>
        <CommandEmpty>
          {loaded ? (
            "Nothing found."
          ) : failed ? (
            <span className="inline-flex items-center gap-3">
              Part of the list did not load.
              <Button
                size="sm"
                variant="secondary"
                onClick={(e) => {
                  want();
                  /* The button goes away, so the keys go back to the field. */
                  e.currentTarget.closest("[role=dialog]")?.querySelector("input")?.focus();
                }}
              >
                Try again
              </Button>
            </span>
          ) : (
            "Searching"
          )}
        </CommandEmpty>
        <CommandGroup heading="Products">
          <CommandItem value="All products · whole app" onSelect={() => go("/products")}>
            <AppWindowIcon />
            All products
          </CommandItem>
          <ProItems entries={entries} kinds={["product"]} go={go} />
        </CommandGroup>
        {loaded && (
          <CommandGroup heading="Sets of screens">
            <ProItems entries={entries} kinds={["set"]} go={go} />
          </CommandGroup>
        )}
        {typed && (
          <CommandGroup heading="Flows">
            <ProItems entries={entries} kinds={["flow"]} go={go} />
          </CommandGroup>
        )}
        <CommandGroup heading="Docs">
          {index.docs.map((p) => (
            <CommandItem key={p.href} value={`${p.title} · docs`} onSelect={() => go(p.href)}>
              <BookOpenIcon />
              {p.title}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Design system">
          {index.design.map((p) => (
            <CommandItem key={p.href} value={`${p.title} · design system`} keywords={p.words?.split(" ")} onSelect={() => go(p.href)}>
              <SwatchBookIcon />
              {p.title}
            </CommandItem>
          ))}
        </CommandGroup>
        {index.groups.map((g) => (
          <CommandGroup key={g.id} heading={g.label}>
            {g.items.map((c) => (
              <CommandItem key={c.name} value={`${c.title} · ${c.name} ${g.label}`} onSelect={() => go(`/components/${c.name}`)}>
                <BoxIcon />
                {c.title}
              </CommandItem>
            ))}
          </CommandGroup>
        ))}
        {typed && (
          <CommandGroup heading="Pro components">
            <ProItems entries={entries} kinds={["component"]} go={go} />
          </CommandGroup>
        )}
        <CommandGroup heading="Blocks">
          {index.blocks.flatMap((g) =>
            g.items.map((b) => (
              <CommandItem key={b.name} value={`${b.title} · block ${b.name} ${g.label}`} onSelect={() => go(`/blocks/${b.name}`)}>
                <BlocksIcon />
                {b.title}
              </CommandItem>
            )),
          )}
          {typed && <ProItems entries={entries} kinds={["block"]} go={go} />}
        </CommandGroup>
        <CommandGroup heading="Screens">
          {index.screens.flatMap((g) =>
            g.items.map((s) => (
              <CommandItem key={s.name} value={`${s.title} · screen ${s.name} ${g.label}`} keywords={CATEGORY_WORDS[g.id]?.split(" ")} onSelect={() => go(`/screens/${s.name}`)}>
                <AppWindowIcon />
                {s.title}
              </CommandItem>
            )),
          )}
          {typed && <ProItems entries={entries} kinds={["screen"]} go={go} />}
        </CommandGroup>
        <CommandGroup heading="Icons">
          <CommandItem value="All icons · icon library animated svg" onSelect={() => go("/icons")}>
            <ShapesIcon />
            All icons
          </CommandItem>
          {query.trim() !== "" &&
            icons.map((i) => (
              <CommandItem key={i.name} value={`${i.title} · icon ${i.name}`} keywords={i.words.split(" ")} onSelect={() => go(`/icons/${i.name}`)}
              >
                <ShapesIcon />
                {i.title}
              </CommandItem>
            ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Look">
          <CommandItem
            value="Switch mode · light dark theme"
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
