"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { SearchIcon } from "@/components/icons/search";
import { Button } from "@/components/ui/button";
import { readListQuery } from "@/lib/list-query";

import { BAR } from "./main-nav";
import { useCallOff, useOnDemand } from "./on-demand";

/** Opens the search from somewhere else, with the words already typed there. */
export const OPEN_SEARCH = "plain:open-search";

/* The dialog, and the list with it, come with the first search and not with every page. */
const loadDialog = () => import("./search-dialog").then((m) => m.SearchDialog);

/** The site search. ⌘K or Ctrl K opens it from any page. */
export function Search() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const button = useRef<HTMLButtonElement>(null);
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

  /** Where the window grows from. */
  const from = useCallback(() => button.current?.getBoundingClientRect(), []);

  return (
    <>
      <Button ref={button} variant="ghost" size="icon" aria-label="Search" className={BAR} onPointerEnter={want} onFocus={want} onClick={() => show()}>
        <SearchIcon />
      </Button>

      {Dialog && <Dialog open={open} onOpenChange={setOpen} query={query} onQueryChange={setQuery} from={from} />}
    </>
  );
}
