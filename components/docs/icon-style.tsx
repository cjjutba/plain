"use client";

import { Suspense, useEffect, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";

import type { IconVariant } from "@/components/icons/icon";
import { ICON_STYLE, isIconStyle } from "@/lib/icons";

const listeners = new Set<() => void>();
const changed = () => listeners.forEach((listener) => listener());
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};
const read = () => new URLSearchParams(window.location.search).get("style");

function setStyle(style: IconVariant) {
  const url = new URL(window.location.href);
  if (style === ICON_STYLE) url.searchParams.delete("style");
  else url.searchParams.set("style", style);
  window.history.replaceState(window.history.state, "", url);
  changed();
}

/**
 * The style someone looks at the icons in. The address holds it (?style=solid)
 * and nothing else does, so it goes along from the list to an icon and with a
 * link that is shared. The page itself is built in the default style. What uses
 * this also draws an <IconStyleSync>.
 */
export function useIconStyle() {
  const asked = useSyncExternalStore(subscribe, read, () => null);
  return [isIconStyle(asked) ? asked : ICON_STYLE, setStyle] as const;
}

/** Tells the style when a link or Back changes the address and the page stays. It suspends alone, so the page around it is still built ahead. */
export function IconStyleSync() {
  return (
    <Suspense>
      <Watch />
    </Suspense>
  );
}

function Watch() {
  const params = useSearchParams();
  useEffect(changed, [params]);
  return null;
}
