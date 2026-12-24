"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import { SearchIcon } from "@/components/icons/search";
import { Button } from "@/components/ui/button";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import type { NavIndex } from "@/lib/catalog";
import { cn } from "@/lib/utils";

import { ModKey } from "./mod-key";
import { useCallOff, useOnDemand } from "./on-demand";

/** Sent to the window with the name of an icon picked here. A page that is already open on /icons shows it. */
export const ICON_PICKED = "plain:icon-picked";

/** Opens the search from somewhere else, with the words already typed there. */
export const OPEN_SEARCH = "plain:open-search";

/* The dialog and the list come with the first search, not with every page. */
const loadDialog = () => import("./search-dialog").then((m) => m.SearchDialog);

/** The site search. ⌘K or Ctrl K opens it from any page. */
export function Search({ index, field = false }: { index: NavIndex; field?: boolean }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [icons, setIcons] = useState<readonly { name: string; title: string; words: string }[]>([]);
  const asked = useRef(false);
  const close = useCallback(() => setOpen(false), []);
  const [Dialog, want] = useOnDemand(loadDialog, close);

  /* The icon names load with the first search, not with every page. After a failure, the next letter tries again. */
  useEffect(() => {
    if (!query.trim() || asked.current) return;
    asked.current = true;
    import("@/lib/icons").then(
      (m) => setIcons(m.ICONS),
      () => (asked.current = false),
    );
  }, [query]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        want();
        setQuery("");
        setOpen((v) => !v);
      }
    };
    const onOpen = (e: Event) => {
      setQuery((e as CustomEvent<string>).detail);
      want();
      setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_SEARCH, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_SEARCH, onOpen);
    };
  }, [want]);

  useCallOff(open && !Dialog, close);
  /* The dialog can come after the first letters, and its field gets the keys a moment after that. Until then they are kept here, not lost on the page. */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (document.activeElement?.closest("[cmdk-root]")) return;
      if (e.metaKey || e.ctrlKey || e.altKey || e.isComposing) return;
      if (e.key === "Escape") setOpen(false);
      else if (e.key === "Backspace") setQuery((q) => q.slice(0, -1));
      else if (e.key.length === 1) setQuery((q) => q + e.key);
      else return;
      e.preventDefault();
      e.stopPropagation();
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [open]);

  const show = () => {
    want();
    setQuery("");
    setOpen(true);
  };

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
          onPointerEnter={want}
          onFocus={want}
          onClick={show}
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
      <Button variant="ghost" size="icon" aria-label="Search" className={cn(field && "xl:hidden")} onPointerEnter={want} onFocus={want} onClick={show}>
        <SearchIcon />
      </Button>

      {Dialog && <Dialog index={index} open={open} onOpenChange={setOpen} query={query} onQueryChange={setQuery} icons={icons} go={go} />}
    </>
  );
}
