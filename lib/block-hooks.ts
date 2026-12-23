"use client"

import * as React from "react"

import { attempt, type ActionError } from "@/lib/block-utils"

/*
 * What the forms and the lists of the blocks share: reading an answer, staying
 * locked after a send, following fresh data, and counting down.
 */

/** What the callback of a form may answer: nothing when it worked, the message to show, or `{ error }`. */
export type Answer = string | ActionError | void

/** The message in an answer, or "" when it worked. An `error` that is not a text gets a general one. */
export function problemIn(answer: unknown) {
  if (typeof answer === "string") return answer
  if (typeof answer !== "object" || answer === null || !("error" in answer) || !answer.error) return ""
  return typeof answer.error === "string" ? answer.error : "Something went wrong. Try again."
}

/** Runs the callback of a form and gives the message to show, or "" when it worked. A thrown error shows `fallback`. */
export async function ask(run: () => unknown, fallback: string) {
  const result = await attempt(run, fallback)
  return result.ok ? problemIn(result.value) : result.message
}

/** How long a form stays locked after it worked, for a next page that never comes. */
const LOCK = 10_000

/**
 * What a form is busy with. `start` says what, `fail` unlocks it and gives the
 * focus back, because a button that was disabled has lost it. After `finish`
 * it is "done": still locked, so a second press can't send again while the next
 * page loads. Calling `free` unlocks it, for when someone edits the form, and so
 * does coming back to the page.
 */
export function useBusy<T extends string = "send">() {
  const [busy, setBusy] = React.useState<T | "done" | null>(null)
  const from = React.useRef<Element | null>(null)

  React.useEffect(() => {
    if (busy === null) {
      if (document.activeElement === document.body && from.current instanceof HTMLElement) from.current.focus()
      from.current = null
    }
    if (busy !== "done") return
    const unlock = () => setBusy(null)
    const timer = setTimeout(unlock, LOCK)
    /* The browser froze the page when it went to a provider, and shows it again on Back. */
    const back = (event: PageTransitionEvent) => event.persisted && unlock()
    window.addEventListener("pageshow", back)
    return () => {
      clearTimeout(timer)
      window.removeEventListener("pageshow", back)
    }
  }, [busy])

  /* Next can keep a page you left and show it again. Its effects end when it hides. */
  React.useEffect(() => () => setBusy(null), [])

  return {
    busy,
    start(what: T) {
      from.current = document.activeElement
      setBusy(what)
    },
    finish() {
      from.current = null
      setBusy("done")
    },
    fail: () => setBusy(null),
    free: () => setBusy((now) => (now === "done" ? null : now)),
  }
}

/**
 * State that starts from a prop and follows it: when the data in the prop
 * changes, the state becomes the new data, as soon as nothing is being saved.
 * It compares the content, so a list written inline does not start it over.
 */
export function useFollowed<T>(value: T, saving = false) {
  const [state, setState] = React.useState(value)
  const [seen, setSeen] = React.useState(value)
  if (!saving && seen !== value && JSON.stringify(seen) !== JSON.stringify(value)) {
    setSeen(value)
    setState(value)
    return [value, setState] as const
  }
  return [state, setState] as const
}

/**
 * Seconds left, and a function that starts over. It counts to a time on the
 * clock, because a tab in the background runs its timers late or not at all.
 */
export function useCountdown(seconds: number) {
  const [left, setLeft] = React.useState(seconds)
  const [round, setRound] = React.useState(0)
  const end = React.useRef(0)

  React.useEffect(() => {
    if (!end.current) end.current = Date.now() + seconds * 1000
    const tick = () => {
      const next = Math.max(0, Math.round((end.current - Date.now()) / 1000))
      setLeft(next)
      if (next === 0) clearInterval(timer)
    }
    const timer = setInterval(tick, 1000)
    /* Right again the moment someone is back from their inbox. */
    document.addEventListener("visibilitychange", tick)
    return () => {
      clearInterval(timer)
      document.removeEventListener("visibilitychange", tick)
    }
  }, [seconds, round])

  function restart() {
    end.current = Date.now() + seconds * 1000
    setLeft(seconds)
    setRound(round + 1)
  }

  return [left, restart] as const
}
