"use client"

import * as React from "react"

import { attempt, type ActionError } from "@/lib/block-utils"

/*
 * A list people change right away and the app saves behind it. A change is not
 * written into the list, it lies on top of it until its save is through. So a
 * save that fails takes back that one change and nothing else, and new data
 * from the server can come in at any time without wiping what is on its way.
 */

type Item = { id: string }

/** What a callback that saves may answer: nothing, or why it could not. */
export type Answer = Promise<ActionError | void> | ActionError | void

/** What a callback that creates may answer too: the saved item, or the part of it your server decides, such as its id. */
export type Created<T extends Item> = Promise<Saved<T> | ActionError | void> | Saved<T> | ActionError | void
/** What a callback that brings back deleted items may answer: the saved items, if they got new ids. */
export type Restored<T extends Item> = Promise<T[] | ActionError | void> | T[] | ActionError | void
type Saved<T extends Item> = Partial<T> & Item

/** Turns the id an item was made with into the one the server gave it. Any other id stays as it is. */
type IdNow = (id: string) => string
type Apply<T> = (list: T[], idNow: IdNow) => T[]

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
  /** `ids` are new here. What `save` answers is the saved item, or a list of them in the same order. */
  creates?: boolean
}

/** Why a change was taken back. `replaced`: a newer change to the same item is on its way, so this one hardly matters. */
export type Failed = ActionError & { replaced?: boolean }

type Step<T> = { key: number; apply: Apply<T>; done: boolean }
type State<T> = { source: T[]; base: T[]; steps: Step<T>[]; renamed: Record<string, string> }

const NONE: never[] = []
const sameContent = (a: unknown, b: unknown) => a === b || JSON.stringify(a) === JSON.stringify(b)
const idIn = (renamed: Record<string, string>) => (id: string) => (Object.hasOwn(renamed, id) ? renamed[id] : id)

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
  const [state, setState] = React.useState<State<T>>({ source, base: source, steps: NONE, renamed: {} })
  if (state.source !== source) setState({ ...state, source, base: controlled || !sameContent(state.source, source) ? source : state.base })

  const idNow = idIn(state.renamed)
  const items = state.steps.reduce((list, step) => step.apply(list, idNow), state.base)

  /* The same state for code that runs later: after a save, or from an Undo in a toast. */
  const live = React.useRef(state)
  const latest = React.useRef({ onChange, controlled })
  React.useEffect(() => {
    latest.current = { onChange, controlled }
    live.current = state
  })
  /* Kept under the first id an item had, so a change made under the server's id still finds an older one. */
  const waiting = React.useRef(new Map<string, Promise<unknown>>())
  const firstIds = React.useRef(new Map<string, string>())
  const firstId = (id: string) => firstIds.current.get(id) ?? id
  const lost = React.useRef(new Set<string>())
  const count = React.useRef(0)

  function write(next: State<T>) {
    live.current = next
    setState(next)
  }

  function settle(key: number, ok: boolean, made: [from: string, item: Saved<T>][] = []) {
    const renamed = { ...live.current.renamed }
    for (const [from, item] of made) {
      if (from === item.id) continue
      renamed[from] = item.id
      firstIds.current.set(item.id, firstId(from))
    }
    const id = idIn(renamed)
    let steps = live.current.steps.flatMap((step) => {
      if (step.key !== key) return step
      if (!ok) return []
      const apply: Apply<T> = (list, now) => step.apply(list, now).map((i) => made.reduce((item, [, saved]) => (saved.id === item.id ? { ...item, ...saved } : item), i))
      return { key, apply, done: true }
    })
    let base = live.current.base
    const saved = steps.filter((step) => step.done).reduce((list, step) => step.apply(list, id), base)
    /* A finished change waits for the ones before it, or an older one would end up on top. */
    while (steps[0]?.done) {
      base = steps[0].apply(base, id)
      steps = steps.slice(1)
    }
    write({ ...live.current, base, steps, renamed })
    if (ok) latest.current.onChange?.(saved)
  }

  /** Shows the change, saves it, and takes it back if that fails. Answers why, for the message. */
  async function change({ ids, after = NONE, apply, save, fallback = "Try again.", creates = false }: Change<T>): Promise<Failed | undefined> {
    const key = (count.current += 1)
    write({ ...live.current, steps: [...live.current.steps, { key, apply, done: false }] })
    const before = [...ids, ...after].flatMap((id) => waiting.current.get(firstId(id)) ?? [])
    if (!save && !before.length) {
      settle(key, true)
      return
    }

    const now: IdNow = (id) => idIn(live.current.renamed)(id)
    async function run(): Promise<Failed | undefined> {
      if (before.length) await Promise.all(before)
      /* It was never made, and whoever tried has said so. */
      if (ids.some((id) => lost.current.has(id))) {
        settle(key, false)
        return
      }
      const result = await attempt(() => save?.(now), fallback)
      if (!result.ok) {
        if (creates) ids.forEach((id) => lost.current.add(id))
        settle(key, false)
        return { error: result.message }
      }
      const answers = creates ? [result.value].flat() : []
      settle(
        key,
        true,
        ids.flatMap((id, n) => {
          const item = answers[n] as Saved<T> | undefined
          return item?.id ? [[id, item] as [string, Saved<T>]] : []
        })
      )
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
    keyOf: (id: string) => Object.keys(state.renamed).find((from) => state.renamed[from] === id) ?? id,
    /** The same, for code that runs later: after a save, or at the end of a drag. */
    currentId: (id: string) => idIn(live.current.renamed)(id),
    /** The list as it is now, for code that runs later. */
    current: () => live.current.steps.reduce((list, step) => step.apply(list, idIn(live.current.renamed)), live.current.base),
  }
}

/** Changes for `apply`: new values for some items. */
export function patchItems<T extends Item>(ids: string[], values: Partial<T>): Apply<T> {
  return (list, now) => {
    const about = new Set(ids.map(now))
    return list.map((item) => (about.has(item.id) ? { ...item, ...values } : item))
  }
}

/** Takes items out. */
export function dropItems<T extends Item>(ids: string[]): Apply<T> {
  return (list, now) => {
    const about = new Set(ids.map(now))
    return list.filter((item) => !about.has(item.id))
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
