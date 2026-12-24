"use client";

import { useCallback, useState } from "react";

/**
 * A part of the page that is downloaded when someone reaches for it, not with
 * the page. Call `want` on hover and focus, so it is usually there by the
 * click, and again on the click. The part is null until it has arrived. If the
 * download fails, `failed` runs, and the next `want` tries again.
 */
export function useOnDemand<T>(load: () => Promise<T>, failed?: () => void) {
  const [part, setPart] = useState<T | null>(null);
  const want = useCallback(() => {
    load().then(
      (loaded) => setPart(() => loaded),
      () => failed?.(),
    );
  }, [load, failed]);
  return [part, want] as const;
}
