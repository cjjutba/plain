"use client";

import { useSyncExternalStore } from "react";

import { newScript } from "@/lib/new";

/* Read once, because a page that stays open doesn't have to change under someone. */
let opened: number | undefined;
const never = () => () => {};

/** When this page was opened. It is 0 until the page runs, so it starts as the file it came as, with everything new. */
export const useOpenedAt = () => useSyncExternalStore(never, () => (opened ??= Date.now()), () => 0);

/** Marks a new product, beside its name or `onPicture`, in the corner of the picture on its card. It goes away by itself (lib/new.ts). Its looks are in app/site.css. */
export function NewBadge({ until, onPicture, className = "" }: { until?: number; onPicture?: boolean; className?: string }) {
  const now = useOpenedAt();
  if (!until || now >= until) return null;
  return (
    <span data-new={until} data-on-picture={onPicture || undefined} className={`new-badge ${className}`}>
      New
    </span>
  );
}

/** Goes before the first thing on a page that says "new", with the moments they stop being that. */
export function NewScript({ untils }: { untils: (number | undefined)[] }) {
  const some = untils.filter((until) => until !== undefined);
  /* It only has to run in the HTML. React says so about a script it makes itself, unless it is only text. */
  return some.length ? <script type={typeof window === "undefined" ? undefined : "text/plain"} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: newScript(some) }} /> : null;
}
