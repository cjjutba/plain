"use client";

import { useSyncExternalStore } from "react";

import { ACCOUNTS_ON, FACE_KEY } from "@/lib/accounts";

import { call, type Account, type Wish } from "./api";
import { keepFace } from "./face";
import { onWho, tellWho, whoNow, type Who } from "./member";

export { onWho, whoNow };

export const useWho = () => useSyncExternalStore(onWho, whoNow, () => "visitor" as Who);

let asked: Promise<Account | undefined> | undefined;
/** The account, asked for once for each page load. */
export const accountOnce = () =>
  (asked ??= call<Account>("account").then((answer) => {
    if (answer.ok) keepFace(answer.data);
    else asked = undefined;
    /* The cookie is new too, also when someone has Pro now, or not any more. */
    tellWho();
    return answer.ok ? answer.data : undefined;
  }));

/** After paying: the account says something else now. */
export const askAgain = () => ((asked = undefined), accountOnce());

/* Another person signed in, in another tab. */
if (typeof window !== "undefined") window.addEventListener("storage", (e) => e.key === FACE_KEY && (asked = undefined));

/** After signing out, or deleting the account. */
export function forgetWho() {
  asked = undefined;
  tellWho();
}

/** True when there is something to show about accounts: they are on, or someone is signed in. */
export const useAccounts = () => useWho() !== "visitor" || ACCOUNTS_ON;

/** Opens the window to join, from anywhere under the header. */
const JOIN = "plain:join";
export type Join = { title?: string; text?: string; wish?: Wish };
let waiting: Join | undefined;
export function join(what: Join = {}) {
  waiting = what;
  window.dispatchEvent(new Event(JOIN));
}
export function onJoin(open: (what: Join) => void) {
  const heard = () => {
    if (waiting) open(waiting);
    waiting = undefined;
  };
  window.addEventListener(JOIN, heard);
  /* A page can ask while it loads, before the header listens. */
  heard();
  return () => window.removeEventListener(JOIN, heard);
}

export async function signOut() {
  const answer = await call("auth/sign-out", "POST", {});
  if (answer.ok) {
    keepFace(null);
    forgetWho();
  }
  return answer.ok;
}
