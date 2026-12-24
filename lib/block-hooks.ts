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
 * For a call or a timer that can outlive the visit it began in. Take a check
 * before you wait, and ask it after: `const isHere = visit()`, then
 * `if (!isHere()) return`. It is false once the screen is gone, and also after
 * Next hid the page and showed it again. `onLeave` runs at that moment. Undo
 * there what was under way, or the page comes back stuck in it.
 */
export function useVisit(onLeave?: () => void) {
  const now = React.useRef(0)
  const leave = React.useRef(onLeave)
  React.useEffect(() => {
    leave.current = onLeave
  })
  React.useEffect(
    () => () => {
      now.current++
      leave.current?.()
    },
    []
  )

  return () => {
    const mine = now.current
    return () => mine === now.current
  }
}

/**
 * The save of one step in a flow: one at a time, and what went wrong with it.
 * `work` gives the message to show, or nothing when it worked. `call` answers
 * undefined when it worked, the message when it did not, and false when it did
 * not count: one was running already, or the step was left in the meantime.
 * Unlike `useCall` it is free again after it worked, because the flow goes on.
 */
export function useStepCall() {
  const [pending, setPending] = React.useState(false)
  const [error, setError] = React.useState("")
  const running = React.useRef(false)
  /* Goes up when a call no longer counts, so its answer can't unlock or finish the one after it. */
  const turn = React.useRef(0)
  const free = React.useCallback(() => {
    turn.current++
    running.current = false
    setPending(false)
  }, [])
  useVisit(free)

  /* A page the browser froze when it went to a provider, and shows again on Back. The answer may never come then. */
  React.useEffect(() => {
    if (!pending) return
    const back = (event: PageTransitionEvent) => {
      if (event.persisted) free()
    }
    window.addEventListener("pageshow", back)
    return () => window.removeEventListener("pageshow", back)
  }, [pending, free])

  async function call(work: () => unknown) {
    if (running.current) return false
    running.current = true
    const mine = turn.current
    setPending(true)
    setError("")
    const message = await work()
    if (mine !== turn.current) return false
    free()
    if (typeof message !== "string" || !message) return undefined
    setError(message)
    return message
  }

  return { pending, error, setError, call }
}

/** The same value, or a list of the same values. */
function isSame(a: unknown, b: unknown) {
  if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((one, n) => Object.is(one, b[n]))
  return Object.is(a, b)
}

/**
 * For a call that makes something, sends something or takes money. `once(name,
 * what, run)` runs it for this `what`, and gives the same answer when it is
 * asked again: somebody who left while it ran and comes back gets the workspace
 * that was made, and not a second one. A call that failed, or another `what`,
 * runs again, and so does one that was cut off when a page went to a provider.
 * Compare by content with a text, such as JSON.stringify(details). A file has no
 * text, so give it next to it in a list: `[JSON.stringify(details), details.logo]`.
 */
export function useOnce() {
  const calls = React.useRef(new Map<string, { what: unknown; answer: Promise<unknown>; isOver: boolean }>())
  React.useEffect(() => {
    const back = (event: PageTransitionEvent) => {
      if (event.persisted) calls.current.forEach((one, name) => !one.isOver && calls.current.delete(name))
    }
    window.addEventListener("pageshow", back)
    return () => window.removeEventListener("pageshow", back)
  }, [])
  return function once<T>(name: string, what: unknown, run: () => T | Promise<T>): Promise<T> {
    const last = calls.current.get(name)
    if (last && isSame(last.what, what)) return last.answer as Promise<T>
    const answer = (async () => run())()
    const mine = { what, answer, isOver: false }
    calls.current.set(name, mine)
    const forget = () => {
      if (calls.current.get(name) === mine) calls.current.delete(name)
    }
    answer.then((value) => {
      mine.isOver = true
      if (problemIn(value)) forget()
    }, forget)
    return answer
  }
}

/**
 * An address to show a file they chose, or "" without one. It is let go of when
 * the file changes or the page goes, and made again when Next shows the page again.
 */
export function useFileUrl(file: File | null | undefined) {
  const [url, setUrl] = React.useState("")
  React.useEffect(() => {
    if (!file) return
    const made = URL.createObjectURL(file)
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the address is made and let go of in one place
    setUrl(made)
    return () => {
      URL.revokeObjectURL(made)
      setUrl("")
    }
  }, [file])
  return url
}

/**
 * For the last button of a flow, which opens the app. It runs the first press
 * and leaves out the ones after it while the next page loads. It works again
 * after ten seconds, and when someone comes back to the page.
 */
export function useHandOver() {
  const { busy, finish } = useBusy()
  return (run?: () => void) => {
    if (busy) return
    finish()
    run?.()
  }
}

/**
 * The newest version of a function, for an effect that must not run again when
 * the function changes. It stays the same function from render to render. React
 * has `useEffectEvent` for this from 19.2 on, and the kit works from 19.0.
 */
export function useLatest<A extends unknown[], R>(run: (...args: A) => R) {
  const latest = React.useRef(run)
  React.useLayoutEffect(() => {
    latest.current = run
  })
  return React.useCallback((...args: A) => latest.current(...args), [])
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
