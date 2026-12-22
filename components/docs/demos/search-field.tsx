"use client";

import { useState } from "react";

import { FileTextIcon } from "@/components/icons/file-text";
import { SearchField } from "@/components/ui/search-field";

const ISSUES = ["Checkout fails on Safari", "Invoice PDF has no logo", "Slow search on mobile", "Wrong currency in export", "Dark mode flash on load"];

export default function SearchFieldDemo() {
  const [query, setQuery] = useState("");
  const found = ISSUES.filter((i) => i.toLowerCase().includes(query.toLowerCase()));
  return (
    <div className="w-full max-w-[300px]">
      <SearchField value={query} onValueChange={setQuery} placeholder="Search issues" shortcut="/" aria-label="Search issues" />
      <ul className="mt-2 grid text-[length:var(--fs-ui)]">
        {found.slice(0, 4).map((issue) => (
          <li key={issue} className="flex h-9 items-center gap-2 border-b border-line px-1 last:border-b-0">
            <FileTextIcon className="size-4 text-ink-3" />
            <span className="truncate">{issue}</span>
          </li>
        ))}
        {found.length === 0 && <li className="py-4 text-center text-ink-2">No issue matches.</li>}
      </ul>
    </div>
  );
}
