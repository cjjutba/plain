"use client";

import { useState, useSyncExternalStore } from "react";

import { UserIcon } from "@/components/icons/user";
import { initials } from "@/lib/block-utils";
import { cn } from "@/lib/utils";

import type { Account } from "./api";

/** What the round button in the header shows: the picture from Google, or else the first letters. */
export type Face = { picture?: string; letters: string };

export const faceOf = ({ name, email, picture }: Pick<Account, "name" | "email" | "picture">): Face => ({ picture, letters: name ? initials(name) : email.slice(0, 1).toUpperCase() });

/*
 * Kept in the browser, so the header of the next page has it at once and asks the server
 * nothing. It has no email and no name in it, and goes when someone signs out.
 */
const KEY = "plain-face";
const EVENT = "plain:face";
let shown: Face | null | undefined;

function read() {
  if (shown !== undefined) return shown;
  try {
    const kept = JSON.parse(localStorage.getItem(KEY) ?? "null");
    shown = typeof kept?.letters === "string" ? kept : null;
  } catch {
    shown = null;
  }
  return shown as Face | null;
}

export function keepFace(account: Account | null) {
  shown = account && faceOf(account);
  try {
    if (shown) localStorage.setItem(KEY, JSON.stringify(shown));
    else localStorage.removeItem(KEY);
  } catch {
    /* Private windows can refuse. Then each page asks once. */
  }
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(changed: () => void) {
  /* Someone can sign in with another account in another tab. */
  const elsewhere = (e: StorageEvent) => {
    if (e.key !== KEY && e.key !== null) return;
    shown = undefined;
    changed();
  };
  window.addEventListener(EVENT, changed);
  window.addEventListener("storage", elsewhere);
  return () => {
    window.removeEventListener(EVENT, changed);
    window.removeEventListener("storage", elsewhere);
  };
}
export const useFace = () => useSyncExternalStore(subscribe, read, () => null);

/** It says nothing to a screen reader: the name or the button beside it does. */
export function FacePicture({ face, className }: { face: Face | null; className?: string }) {
  /* The address that didn't load. A new one gets its own try. */
  const [broken, setBroken] = useState<string>();
  const picture = face?.picture !== broken ? face?.picture : undefined;
  return (
    <span aria-hidden className={cn("relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-fill font-medium text-ink", className)}>
      {/* The letters wait under the picture, so there is never an empty circle. */}
      {face?.letters || <UserIcon />}
      {picture && (
        // eslint-disable-next-line @next/next/no-img-element -- it is on another server, small already
        <img src={picture} alt="" referrerPolicy="no-referrer" className="absolute inset-0 size-full bg-fill object-cover" onError={() => setBroken(picture)} />
      )}
    </span>
  );
}
