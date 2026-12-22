"use client";

import { useSyncExternalStore } from "react";

const never = () => () => {};
const isApple = () => /Mac|iPhone|iPad/.test(navigator.platform);

/** ⌘ on a Mac, Ctrl everywhere else. The server draws ⌘. */
export function ModKey() {
  return useSyncExternalStore(never, isApple, () => true) ? "⌘" : "Ctrl";
}
