"use client";

import { useSyncExternalStore } from "react";

import { toast } from "@/components/ui/toast";

import { note } from "@/lib/note";

import { call } from "./api";
import { onWho, whoNow } from "./who";

/*
 * What someone saved or took away since the page loaded. It shows at once and the server hears
 * of it after, so this wins over what the account said when it was asked.
 */
let chosen: ReadonlyMap<string, boolean> = new Map();
const nothing = chosen;
const asking = new Map<string, Promise<void>>();
const listeners = new Set<() => void>();

function change(to: typeof chosen) {
  chosen = to;
  listeners.forEach((changed) => changed());
}
const choose = (name: string, on: boolean) => change(new Map(chosen).set(name, on));
/* Someone else can sign in after this one left, without a new page. */
if (typeof window !== "undefined") onWho(() => chosen.size && whoNow() === "visitor" && change(nothing));

function subscribe(changed: () => void) {
  listeners.add(changed);
  return () => void listeners.delete(changed);
}
/** What is saved, the newest first, from what the account said and what was pressed since. */
export const savedNow = (saved: string[], pressed: typeof chosen) => [...[...pressed.keys()].filter((name) => pressed.get(name) && !saved.includes(name)).reverse(), ...saved.filter((name) => pressed.get(name) !== false)];

export const chosenNow = () => chosen;
/** By the address of a page: true when it was saved here, false when it was taken away. */
export const useChosen = () => useSyncExternalStore(subscribe, () => chosen, () => nothing);

/** One question at a time, so the server ends with the last press and not with the slowest one. */
async function tell(name: string, title: string) {
  let there = !chosen.get(name);
  for (;;) {
    const on = !!chosen.get(name);
    const answer = await call(`account/saved/${name}`, on ? "PUT" : "DELETE");
    if (answer.ok) there = on;
    if (answer.ok && on) note("item saved", { item: name });
    /* Signed out since. */
    if (!chosen.has(name)) return;
    if (chosen.get(name) !== on) continue;
    /* A message from a try before this one is over. */
    if (on === there) return void toast.dismiss(`not-saved ${name}`);
    choose(name, there);
    /* On the account page the one with Undo is still there. */
    toast.dismiss(`removed ${name}`);
    toast.error(there ? `${title} is still saved` : `${title} wasn't saved`, { id: `not-saved ${name}`, description: answer.ok ? undefined : answer.error });
    return;
  }
}

/** Saves a page, or takes it away. It shows at once, and goes back with a message when the server says no. */
export function keep(name: string, title: string, on: boolean) {
  choose(name, on);
  if (!asking.has(name)) asking.set(name, tell(name, title).finally(() => asking.delete(name)));
}
