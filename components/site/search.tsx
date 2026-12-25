"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { SearchIcon } from "@/components/icons/search";
import { Button } from "@/components/ui/button";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { readListQuery } from "@/lib/list-query";
import { cn } from "@/lib/utils";

import { BAR } from "./main-nav";
import { ModKey } from "./mod-key";
import { useCallOff, useOnDemand } from "./on-demand";

/** Opens the search from somewhere else, with the words already typed there. */
export const OPEN_SEARCH = "plain:open-search";

/* The dialog, and the list with it, come with the first search and not with every page. */
const loadDialog = () => import("./search-dialog").then((m) => m.SearchDialog);

/** The site search. ⌘K or Ctrl K opens it from any page. */
export function Search({ field = false }: { field?: boolean }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const buttons = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  const [Dialog, want] = useOnDemand(loadDialog, close);

  /* A list page that is filtered already opens it with its words. */
  const show = useCallback(
    (words?: string) => {
      want();
      setQuery(words ?? readListQuery());
      setOpen(true);
    },
    [want],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "k" || !(e.metaKey || e.ctrlKey)) return;
      e.preventDefault();
      if (open) setOpen(false);
      else show();
    };
    const onOpen = (e: Event) => show((e as CustomEvent<string>).detail);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_SEARCH, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_SEARCH, onOpen);
    };
  }, [open, show]);

  useCallOff(open && !Dialog, close);
  /* The dialog can come after the first letters, and its field gets the keys a moment after that. Until then they are kept here, not lost on the page. */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (document.activeElement?.closest("[data-search]")) return;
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

  /** Where the box grows from: the button that is there at this width. */
  const from = useCallback(() => [...(buttons.current?.children ?? [])].map((button) => button.getBoundingClientRect()).find((box) => box.width > 0), []);

  return (
    <>
      <div ref={buttons} className="contents">
        {field && (
          <button
            type="button"
            onPointerEnter={want}
            onFocus={want}
            onClick={() => show()}
            className={cn(BAR, "hidden h-(--control) w-60 min-w-36 shrink items-center gap-2 rounded-pill pr-2 pl-3.5 text-left text-ink-2 transition-colors hover:border-line-strong hover:text-ink focus-ring xl:flex")}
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
        <Button variant="ghost" size="icon" aria-label="Search" className={cn(BAR, field && "xl:hidden")} onPointerEnter={want} onFocus={want} onClick={() => show()}>
          <SearchIcon />
        </Button>
      </div>

      {Dialog && <Dialog open={open} onOpenChange={setOpen} query={query} onQueryChange={setQuery} from={from} />}
    </>
  );
}
