"use client";

import { SearchIcon } from "@/components/icons/search";
import { Kbd, KbdGroup } from "@/components/ui/kbd";

import { ModKey } from "./mod-key";
import { OPEN_SEARCH } from "./search";

/** The search field of the library. It opens the search of the site, which has the list. */
export function LibrarySearch() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent(OPEN_SEARCH, { detail: "" }))}
      className="flex h-12 w-full max-w-[560px] items-center gap-3 rounded-pill bg-fill pr-3 pl-5 text-left text-[15px] text-ink-2 transition-colors hover:bg-hover focus-ring visitor:h-10 visitor:max-w-[360px] visitor:pl-4 visitor:text-[14px]"
    >
      <SearchIcon className="size-4 shrink-0" />
      <span className="flex-1 truncate">Search the library</span>
      <KbdGroup className="max-sm:hidden visitor:hidden">
        <Kbd>
          <ModKey />
        </Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
    </button>
  );
}
