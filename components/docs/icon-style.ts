"use client";

import { useCallback, useState, useSyncExternalStore } from "react";

import type { IconVariant } from "@/components/icons/icon";
import { ICON_STYLE, isIconStyle } from "@/lib/icons";

const subscribe = (listener: () => void) => {
  window.addEventListener("popstate", listener);
  return () => window.removeEventListener("popstate", listener);
};
const read = () => new URLSearchParams(window.location.search).get("style");

/**
 * The style someone looks at the icons in. It is in the address (?style=solid),
 * so it goes along from the list to an icon and with a link that is shared. The
 * page itself is built in the default style.
 */
export function useIconStyle() {
  const asked = useSyncExternalStore(subscribe, read, () => null);
  const [picked, setPicked] = useState<IconVariant | null>(null);
  const setStyle = useCallback((style: IconVariant) => {
    setPicked(style);
    const url = new URL(window.location.href);
    if (style === ICON_STYLE) url.searchParams.delete("style");
    else url.searchParams.set("style", style);
    window.history.replaceState(window.history.state, "", url);
  }, []);
  return [picked ?? (isIconStyle(asked) ? asked : ICON_STYLE), setStyle] as const;
}
