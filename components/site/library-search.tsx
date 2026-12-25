"use client";

import { SearchIcon } from "@/components/icons/search";

import { OPEN_SEARCH } from "./search";

/**
 * The search field of the library in its window on the landing page. It opens the search of
 * the site. Someone who is signed in has none here: the bar right above has the search.
 */
export function LibrarySearch() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent(OPEN_SEARCH, { detail: "" }))}
      className="flex h-10 w-full max-w-[360px] items-center gap-3 rounded-pill bg-fill pr-3 pl-4 text-left text-[14px] text-ink-2 transition-colors hover:bg-hover focus-ring"
    >
      <SearchIcon className="size-4 shrink-0" />
      <span className="flex-1 truncate">Search the library</span>
    </button>
  );
}
