"use client"

import * as React from "react"

import { attempt, type ActionError, type SaveAnswer } from "@/lib/block-utils"

/*
 * A list people change right away and the app saves behind it. A change is not
 * written into the list, it lies on top of it until its save is through. So a
 * save that fails takes back that one change and nothing else, and new data
 * from the server can come in at any time without wiping what is on its way.
 */

type Item = { id: string }

/** What a callback that saves may answer: `{ error }` when it could not. Anything else means it worked. */
export type Answer = SaveAnswer

/** What a callback that creates may answer too: the saved item, or the part of it your server decides, such as its id. */
export type Created<T extends Item> = Promise<Saved<T> | ActionError | void> | Saved<T> | ActionError | void
/** What a callback that brings back deleted items may answer: the saved items, if they got new ids. The ones that kept their id may come in any order. */
export type Restored<T extends Item> = Promise<T[] | ActionError | void> | T[] | ActionError | void
type Saved<T extends Item> = Partial<T> & Item

/** Turns the id an item was made with into the one the server gave it. Any other id stays as it is. */
type IdNow = (id: string) => string
/** `moved` has the ids of the items that newer changes with `moves` are about. */
type Apply<T> = (list: T[], idNow: IdNow, moved?: string[]) => T[]

type Change<T> = {
  /** The items it is about. Saves about the same item go out one after the other, in the order they were made. */
  ids: string[]
  /** Items it only needs the id of. It waits until these are saved too. */
  after?: string[]
  /** Gives the list with the change in it. It runs again on every new list, so doing it twice has to give the same. */
  apply: Apply<T>
  /** Sends it. Leave it out for a change that is already saved. */
  save?: (idNow: IdNow) => unknown
  /** What to say when `save` throws. */
  fallback?: string
  /** `ids` are new here. What `save` answers is the saved item, or a list of them. The ones with a new id come in the order of `ids`. */
  creates?: boolean
  /** It puts `ids` in a place among the others. The place has to hold on a list that already has the newer moves in it, so don't count from an item in `moved`. */
  moves?: boolean
}

/** Why a change was taken back. `replaced`: a newer change to the same item is on its way, so this one hardly matters. */
export type Failed = ActionError & { replaced?: boolean }

type Step<T> = { key: number; apply: Apply<T>; done: boolean; makes?: string[]; moves?: string[] }
type State<T> = { source: T[]; base: T[]; steps: Step<T>[]; renamed: Record<string, string> }

const NONE: never[] = []
/** Stops at the first item that differs, and only looks inside items that are not the same object. */
const sameContent = (a: unknown[], b: unknown[]) => a.length === b.length && a.every((item, n) => item === b[n] || JSON.stringify(item) === JSON.stringify(b[n]))
/** Every id leads straight to the newest one, so one step is enough. */
const idIn = (renamed: Record<string, string>) => (id: string) => (Object.hasOwn(renamed, id) ? renamed[id] : id)
/** The list with the changes in it, oldest first. With `count`, only that many of them. */
const play = <T,>(list: T[], steps: Step<T>[], now: IdNow, count = steps.length) =>
  steps.slice(0, count).reduce((all, step, n) => step.apply(all, now, steps.slice(n + 1).flatMap((newer) => (newer.moves ?? []).map(now))), list)

/** The state with the newest list in it. A list the app keeps takes the place of the old one, and so does one with other content. */
function follow<T>(state: State<T>, source: T[], controlled: boolean): State<T> {
  if (state.source === source) return state
  return { ...state, source, base: controlled || !sameContent(state.source, source) ? source : state.base }
}

/**
 * `items` is the list when the app keeps it. `defaultItems` is the list when
 * the block keeps it: a later one with other content in it replaces what shows.
 * `onChange` gets the whole list once a change is saved.
 */
export function useSavedList<T extends Item>({
  items: controlled,
  defaultItems = NONE,
  onChange,
}: {
  items?: T[]
  defaultItems?: T[]
  onChange?: (items: T[]) => void
}) {
  const source = controlled ?? defaultItems
  const [kept, setState] = React.useState<State<T>>({ source, base: source, steps: NONE, renamed: {} })
  const state = React.useMemo(() => follow(kept, source, !!controlled), [kept, source, controlled])
  /*
   * Only when the new list drops a saved change, so that change can't come
   * back with an older list. Doing it for every new array never ends when the
   * component that calls this writes its list inline.
   */
  if (kept.base !== kept.source && state.base === state.source) setState(state)

  const idNow = idIn(state.renamed)
  const items = play(state.base, state.steps, idNow)

  /*
   * The same state for code that runs later: after a save, or from an Undo in
   * a toast. It is ahead of what is on screen when two saves are through at
   * almost the same time, so a render only ever adds new data to it.
   */
  const live = React.useRef(state)
  const latest = React.useRef({ onChange, controlled })
  React.useLayoutEffect(() => {
    latest.current = { onChange, controlled }
    live.current = follow(live.current, source, !!controlled)
  })
  /* Kept under the first id an item had, so a change made under the server's id still finds an older one. */
  const waiting = React.useRef(new Map<string, Promise<unknown>>())
  const firstIds = React.useRef(new Map<string, string>())
  const firstId = (id: string) => firstIds.current.get(id) ?? id
  const lost = React.useRef(new Set<string>())
  /* Items the server had, so an Undo that failed can be tried again. One that was never made has nothing to bring back. */
  const known = React.useRef(new Set<string>())
  const count = React.useRef(0)
  const listNow = () => play(live.current.base, live.current.steps, idIn(live.current.renamed))

  function write(next: State<T>) {
    live.current = next
    setState(next)
  }

  function settle(key: number, ok: boolean, made: [from: string, item: Saved<T>][] = []) {
    const renamed = { ...live.current.renamed }
    for (const [from, item] of made) {
      const old = idIn(renamed)(from)
      if (old === item.id) continue
      for (const id of Object.keys(renamed)) if (renamed[id] === old) renamed[id] = item.id
      renamed[old] = item.id
      /* It can get back an id it had before. */
      delete renamed[item.id]
      firstIds.current.set(item.id, firstId(from))
    }
    const id = idIn(renamed)
    let steps = live.current.steps.flatMap((step) => {
      if (step.key !== key) return step
      if (!ok) return []
      const apply: Apply<T> = (list, now, moved) => step.apply(list, now, moved).map((i) => made.reduce((item, [, saved]) => (saved.id === item.id ? { ...item, ...saved } : item), i))
      return { ...step, apply, done: true, makes: undefined }
    })
    let base = live.current.base
    const saved = play(base, steps.filter((step) => step.done), id)
    /*
     * A finished change waits for the ones before it, or an older one would end
     * up on top. A finished move waits for the newer ones too: its place
     * depends on them, and they can still fail.
     */
    const through = steps.findIndex((step, n) => !step.done || (step.moves && steps.slice(n + 1).some((newer) => newer.moves && !newer.done)))
    const settled = through < 0 ? steps.length : through
    base = play(base, steps, id, settled)
    steps = steps.slice(settled)
    write({ ...live.current, base, steps, renamed })
    if (ok) latest.current.onChange?.(saved)
  }

  /** Shows the change, saves it, and takes it back if that fails. Answers why, for the message. */
  async function change({ ids, after = NONE, apply, save, fallback = "Try again.", creates = false, moves = false }: Change<T>): Promise<Failed | undefined> {
    const key = (count.current += 1)
    write({ ...live.current, steps: [...live.current.steps, { key, apply, done: false, makes: creates ? ids : undefined, moves: moves ? ids : undefined }] })
    const before = [...ids, ...after].flatMap((id) => waiting.current.get(firstId(id)) ?? [])
    if (!save && !before.length) {
      settle(key, true)
      return
    }

    const now: IdNow = (id) => idIn(live.current.renamed)(id)
    async function run(): Promise<Failed | undefined> {
      if (before.length) await Promise.all(before)
      /* It was never made, and whoever tried has said so. New data can still have brought it, so look at the list this change was made on. */
      const older = play(live.current.base, live.current.steps.filter((step) => step.key < key), now)
      const there = new Set(older.map((item) => item.id))
      if (ids.some((id) => lost.current.has(id) && !there.has(now(id)) && !(creates && known.current.has(firstId(id))))) {
        settle(key, false)
        return
      }
      const result = await attempt(() => save?.(now), fallback)
      if (!result.ok) {
        if (creates) ids.forEach((id) => lost.current.add(id))
        settle(key, false)
        return { error: result.message }
      }
      if (creates) ids.forEach((id) => lost.current.delete(id))
      ids.forEach((id) => known.current.add(firstId(id)))
      settle(key, true, creates ? pair(ids, [result.value].flat() as (Saved<T> | undefined)[], now) : [])
    }
    const running = run()
    const keys = ids.map(firstId)
    for (const id of keys) waiting.current.set(id, running)
    let failed = await running
    if (failed && keys.every((id) => waiting.current.get(id) !== running)) failed = { ...failed, replaced: true }
    for (const id of keys) if (waiting.current.get(id) === running) waiting.current.delete(id)
    return failed
  }

  return {
    items,
    change,
    /** The id an item has today, for an id you kept from before it was saved. */
    idNow,
    /** A React key that stays the same when the server gives the item its id. */
    keyOf: firstId,
    /** The same, for code that runs later: after a save, or at the end of a drag. */
    currentId: (id: string) => idIn(live.current.renamed)(id),
    /** The list as it is now, for code that runs later. */
    current: listNow,
    /** The same without the items that your server has not made yet, for when you need the id of a neighbour. */
    made: () => {
      const now = idIn(live.current.renamed)
      const waiting = live.current.steps.flatMap((step) => (step.done ? [] : (step.makes ?? []).map(now)))
      return listNow().filter((item) => !waiting.includes(item.id))
    },
  }
}

/** Which answer is about which id: the one that has that id. The rest got new ids, and come in the order they were sent. */
function pair<T extends Item>(ids: string[], answers: (Saved<T> | undefined)[], now: IdNow): [string, Saved<T>][] {
  const items = answers.filter((item) => !!item?.id) as Saved<T>[]
  const own = ids.map((id) => items.find((item) => item.id === id || item.id === now(id)))
  const news = items.filter((item) => !own.includes(item))
  /* With one missing, the order says nothing about the others. */
  const known = news.length === own.filter((item) => !item).length
  return ids.flatMap((id, n) => {
    const item = own[n] ?? (known ? news.shift() : undefined)
    return item ? [[id, item] as [string, Saved<T>]] : []
  })
}

/* Both ids are followed to the newest one: an Undo can give an item a new id while a change under an older one still waits. */
function isAbout(ids: string[], now: IdNow) {
  const about = new Set(ids.map(now))
  return (item: Item) => about.has(now(item.id))
}

/** Changes for `apply`: new values for some items. */
export function patchItems<T extends Item>(ids: string[], values: Partial<T>): Apply<T> {
  return (list, now) => {
    const about = isAbout(ids, now)
    return list.map((item) => (about(item) ? { ...item, ...values } : item))
  }
}

/** Takes items out. */
export function dropItems<T extends Item>(ids: string[]): Apply<T> {
  return (list, now) => {
    const about = isAbout(ids, now)
    return list.filter((item) => !about(item))
  }
}

/** Adds one, at the start or at the end. */
export function addItem<T extends Item>(item: T, end = false): Apply<T> {
  return (list, now) => {
    const id = now(item.id)
    if (list.some((other) => other.id === id)) return list
    return end ? [...list, { ...item, id }] : [{ ...item, id }, ...list]
  }
}

/** Puts deleted items back where they were in `before`, among what is there now. */
export function restoreItems<T extends Item>(ids: string[], before: T[]): Apply<T> {
  return (list, now) => {
    const next = [...list]
    before.forEach((item, n) => {
      const id = now(item.id)
      if (!ids.includes(item.id) || next.some((other) => other.id === id)) return
      let above = -1
      for (let up = n - 1; up >= 0 && above < 0; up -= 1) above = next.findIndex((other) => other.id === now(before[up].id))
      next.splice(above + 1, 0, { ...item, id })
    })
    return next
  }
}
