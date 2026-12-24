"use client";

import { useCallback, useEffect, useState } from "react";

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

/**
 * While something that was asked for is still on its way, a press or a Tab means
 * the person has moved on. Then it is called off, so it never opens over what
 * they are doing by the time it arrives.
 */
export function useCallOff(waiting: boolean, callOff: () => void) {
  useEffect(() => {
    if (!waiting) return;
    const onKey = (e: KeyboardEvent) => e.key === "Tab" && callOff();
    window.addEventListener("pointerdown", callOff, true);
    window.addEventListener("keydown", onKey, true);
    return () => {
      window.removeEventListener("pointerdown", callOff, true);
      window.removeEventListener("keydown", onKey, true);
    };
  }, [waiting, callOff]);
}
