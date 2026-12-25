"use client";

import { useSyncExternalStore } from "react";

import { ACCOUNTS_ON } from "@/lib/accounts";

import { call, type Account, type Wish } from "./api";
import { keepFace } from "./face";

export type Who = "visitor" | "free" | "pro";

/*
 * The account server leaves a cookie that says only this, so the header needs no question
 * to be right. It opens nothing: what belongs to someone is asked for with another cookie.
 */
export const whoNow = (): Who => (/(?:^|; )plain_account=(free|pro)(?:;|$)/.exec(document.cookie)?.[1] as Who) ?? "visitor";

const EVENT = "plain:who";
export function onWho(changed: () => void) {
  window.addEventListener(EVENT, changed);
  /* Someone can sign in or out in another tab. */
  window.addEventListener("focus", changed);
  return () => {
    window.removeEventListener(EVENT, changed);
    window.removeEventListener("focus", changed);
  };
}
export const useWho = () => useSyncExternalStore(onWho, whoNow, () => "visitor" as Who);

let asked: Promise<Account | undefined> | undefined;
/** The account, asked for once for each page load. */
export const accountOnce = () => (asked ??= call<Account>("account").then((answer) => (answer.ok ? (keepFace(answer.data), answer.data) : ((asked = undefined), window.dispatchEvent(new Event(EVENT)), undefined))));

/** After signing out, or deleting the account. */
export function forgetWho() {
  asked = undefined;
  window.dispatchEvent(new Event(EVENT));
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
