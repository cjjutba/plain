"use client";

import { useState, useSyncExternalStore } from "react";

import { UserIcon } from "@/components/icons/user";
import { FACE_KEY } from "@/lib/accounts";
import { initials } from "@/lib/block-utils";
import { cn } from "@/lib/utils";

import type { Account } from "./api";
import type { Face } from "./member";

export const faceOf = ({ name, email, picture }: Pick<Account, "name" | "email" | "picture">): Face => ({ picture, letters: name ? initials(name) : email.slice(0, 1).toUpperCase() });

/*
 * Kept in the browser, so the header of the next page has it before the first paint and asks the
 * server nothing. It has no email and no name in it, and goes when someone signs out.
 */
const EVENT = "plain:face";
let shown: Face | null | undefined;

/** What the header knows of someone now. */
export function faceNow() {
  if (shown !== undefined) return shown;
  try {
    const kept = JSON.parse(localStorage.getItem(FACE_KEY) ?? "null");
    shown = typeof kept?.letters === "string" ? kept : null;
  } catch {
    shown = null;
  }
  return shown as Face | null;
}

function show(face: Face | null) {
  shown = face;
  try {
    if (face) localStorage.setItem(FACE_KEY, JSON.stringify(face));
    else localStorage.removeItem(FACE_KEY);
  } catch {
    /* Private windows can refuse. Then each page asks once. */
  }
  window.dispatchEvent(new Event(EVENT));
}

export function keepFace(account: Account | null) {
  const face = account && faceOf(account);
  const before = faceNow();
  show(face && before?.picture === face.picture ? { ...face, image: before?.image } : face);
}

/** A picture this small is what we ask Google for. A much larger one would slow every page down. */
const MOST = 60_000;
/** Addresses that gave no picture. The next page may try again. */
const refused = new Set<string>();

/** Keeps the picture itself beside its address. Without it the header loads the picture on each page. */
export async function keepImage() {
  const { picture, image } = faceNow() ?? {};
  if (!picture || image || refused.has(picture)) return;
  refused.add(picture);
  try {
    const response = await fetch(picture, { referrerPolicy: "no-referrer", credentials: "omit" });
    const blob = await response.blob();
    if (!response.ok || blob.size > MOST || !/^image\/(png|jpeg|webp|gif)$/.test(blob.type)) return;
    const text = await new Promise<string>((done, fail) => {
      const reader = new FileReader();
      reader.onload = () => done(reader.result as string);
      reader.onerror = fail;
      reader.readAsDataURL(blob);
    });
    const now = faceNow();
    if (now?.picture === picture) show({ ...now, image: text });
  } catch {
    /* No connection, or Google said no. The address still works for an <img>. */
  }
}

function subscribe(changed: () => void) {
  /* Someone can sign in with another account in another tab. */
  const elsewhere = (e: StorageEvent) => {
    if (e.key !== FACE_KEY && e.key !== null) return;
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
export const useFace = () => useSyncExternalStore(subscribe, faceNow, () => null);

/** It says nothing to a screen reader: the name or the button beside it does. */
export function FacePicture({ face, className }: { face: Face | null; className?: string }) {
  /* The address that didn't load. A new one gets its own try. */
  const [broken, setBroken] = useState<string>();
  const kept = useFace();
  const from = face?.picture && face.picture === kept?.picture ? (kept?.image ?? face.picture) : face?.picture;
  const picture = from !== broken ? from : undefined;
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

/**
 * The same for the header. What it shows is on <html> before the first paint, so it is a style
 * and is there before the code of the page. Only a picture that isn't kept yet needs an <img>.
 */
export function HeaderFace({ face }: { face: Face | null }) {
  const [broken, setBroken] = useState<string>();
  const picture = face?.image ? undefined : face?.picture;
  return (
    <span aria-hidden className="absolute -inset-px flex items-center justify-center overflow-hidden rounded-full bg-fill text-[12px] font-medium text-ink before:content-(--face-letters,'')">
      {/* An account that doesn't answer still has a button to see. */}
      <span className="flex animate-in delay-1000 fill-mode-backwards fade-in-0 faced:hidden">
        <UserIcon />
      </span>
      {picture && picture === broken && face?.letters}
      <span className="absolute inset-0 bg-(image:--face) bg-cover bg-center" />
      {picture && picture !== broken && (
        // eslint-disable-next-line @next/next/no-img-element -- it is on another server, small already
        <img src={picture} alt="" referrerPolicy="no-referrer" className="absolute inset-0 size-full bg-fill object-cover" onError={() => setBroken(picture)} />
      )}
    </span>
  );
}
