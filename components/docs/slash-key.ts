"use client";

import { useEffect, useEffectEvent } from "react";

/* Places where a slash is something you type. */
const TYPING = 'input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="textbox"]';

/** Calls back when "/" is pressed and nobody is typing. Answer false when it did nothing, and the page keeps the key. */
export function useSlashKey(onSlash: () => boolean) {
  const press = useEffectEvent(onSlash);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.defaultPrevented || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.target instanceof Element && e.target.closest(TYPING)) return;
      if (press()) e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
}

/** Goes to a search field, with what is in it selected. Hidden on a small screen, and behind a dialog, the key is not ours. */
export function goToField(field: HTMLInputElement | null) {
  if (!field?.checkVisibility() || field.closest("[aria-hidden=true], [inert]")) return false;
  field.focus();
  field.select();
  return true;
}
