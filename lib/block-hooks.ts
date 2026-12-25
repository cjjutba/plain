"use client"

import * as React from "react"
import { flushSync } from "react-dom"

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

/** Trims the email in place. Answers what is wrong with it. */
export function checkEmail(field: HTMLInputElement) {
  field.value = field.value.trim()
  if (!field.value) return "Enter your email address"
  if (!field.validity.valid) return "That email address is not complete"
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
      return
    }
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
 *
 * A form that stays on the page from step to step passes the `visit` of
 * `useFlow`. It then starts over with each step, and an answer to what was sent
 * on another one changes nothing.
 */
export function useCall(onPendingChange?: (pending: boolean) => void, visit = 0) {
  const { busy, start, finish, fail, free } = useBusy()
  const [error, setError] = React.useState("")
  const [seen, setSeen] = React.useState(visit)
  const latest = React.useRef(visit)
  if (seen !== visit) {
    setSeen(visit)
    setError("")
    fail()
  }
  React.useLayoutEffect(() => {
    latest.current = visit
  })
  const pending = busy !== null
  useTellPending(pending, onPendingChange)

  async function call(work: () => unknown) {
    if (pending) return
    start("send")
    setError("")
    const message = await ask(work, "Something went wrong. Try again.")
    if (latest.current !== visit) return message
    setError(message)
    if (message) fail()
    else finish()
    return message
  }

  return { pending, done: busy === "done", error, setError, call, free }
}

/** What `useFlow` can be told besides the first step. */
export type FlowOptions<Step extends string = string> = {
  /** Puts each step in the browser's history, so Back goes one step back. Turn it off for a flow in a dialog. */
  history?: boolean
  /** What the steps ahead were opened with, such as the email, or a list of all that was typed. When it is another one, Forward does not open them. */
  about?: unknown
  /** Where someone who comes back after the end starts, when the first step was finished. Such as "log-in". */
  start?: Step
  /** Tells the flows of one page apart in the history. Each needs its own. */
  name?: string
}

/* Where the steps are kept in an entry of the browser's history: `{ [name]: [load, place] }`. */
const STEPS = "blockFlow"

/** Whether two values are the same, item by item for a list. */
function same(a: unknown, b: unknown) {
  if (!Array.isArray(a) || !Array.isArray(b)) return Object.is(a, b)
  return a.length === b.length && a.every((item, n) => Object.is(item, b[n]))
}

/** The browser's own name for an entry. It outlives a router that writes over the state. An older browser has none. */
const entryKey = () => (window as { navigation?: { currentEntry?: { key: string } | null } }).navigation?.currentEntry?.key

/** How long to wait for the browser to go back before giving up on it. It always answers, but it does not have to. */
const TRAVEL = 1000

/**
 * The steps of a flow. `moved` is false on the first one, which leaves the
 * focus alone. A `go` counts only from the step it was made on: an answer that
 * comes after someone went elsewhere does not pull them away.
 *
 * The browser's Back and Forward go through the steps too, on the same address.
 * - `go(step)` to a step that is behind goes back to it. Any other is a new one.
 * - `go(step, "close")` is for when what is behind is finished, such as a code
 *   that was used. Back then leaves the flow. It counts even when they went
 *   back while the code was checked: the step is then not opened again.
 * - Call `end` just before the app takes over. Someone who comes back later
 *   starts on the first step, and not on the last one.
 * - `visit` is another number each time a step shows.
 *
 * It writes beside what a router keeps in the history, and never changes the
 * address. `onStepChange` is called once the entry of the step is there, so an
 * app that wants the step in the address can replace it then. It stays out of
 * the history inside a frame, where Back belongs to the page around it.
 */
export function useFlow<Step extends string>(first: Step, onStepChange?: (step: Step) => void, { history = true, about, start = first, name: id = "flow" }: FlowOptions<Step> = {}) {
  const [at, setAt] = React.useState({ step: first, moved: false, visit: 0, entry: 0 })
  const props = React.useRef({ first, onStepChange, history, about, start })
  const flow = React.useRef({
    at,
    /* The last one `onStepChange` was told. */
    told: at as typeof at | undefined,
    /* The steps Back and Forward can reach, and the one they are on. */
    trail: [{ step: first, about, id: 0 }],
    /* How many entries there have been, which gives each its `id`. */
    count: 0,
    index: 0,
    /* Where the browser is. It is behind `index` until the step is written, and ahead until it has gone back. */
    browser: 0,
    keys: [] as (string | undefined)[],
    travel: undefined as ReturnType<typeof setTimeout> | undefined,
    ended: false,
    /* The first step was finished. */
    closed: false,
    /* Tells the entries of this load from the ones a reload left. */
    load: "",
  })

  React.useLayoutEffect(() => {
    props.current = { first, onStepChange, history, about, start }
    /* The steps up to here follow what is typed. The ones ahead keep what they were opened for. */
    const now = flow.current
    now.trail = now.trail.map((entry, n) => (n <= now.index ? { ...entry, about } : entry))
  })

  /** Shows the step of the trail that `index` is on. */
  function show(moved = true) {
    const now = flow.current
    const { step, id: entry } = now.trail[now.index]
    now.at = { step, moved, visit: now.at.visit + 1, entry }
    setAt(now.at)
  }

  function write(how: "pushState" | "replaceState") {
    const now = flow.current
    now.load ||= Math.random().toString(36).slice(2)
    const state = window.history.state
    window.history[how]({ ...state, [STEPS]: { ...state?.[STEPS], [id]: [now.load, now.browser] } }, "")
    if (how === "pushState") now.keys.length = now.browser
    now.keys[now.browser] = entryKey()
  }

  /** The load and the place of the entry the browser is on, or nothing for an entry of someone else. */
  function read(state: unknown): [string, number] | undefined {
    const now = flow.current
    const entry = (state as { [STEPS]?: Record<string, [string, number]> } | null)?.[STEPS]?.[id]
    if (entry) return entry
    const key = entryKey()
    const place = key ? now.keys.indexOf(key) : -1
    return place < 0 ? undefined : [now.load, place]
  }

  /** Brings the browser's history to where the flow is, and then says which step that is. */
  function settle() {
    const now = flow.current
    if (now.travel) return
    const on = props.current.history && window.self === window.top
    if (on && now.browser > now.index) {
      now.travel = setTimeout(() => {
        now.travel = undefined
        now.browser = now.index
        settle()
      }, TRAVEL)
      window.history.go(now.index - now.browser)
      return
    }
    while (on && now.browser < now.index) {
      /* A router may have written over the entry since. */
      write("replaceState")
      now.browser++
      write("pushState")
    }
    if (now.told === now.at) return
    now.told = now.at
    props.current.onStepChange?.(now.at.step)
    /* It may have replaced the address, and the state with it. */
    if (on && now.load && !window.history.state?.[STEPS]?.[id]) write("replaceState")
  }

  /** Takes the steps up to this place away. */
  function close(place: number) {
    const now = flow.current
    now.closed ||= now.trail.slice(0, place + 1).some((entry) => entry.step === props.current.first)
    now.trail = now.trail.slice(place + 1)
    now.index -= place + 1
  }

  function go(step: Step, how?: "close") {
    const now = flow.current
    if (now.at !== at) {
      if (how !== "close") return
      /* They left while it was checked, and it worked, so it is finished all the same. */
      const place = now.trail.findIndex((entry) => entry.id === at.entry)
      if (place < 0) return
      if (place > now.index) {
        now.trail = now.trail.slice(0, place)
        return
      }
      if (place < now.index) {
        close(place)
        /* The browser goes to an older entry, so an address with the step in it has to be told again. */
        now.told = undefined
        return settle()
      }
      /* They went away and came back to it, so they go on. */
    }
    now.ended = false
    const behind = now.trail.slice(0, now.index + 1).findIndex((entry) => entry.step === step)
    if (how === "close") {
      close(now.index)
      now.trail = [{ step, about, id: ++now.count }]
      now.index = 0
    } else if (behind >= 0) now.index = behind
    else {
      now.trail = [...now.trail.slice(0, now.index + 1), { step, about, id: ++now.count }]
      now.index++
    }
    show()
    settle()
  }

  /** The flow is over, and the app opens its own page. */
  function end() {
    flow.current.ended = true
  }

  function arrive() {
    const now = flow.current
    if (now.ended) {
      const step = now.closed ? props.current.start : props.current.first
      now.ended = false
      now.trail = [{ step, about: props.current.about, id: ++now.count }]
      now.index = 0
      show(false)
    }
    const [load, place] = read(window.history.state) ?? ["", 0]
    now.browser = place
    if (load && load === now.load && place < now.trail.length) {
      if (place !== now.index) {
        now.index = place
        show()
      }
    } else {
      /* An entry from before a reload, or a new one. What was typed is gone, so the flow goes on from here and nothing is behind it. */
      now.trail = [now.trail[now.index]]
      now.index = 0
      /* The browser goes to another entry, so an address with the step in it has to be told again. */
      if (place) now.told = undefined
    }
    settle()
  }

  function travelled(event: PopStateEvent) {
    const now = flow.current
    const ours = now.travel !== undefined
    clearTimeout(now.travel)
    now.travel = undefined
    const entry = read(event.state)
    if (!entry) {
      /* Someone else's entry, such as a link to a part of the page. */
      if (ours) {
        now.browser = now.index
        settle()
      }
      return
    }
    const [load, place] = entry
    now.browser = place
    /* An entry from before a reload may have the address of another step. */
    if (load !== now.load) now.told = undefined
    if (!ours && load === now.load && place !== now.index) {
      /* A field saves what is in it when it is left, and Back does not leave it. */
      const field = document.activeElement
      if (field instanceof HTMLElement && field !== document.body) flushSync(() => field.blur())
      const next = now.trail[place]
      if (next && (place < now.index || same(next.about, props.current.about))) {
        now.index = place
        show()
        return settle()
      }
      if (field instanceof HTMLElement) field.focus()
    }
    /* Not a step to open again, so the browser goes back to the one that shows. */
    settle()
  }

  /* `useEffectEvent` would do this, but React has it only since 19.2. */
  const latest = React.useRef({ arrive, travelled })
  React.useLayoutEffect(() => {
    latest.current = { arrive, travelled }
  })

  React.useEffect(() => {
    /* After this turn, because in development an effect runs twice and it would go back twice. */
    const timer = setTimeout(() => latest.current.arrive())
    /* The browser kept the page as it was, and shows it again. */
    const back = (event: PageTransitionEvent) => event.persisted && latest.current.arrive()
    const pop = (event: PopStateEvent) => latest.current.travelled(event)
    const now = flow.current
    window.addEventListener("popstate", pop)
    window.addEventListener("pageshow", back)
    return () => {
      clearTimeout(timer)
      clearTimeout(now.travel)
      now.travel = undefined
      window.removeEventListener("popstate", pop)
      window.removeEventListener("pageshow", back)
    }
  }, [])

  return { step: at.step, moved: at.moved, visit: at.visit, go, end }
}

/**
 * For a flow whose old step moves out before the new one comes. Give it what
 * `useFlow` answers. It answers the same for the step to draw, with the step
 * that was drawn before it (`from`) and `leaving`, which is true while the old
 * one moves out. Key the step by this `visit`, and make it inert while it
 * leaves. `onShow` runs right before the next step is drawn.
 */
export function useDrawn<Step extends string>({ step, visit, moved }: { step: Step; visit: number; moved: boolean }, delay: number, onShow?: (from: Step) => void) {
  const [drawn, setDrawn] = React.useState({ step, visit, moved, from: undefined as Step | undefined })
  const leaving = drawn.visit !== visit
  const show = useLatest(() => {
    onShow?.(drawn.step)
    setDrawn({ step, visit, moved, from: drawn.step })
  })
  React.useEffect(() => {
    if (!leaving) return
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const timer = setTimeout(show, still ? 0 : delay)
    return () => clearTimeout(timer)
  }, [leaving, visit, delay, show])
  return { ...drawn, leaving }
}

/**
 * The step a flow was on before this one, for a flow whose steps change at once.
 * It is undefined on the first. `onStep` runs with each change, before the new
 * step is drawn. Put the state back there that belonged to the old one, and do
 * nothing else in it.
 */
export function useFrom<Step extends string>({ step, visit }: { step: Step; visit: number }, onStep?: (from: Step) => void) {
  const [now, setNow] = React.useState({ step, visit, from: undefined as Step | undefined })
  if (now.visit === visit) return now.from
  setNow({ step, visit, from: now.step })
  onStep?.(now.step)
  return now.step
}

/** Runs once for each step after the first, when it is on the page. Not again when Next shows the page once more. */
export function useStepShown(visit: number, onShown: () => void) {
  const last = React.useRef(visit)
  const shown = useLatest(onShown)
  React.useEffect(() => {
    if (last.current === visit) return
    last.current = visit
    shown()
  }, [visit, shown])
}

/**
 * For a call or a timer that can outlive the visit it began in. Take a check
 * before you wait, and ask it after: `const isHere = visit()`, then
 * `if (!isHere()) return`. It is false once the screen is gone, and also after
 * Next hid the page and showed it again. `onLeave` runs at that moment. Undo
 * there what was under way, or the page comes back stuck in it. In a flow, give
 * it the `visit` of `useFlow` too. Then going to another step ends it as well.
 */
export function useVisit(onLeave?: () => void, step = 0) {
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
    [step]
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
 * One that stays while the steps change needs the `visit` of `useFlow`.
 */
export function useStepCall(step = 0) {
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
  useVisit(free, step)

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
    if (last && same(last.what, what)) return last.answer as Promise<T>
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

const LESS_MOTION = "(prefers-reduced-motion: reduce)"
function watchMotion(changed: () => void) {
  const query = window.matchMedia(LESS_MOTION)
  query.addEventListener("change", changed)
  return () => query.removeEventListener("change", changed)
}
/** Whether they asked for less motion. It follows the setting, and is false on the server. */
export const useStill = () => React.useSyncExternalStore(watchMotion, () => window.matchMedia(LESS_MOTION).matches, () => false)

/** The clock of the browser, once a minute. The server has none, so nothing depends on it there. */
export function useClock(now?: string) {
  const [clock, setClock] = React.useState<number | null>(null)
  React.useEffect(() => {
    if (now) return
    const tick = () => setClock(Date.now())
    const first = setTimeout(tick)
    const each = setInterval(tick, 60000)
    return () => {
      clearTimeout(first)
      clearInterval(each)
    }
  }, [now])
  return now ? Date.parse(now) : clock
}
