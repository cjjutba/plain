"use client"

import * as React from "react"

import { attempt, type ActionError } from "@/lib/block-utils"

/*
 * What the forms and the lists of the blocks share: reading an answer, staying
 * locked after a send, following fresh data, counting down, and going from
 * step to step.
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
    if (busy === null) return
    const unlock = () => setBusy(null)
    const timer = busy === "done" ? setTimeout(unlock, LOCK) : undefined
    /* The browser froze the page when it went to a provider, and shows it again on Back. The callback may never answer then. */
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
 * Tells what is beside a form whether it is locked: true when a call starts, and
 * false when it can be used again or has left the page with its step.
 */
export function useTellPending(locked: boolean, onPendingChange?: (pending: boolean) => void) {
  const told = React.useRef(false)
  const tell = React.useRef(onPendingChange)
  React.useEffect(() => {
    tell.current = onPendingChange
  })
  React.useEffect(() => {
    if (told.current === locked) return
    told.current = locked
    tell.current?.(locked)
  }, [locked])
  /* A step that leaves takes the form with it, and what is beside it must not wait for ever. */
  React.useEffect(
    () => () => {
      if (told.current) tell.current?.(false)
      told.current = false
    },
    []
  )
}

/**
 * The one call of a form, and what it answered. `call` gives the message to
 * show, "" when it worked, or undefined when a call was running already. After
 * it worked the form stays `pending`, so nobody can send twice while the next
 * page loads. Call `free` when the same form goes on to something else.
 */
export function useCall(onPendingChange?: (pending: boolean) => void) {
  const { busy, start, finish, fail, free } = useBusy()
  const [error, setError] = React.useState("")
  const pending = busy !== null
  useTellPending(pending, onPendingChange)

  async function call(work: () => unknown) {
    if (pending) return
    start("send")
    setError("")
    const message = await ask(work, "Something went wrong. Try again.")
    setError(message)
    if (message) fail()
    else finish()
    return message
  }

  return { pending, done: busy === "done", error, setError, call, free }
}

/**
 * The steps of a flow. `moved` is false on the first one, which leaves the
 * focus alone. A `go` counts only from the step it was made on: an answer that
 * comes after someone went elsewhere does not pull them away.
 */
export function useFlow<Step extends string>(first: Step, onStepChange?: (step: Step) => void) {
  const [at, setAt] = React.useState({ step: first, moved: false })
  const now = React.useRef(at)

  function go(step: Step) {
    if (now.current !== at) return
    now.current = { step, moved: true }
    setAt(now.current)
    onStepChange?.(step)
  }

  return { ...at, go }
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
 * With `started` false it waits at 0 for the first start.
 */
export function useCountdown(seconds: number, started = true) {
  const [left, setLeft] = React.useState(started ? seconds : 0)
  const [round, setRound] = React.useState(0)
  const end = React.useRef(0)

  React.useEffect(() => {
    if (!started && !round) return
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
  }, [seconds, started, round])

  function restart() {
    end.current = Date.now() + seconds * 1000
    setLeft(seconds)
    setRound(round + 1)
  }

  return [left, restart] as const
}

/**
 * A button that sends an email or a code again and then waits. With `justSent`
 * the wait runs from the start, for a step that opens because one was sent.
 * Mark the button aria-disabled and not disabled, or it loses the focus.
 */
export function useResend(onSend: () => unknown, seconds: number, justSent = false) {
  const [left, restart] = useCountdown(seconds, justSent)
  const [pending, setPending] = React.useState(false)
  const [error, setError] = React.useState("")
  const [again, setAgain] = React.useState(false)

  /** Answers whether it was sent. */
  async function send() {
    if (left > 0 || pending) return false
    setPending(true)
    setError("")
    const message = await ask(onSend, "Something went wrong. Try again.")
    setPending(false)
    setError(message)
    if (message) return false
    setAgain(true)
    restart()
    return true
  }

  /* `sent` is for a screen reader: it is true while the wait after a press runs. */
  return { left, pending, off: left > 0 || pending, sent: again && left > 0, error, send }
}
