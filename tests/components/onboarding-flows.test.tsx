import { readdirSync, readFileSync } from "node:fs"
import { act, fireEvent, render, renderHook, screen } from "@testing-library/react"
import { Activity, type ComponentType } from "react"
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest"

import { useFileUrl, useHandOver, useLatest, useOnce, useStepCall, useVisit } from "@/lib/block-hooks"
import { ChunkyOnboardingScreen } from "@/components/screens/chunky-onboarding-screen"
import { CoralOnboardingScreen } from "@/components/screens/coral-onboarding-screen"
import { DeckOnboardingScreen } from "@/components/screens/deck-onboarding-screen"
import { FocusOnboardingScreen } from "@/components/screens/focus-onboarding-screen"
import { LimeOnboardingScreen } from "@/components/screens/lime-onboarding-screen"
import { MidnightOnboardingScreen } from "@/components/screens/midnight-onboarding-screen"
import { MosaicOnboardingScreen } from "@/components/screens/mosaic-onboarding-screen"
import { NeonOnboardingScreen } from "@/components/screens/neon-onboarding-screen"
import { OnboardingScreen } from "@/components/screens/onboarding-screen"
import { PaperOnboardingScreen } from "@/components/screens/paper-onboarding-screen"
import { PeachOnboardingScreen } from "@/components/screens/peach-onboarding-screen"
import { PlumOnboardingScreen } from "@/components/screens/plum-onboarding-screen"
import { PreviewOnboardingScreen } from "@/components/screens/preview-onboarding-screen"
import { RailOnboardingScreen } from "@/components/screens/rail-onboarding-screen"
import { SlidesOnboardingScreen } from "@/components/screens/slides-onboarding-screen"
import { TilesOnboardingScreen } from "@/components/screens/tiles-onboarding-screen"

/* What every onboarding flow has to do the same way, run on all of them. */
type Flow = {
  name: string
  Screen: unknown
  /** Props every test of this flow needs. */
  props?: Record<string, unknown>
  /** A step that saves: what it calls, the button that sends it, and where it goes. */
  step: string
  call: string
  send: RegExp
  next: string
  answers?: object
  /** It makes something, so somebody who comes back waits for the call that runs. */
  makes?: boolean
  /** The control that leaves the step while it saves. Left out when the flow waits. */
  back?: RegExp
  /** The step that works by itself, what it calls, and where it goes. */
  setup?: { step: string; call: string; next: string; ready?: RegExp }
  /** The last button. */
  last?: { step: string; button: RegExp; answers?: object }
}

const nothing = () => {}

const FLOWS: Flow[] = [
  {
    name: "chunky",
    Screen: ChunkyOnboardingScreen,
    step: "level",
    call: "onAnswer",
    send: /^(continue|saving)$/i,
    next: "promise",
    answers: { subject: "es", source: "friends", reason: "travel", level: "new" },
    setup: { step: "saving", call: "onFinish", next: "done" },
    last: { step: "done", button: /start my first lesson/i },
  },
  {
    name: "coral",
    Screen: CoralOnboardingScreen,
    props: { onConnect: () => [] },
    step: "hello",
    call: "onSave",
    send: /get started/i,
    next: "priorities",
    back: /^back$/i,
    setup: { step: "building", call: "onBuild", next: "done" },
    last: { step: "done", button: /go to plain/i },
  },
  {
    name: "deck",
    Screen: DeckOnboardingScreen,
    step: "start",
    call: "onAnswers",
    send: /set it up myself/i,
    next: "guide",
    last: { step: "done", button: /./ },
  },
  {
    name: "focus",
    Screen: FocusOnboardingScreen,
    props: { onWorkspace: nothing },
    step: "workspace",
    makes: true,
    call: "onWorkspace",
    send: /create workspace|making/i,
    next: "welcome",
    answers: { workspace: { name: "Acme", url: "acme", region: "us" } },
    setup: { step: "setting-up", call: "onSetUp", next: "welcome" },
    last: { step: "ready", button: /open/i },
  },
  {
    name: "lime",
    Screen: LimeOnboardingScreen,
    props: { onSendCode: nothing, onCheckCode: nothing },
    step: "occupation",
    call: "onSave",
    send: /open my account|saving/i,
    next: "done",
    answers: { occupation: "Student" },
    back: /back/i,
    setup: { step: "opening", call: "onOpen", next: "done" },
    last: { step: "done", button: /^done$/i },
  },
  {
    name: "midnight",
    Screen: MidnightOnboardingScreen,
    step: "activity",
    call: "onSave",
    send: /continue|next|saving/i,
    next: "industry",
    answers: { country: "DE", activity: "We make and sell wooden toys to shops and to families in Europe." },
    last: { step: "submitted", button: /done|go|open/i },
  },
  {
    name: "mosaic",
    Screen: MosaicOnboardingScreen,
    step: "name",
    call: "onAnswer",
    send: /continue|saving/i,
    next: "identify",
    answers: { name: "Ada" },
    setup: { step: "tuning", call: "onFinish", next: "ready" },
    last: { step: "ready", button: /./ },
  },
  {
    name: "neon",
    Screen: NeonOnboardingScreen,
    step: "invite",
    call: "onSave",
    send: /continue|finish|done|skip/i,
    next: "ready",
    answers: { username: "ada", fullName: "Ada Lovelace" },
    back: /back/i,
    setup: { step: "setup", call: "onSetup", next: "ready" },
    last: { step: "ready", button: /open plain/i },
  },
  {
    name: "paper",
    Screen: PaperOnboardingScreen,
    step: "profile",
    call: "onProfile",
    send: /continue|saving/i,
    next: "use",
    answers: { name: "Ada" },
  },
  {
    name: "peach",
    Screen: PeachOnboardingScreen,
    step: "name",
    call: "onName",
    send: /next/i,
    next: "company",
    answers: { firstName: "Ada", lastName: "Lovelace", company: "Acme" },
    back: /back/i,
    setup: { step: "ready", call: "onSetup", next: "", ready: /open|go|start/i },
  },
  {
    name: "plum",
    Screen: PlumOnboardingScreen,
    step: "workspace",
    makes: true,
    call: "onWorkspace",
    send: /next|saving/i,
    next: "name",
    answers: { workspace: "Acme" },
    back: /back/i,
  },
  {
    name: "preview",
    Screen: PreviewOnboardingScreen,
    step: "profile",
    call: "onProfile",
    send: /continue/i,
    next: "workspace",
    answers: { firstName: "Ada", lastName: "Lovelace" },
    setup: { step: "setup", call: "onSetup", next: "trial" },
    last: { step: "done", button: /open/i },
  },
  {
    name: "rail",
    Screen: RailOnboardingScreen,
    step: "title",
    call: "onSave",
    send: /next|saving/i,
    next: "expertise",
    answers: { service: "photo", title: "Portraits" },
    last: { step: "submitted", button: /^done$/i },
  },
  {
    name: "slides",
    Screen: SlidesOnboardingScreen,
    step: "workspace",
    makes: true,
    call: "onWorkspace",
    send: /next|saving/i,
    next: "team",
    answers: { workspace: "Acme" },
    setup: { step: "setup", call: "onSetup", next: "ready" },
    last: { step: "ready", button: /open the deck/i },
  },
  {
    name: "tiles",
    Screen: TilesOnboardingScreen,
    step: "platform",
    call: "onSave",
    send: /continue/i,
    next: "about",
    setup: { step: "setup", call: "onSetup", next: "tour" },
    last: { step: "done", button: /open plain/i },
  },
]

/** A callback whose answer comes when the test says so. */
function held() {
  const answers: ((value?: unknown) => void)[] = []
  const call = vi.fn(() => new Promise<unknown>((resolve) => answers.push(resolve)))
  return { call, answer: (n: number, value?: unknown) => act(async () => answers[n](value)) }
}

function show(flow: Flow, props: Record<string, unknown>) {
  const Any = flow.Screen as ComponentType<Record<string, unknown>>
  const page = (mode: "visible" | "hidden") => (
    <Activity mode={mode}>
      <Any defaultAnswers={flow.answers} {...(flow.name === "midnight" && { defaultApplication: flow.answers })} {...flow.props} {...props} />
    </Activity>
  )
  const { rerender } = render(page("visible"))
  return {
    /** Next keeps the page and hides it, and shows it again as it was. */
    async leaveAndReturn() {
      await act(async () => rerender(page("hidden")))
      await act(async () => rerender(page("visible")))
    },
  }
}

const later = globalThis.setTimeout
/** Long enough for the browser to go back or forward, which it does on a clock of its own. */
const settled = () => act(() => new Promise<void>((done) => void later(done, 20)))
async function pass(ms = 6000) {
  await act(() => vi.advanceTimersByTimeAsync(ms))
  await settled()
}
async function travel(way: "back" | "forward") {
  await act(async () => window.history[way]())
  await settled()
  await pass(1000)
}
const button = (name: RegExp) => screen.getAllByRole("button", { name })[0]
/** Presses it the way a browser does: a button of a form sends the form. */
async function press(name: RegExp, times = 1) {
  const target = button(name)
  /* A browser does not press what is inert, and jsdom does. */
  for (let n = 0; n < times; n++) if (!target.closest("[inert]")) await act(async () => fireEvent.click(target))
}

beforeEach(() => {
  vi.useFakeTimers()
  vi.stubGlobal("scrollTo", nothing)
  /* A page of its own, with none of the steps another test put in the history. */
  window.history.pushState(null, "")
})
afterEach(() => vi.useRealTimers())

describe.each(FLOWS)("$name", (flow) => {
  const start = { defaultStep: flow.step }

  test("says what went wrong, tries again, and sends once when it works", async () => {
    const answers = [() => ({ error: "Not this time." }), () => Promise.reject(new Error("down")), () => undefined]
    const call = vi.fn(async () => answers[call.mock.calls.length - 1]())
    const onStepChange = vi.fn()
    show(flow, { ...start, [flow.call]: call, onStepChange })
    await press(flow.send)
    await pass(1000)
    expect(screen.getAllByText("Not this time.").length).toBeGreaterThan(0)
    await press(flow.send)
    await pass(1000)
    expect(call).toHaveBeenCalledTimes(2)
    expect(screen.queryByText("Not this time.")).toBeNull()
    expect(screen.getAllByRole("alert").some((alert) => alert.textContent)).toBe(true)
    expect(onStepChange).not.toHaveBeenCalled()

    await press(flow.send, 2)
    await pass(1000)
    expect(call).toHaveBeenCalledTimes(3)
    expect(onStepChange.mock.calls[0]).toEqual([flow.next])
  })

  if (flow.back) test("an answer that comes late does not move someone who went back", async () => {
    const { call, answer } = held()
    const onStepChange = vi.fn()
    show(flow, { ...start, [flow.call]: call, onStepChange })
    await press(flow.send)
    expect(call).toHaveBeenCalledOnce()
    await press(flow.back!)
    await pass(1000)
    expect(onStepChange).toHaveBeenCalledOnce()
    await answer(0)
    await pass(1000)
    expect(onStepChange).toHaveBeenCalledOnce()
  })

  test("works again when Next shows the page after it was hidden in the middle of a save", async () => {
    const { call, answer } = held()
    const onStepChange = vi.fn()
    const { leaveAndReturn } = show(flow, { ...start, [flow.call]: call, onStepChange })
    await press(flow.send)
    await leaveAndReturn()
    await press(flow.send)
    if (flow.makes) {
      expect(call).toHaveBeenCalledOnce()
      await answer(0)
      await pass(1000)
      return expect(onStepChange).toHaveBeenCalledWith(flow.next)
    }
    expect(call).toHaveBeenCalledTimes(2)
    /* The first answer belongs to the visit before. */
    await answer(0)
    await pass(1000)
    expect(onStepChange).not.toHaveBeenCalled()
    await answer(1)
    await pass(1000)
    expect(onStepChange).toHaveBeenCalledWith(flow.next)
  })

  test("works again when the page was hidden while a step moved out", async () => {
    const onStepChange = vi.fn()
    const { leaveAndReturn } = show(flow, { ...start, onStepChange })
    await press(flow.send)
    await leaveAndReturn()
    await pass(1000)
    expect(button(/./).closest("[inert]")).toBeNull()
    if (!onStepChange.mock.calls.length) await press(flow.send)
    await pass(1000)
    expect(onStepChange).toHaveBeenCalledWith(flow.next)
  })

  if (flow.setup) test("sets up once, also when the page hides and comes back", async () => {
    const { step, call: name, next, ready } = flow.setup!
    const { call, answer } = held()
    const onStepChange = vi.fn()
    const { leaveAndReturn } = show(flow, { defaultStep: step, [name]: call, onStepChange })
    await pass(100)
    expect(call).toHaveBeenCalledOnce()
    await leaveAndReturn()
    await pass(100)
    expect(call).toHaveBeenCalledOnce()
    await answer(0, { error: "Not ready." })
    await pass()
    expect(screen.getAllByText("Not ready.").length).toBeGreaterThan(0)
    /* It says so until they try again, and does not start by itself. */
    await leaveAndReturn()
    await pass()
    expect(call).toHaveBeenCalledOnce()
    await press(/try again/i)
    await pass(100)
    expect(call).toHaveBeenCalledTimes(2)
    await answer(1)
    await pass(8000)
    if (ready) expect(button(ready)).toBeTruthy()
    else expect(onStepChange).toHaveBeenCalledWith(next)
  })

  if (flow.last) test("opens the app once, and again for someone who comes back", async () => {
    const { step, button: name, answers } = flow.last!
    const onDone = vi.fn()
    const { leaveAndReturn } = show(flow, { defaultStep: step, defaultAnswers: answers ?? flow.answers, onDone })
    await pass(100)
    const find = () => screen.getAllByRole("button", { name }).at(-1)!
    await act(async () => fireEvent.click(find()))
    await act(async () => fireEvent.click(find()))
    await pass(1000)
    expect(onDone).toHaveBeenCalledOnce()
    await leaveAndReturn()
    await act(async () => fireEvent.click(find()))
    await pass(1000)
    expect(onDone).toHaveBeenCalledTimes(2)
  })
})

/* Two steps with a way back between them, and the button that goes from one to the other. */
const STEPS: Record<string, { step: string; next: string; go: RegExp; answers?: object }> = {
  chunky: { step: "level", next: "promise", go: /^continue$/i },
  coral: { step: "hello", next: "priorities", go: /get started/i },
  deck: { step: "guide", next: "plan", go: /plan/i },
  focus: { step: "welcome", next: "style", go: /get started/i },
  lime: { step: "features", next: "phone", go: /continue/i, answers: { country: "DE" } },
  midnight: { step: "activity", next: "industry", go: /continue/i },
  mosaic: { step: "name", next: "identify", go: /continue/i },
  neon: { step: "role", next: "profile", go: /continue|next/i, answers: { role: "artist" } },
  paper: { step: "profile", next: "use", go: /continue/i },
  peach: { step: "name", next: "company", go: /next/i },
  plum: { step: "workspace", next: "name", go: /next/i },
  preview: { step: "profile", next: "workspace", go: /continue/i },
  rail: { step: "title", next: "expertise", go: /next/i },
  slides: { step: "workspace", next: "team", go: /next/i },
  tiles: { step: "platform", next: "about", go: /continue/i },
}

describe.each(FLOWS)("$name and the browser", (flow) => {
  const { step, next, go, answers = flow.answers } = STEPS[flow.name]

  test("Back goes one step back, and Forward opens the step again", async () => {
    const onStepChange = vi.fn()
    show({ ...flow, answers }, { defaultStep: step, onStepChange })
    const length = window.history.length
    await press(go)
    await pass(1000)
    expect(onStepChange.mock.calls).toEqual([[next]])
    expect(window.history.length).toBe(length + 1)
    await travel("back")
    expect(onStepChange.mock.calls).toEqual([[next], [step]])
    expect(button(go).closest("[inert]")).toBeNull()
    await travel("forward")
    expect(onStepChange.mock.calls).toEqual([[next], [step], [next]])
    await travel("back")
    await press(go)
    await pass(1000)
    expect(onStepChange.mock.calls).toEqual([[next], [step], [next], [step], [next]])
  })

  test("leaves the history alone when it is told to", async () => {
    const onStepChange = vi.fn()
    show({ ...flow, answers }, { defaultStep: step, onStepChange, history: false })
    const length = window.history.length
    await press(go)
    await pass(1000)
    expect(onStepChange).toHaveBeenCalledWith(next)
    expect(window.history.length).toBe(length)
    expect(window.history.state).toBeNull()
  })

  if (flow.setup && !flow.setup.ready) test("Back does not open what is set up already", async () => {
    const onStepChange = vi.fn()
    show(flow, { defaultStep: flow.setup!.step, onStepChange, [flow.setup!.call]: nothing })
    await pass(8000)
    expect(onStepChange).toHaveBeenCalledExactlyOnceWith(flow.setup!.next)
    await travel("back")
    expect(onStepChange).toHaveBeenCalledOnce()
  })
})

describe("the rest of what they do", () => {
  const flow = (name: string) => FLOWS.find((one) => one.name === name)!

  test.each([
    { name: "coral", send: /not sure|don.t know/i },
    { name: "midnight", send: /shops/i },
    { name: "mosaic", send: /skip/i },
  ])("$name drops an answer that comes after the browser's Back, and can send again", async ({ name, send }) => {
    const { step, next, go } = STEPS[name]
    const one = flow(name)
    const { call, answer } = held()
    call.mockResolvedValueOnce(undefined)
    const onStepChange = vi.fn()
    show(one, { defaultStep: step, [one.call]: call, onStepChange })
    await press(go)
    await pass(1000)
    await press(send)
    expect(call).toHaveBeenCalledTimes(2)
    await travel("back")
    await answer(0)
    await pass(1000)
    expect(onStepChange.mock.calls).toEqual([[next], [step]])
    call.mockResolvedValue(undefined)
    await press(go)
    await pass(1000)
    expect(onStepChange).toHaveBeenLastCalledWith(next)
  })

  test("midnight goes back to the list from an answer that was opened to change it", async () => {
    const onStepChange = vi.fn()
    show(flow("midnight"), { defaultStep: "review", onStepChange })
    await press(/legal form/i)
    expect(onStepChange).toHaveBeenLastCalledWith("type")
    await travel("back")
    expect(onStepChange.mock.calls).toEqual([["type"], ["review"]])
    expect(document.activeElement?.textContent).toMatch(/legal form/i)
  })

  test("midnight shows that it was sent to someone who went back while it was on its way", async () => {
    const { call, answer } = held()
    const onStepChange = vi.fn()
    const onDone = vi.fn()
    const done = {
      country: "DE",
      type: "GmbH",
      company: { name: "Toys", number: "HRB 1234", founded: "2020-01-01" },
      address: { line1: "1 Main St", line2: "", city: "Berlin", region: "", postcode: "10115", country: "DE" },
      role: "representative",
      activity: "We make and sell wooden toys to shops and to families in Europe.",
      industry: "retail",
      customers: ["people"],
      volume: { currency: "EUR", from: 0, to: 1000 },
      owners: [{ id: "a", firstName: "Ada", lastName: "Lane", alias: "", director: true, shareholder: true, share: 100 }],
    }
    show({ ...flow("midnight"), answers: done }, { defaultStep: "owners", documents: [], onSubmit: call, onStepChange, onDone })
    await press(/^continue/i)
    await pass(1000)
    expect(onStepChange).toHaveBeenLastCalledWith("review")
    await act(async () => fireEvent.click(screen.getByRole("checkbox")))
    await press(/send the application/i)
    expect(call).toHaveBeenCalledOnce()
    await travel("back")
    expect(onStepChange).toHaveBeenLastCalledWith("owners")
    /* What they change by then was not sent, and it can't be sent as a second one. */
    await press(/^back/i)
    await pass(1000)
    await press(/50,000.*250,000/)
    await pass(1000)
    await press(/^continue/i)
    await pass(1000)
    expect(onStepChange).toHaveBeenLastCalledWith("review")
    await act(async () => fireEvent.click(screen.getByRole("checkbox")))
    await press(/send the application/i)
    expect(call).toHaveBeenCalledOnce()
    await answer(0)
    await pass(1000)
    expect(onStepChange).toHaveBeenLastCalledWith("submitted")
    await press(/done|go|open/i)
    expect(onDone.mock.calls[0][0].volume).toEqual(done.volume)
  })

  test("rail shows what was sent to someone who changed it while it was on its way", async () => {
    const { call, answer } = held()
    const onStepChange = vi.fn()
    const onDone = vi.fn()
    const answers = { service: "photo", title: "Portraits", expertise: "Ten years", agreed: true, area: { place: "Porto", radius: 10 }, qualifications: { work: "a", study: "b", known: "c" } }
    show({ ...flow("rail"), answers }, { defaultStep: "requirements", qualifications: [], minPhotos: 0, minOfferings: 0, onSubmit: call, onStepChange, onDone })
    await press(/i agree/i)
    await pass(1000)
    await press(/send for review/i)
    expect(call).toHaveBeenCalledOnce()
    await travel("back")
    await pass(1000)
    await press(/^service/i)
    await pass(1000)
    expect(onStepChange).toHaveBeenLastCalledWith("title")
    await act(async () => fireEvent.change(screen.getAllByRole("textbox")[0], { target: { value: "Weddings" } }))
    await answer(0)
    await pass(1000)
    expect(onStepChange).toHaveBeenLastCalledWith("submitted")
    await press(/^done$/i)
    expect(onDone.mock.calls[0][0].title).toBe("Portraits")
  })

  test("lime keeps an address that was typed and not sent after Back and Forward", async () => {
    const answers = { country: "DE", firstName: "Ada", lastName: "Lane", birthday: "1990-05-05" }
    show({ ...flow("lime"), answers }, { defaultStep: "about", onSave: nothing })
    await press(/continue/i)
    await pass(1000)
    await act(async () => fireEvent.change(screen.getByLabelText("City"), { target: { value: "Berlin" } }))
    await travel("back")
    expect(screen.queryByLabelText("City")).toBeNull()
    await travel("forward")
    expect((screen.getByLabelText("City") as HTMLInputElement).value).toBe("Berlin")
  })

  test("tiles starts a plan once for someone who went back while it was started", async () => {
    const { call, answer } = held()
    show(flow("tiles"), { defaultStep: "uses", onPlan: call })
    await press(/skip/i)
    await pass(1000)
    const plan = () => screen.getAllByRole("button").filter((one) => one.closest("main") && /start|choose|get|try/i.test(one.textContent ?? ""))[0]
    await act(async () => fireEvent.click(plan()))
    expect(call).toHaveBeenCalledOnce()
    await travel("back")
    await press(/skip/i)
    await pass(1000)
    await act(async () => fireEvent.click(plan()))
    await answer(0)
    await pass(1000)
    expect(call).toHaveBeenCalledOnce()
  })

  test("focus remembers what was connected for someone who went back meanwhile", async () => {
    const { call, answer } = held()
    show(flow("focus"), { defaultStep: "command", onConnect: call })
    await press(/^continue/i)
    await pass(1000)
    await press(/^connect/i)
    await travel("back")
    await answer(0)
    await press(/^continue/i)
    await pass(1000)
    expect(screen.getByText(/is connected$/)).toBeTruthy()
    expect(call).toHaveBeenCalledOnce()
  })

  test("paper puts the focus on the step after the wait", async () => {
    show(flow("paper"), { defaultStep: "workspace", defaultAnswers: { name: "Ada", workspace: { name: "Lab", icon: "" } }, onWorkspace: nothing })
    await press(/continue/i)
    await pass(1000)
    expect(document.activeElement).not.toBe(document.body)
    expect(document.activeElement?.closest("[inert]")).toBeNull()
  })

  test("the short flow never shows the workspace again when its step goes away", async () => {
    const onDone = vi.fn()
    const uses = [{ id: "one", title: "One", text: "", icon: null }]
    const { rerender } = render(<OnboardingScreen onCreate={nothing} uses={uses} onUse={nothing} onImport={nothing} onDone={onDone} defaultStep={1} />)
    rerender(<OnboardingScreen onCreate={nothing} uses={[]} onUse={nothing} onImport={nothing} onDone={onDone} defaultStep={1} />)
    expect(screen.getByText("Bring in your issues")).toBeTruthy()
    rerender(<OnboardingScreen onCreate={nothing} uses={[]} onUse={nothing} onDone={onDone} defaultStep={1} />)
    expect(onDone).toHaveBeenCalledOnce()
    expect(screen.queryByRole("button", { name: /create workspace/i })).toBeNull()
  })

  test("deck keeps its place in the history when the name is saved", async () => {
    const onStepChange = vi.fn()
    show(flow("deck"), { defaultStep: "name", onStepChange })
    fireEvent.change(screen.getByLabelText(/name/i, { selector: "input" }), { target: { value: "Ada's" } })
    await press(/^save/i)
    await pass(1000)
    expect(onStepChange.mock.calls).toEqual([["guide"]])
  })

  test("Forward stays shut once an earlier answer changed", async () => {
    const onStepChange = vi.fn()
    show(flow("peach"), { defaultStep: "name", onStepChange })
    await press(/next/i)
    await pass(1000)
    await travel("back")
    fireEvent.change(screen.getByLabelText(/first name/i), { target: { value: "Grace" } })
    await travel("forward")
    expect(onStepChange.mock.calls).toEqual([["company"], ["name"]])
    expect(screen.getByLabelText<HTMLInputElement>(/first name/i).value).toBe("Grace")
  })

  /* An answer for a visit to a step does not count for the next visit to the same step. */
  test.each([
    { name: "coral", away: /^back$/i },
    { name: "lime", away: /back/i },
  ])("$name drops an old answer for someone who is on the same step again", async ({ name, away }) => {
    const one = flow(name)
    const { call, answer } = held()
    const onStepChange = vi.fn()
    show(one, { defaultStep: one.step, [one.call]: call, onStepChange, ...(name === "lime" && { defaultAnswers: { ...one.answers, address: { line: "1 Main St", extra: "", city: "Berlin", region: "", postcode: "10115" } } }) })
    await pass(0)
    await press(one.send)
    await press(away)
    await settled()
    await press(/continue|next|skip/i)
    await answer(1)
    await pass(1000)
    expect(onStepChange).toHaveBeenLastCalledWith(one.step)
    const before = onStepChange.mock.calls.length
    await answer(0)
    await pass(1000)
    expect(onStepChange).toHaveBeenCalledTimes(before)
  })

  test("lime keeps a number that was typed and not sent", async () => {
    show(flow("lime"), { defaultStep: "phone", defaultAnswers: { country: "DE" } })
    fireEvent.change(screen.getByLabelText("Phone number"), { target: { value: "151 234" } })
    await press(/back/i)
    await press(/continue/i)
    expect(screen.getByLabelText<HTMLInputElement>("Phone number").value).toBe("151 234")
  })

  test("midnight says an upload stopped when the page was hidden, and can send it again", async () => {
    const { call, answer } = held()
    const documents = [{ id: "papers", title: "Company papers", text: "Any of them" }]
    const { leaveAndReturn } = show(flow("midnight"), { defaultStep: "upload", documents, onUpload: call })
    const input = document.querySelector<HTMLInputElement>("input[type=file]")!
    await act(async () => fireEvent.change(input, { target: { files: [new File(["a"], "papers.pdf", { type: "application/pdf" })] } }))
    expect(call).toHaveBeenCalledOnce()
    await leaveAndReturn()
    expect(screen.getByText("The upload stopped.")).toBeTruthy()
    await press(/again/i)
    expect(call).toHaveBeenCalledTimes(2)
    await answer(1)
    expect(screen.queryByText("The upload stopped.")).toBeNull()
  })

  test("rail shows the photos again after the page was hidden", async () => {
    let made = 0
    const revoke = vi.fn()
    vi.stubGlobal("URL", Object.assign(URL, { createObjectURL: () => `blob:${++made}`, revokeObjectURL: revoke }))
    const { leaveAndReturn } = show(flow("rail"), { defaultStep: "photos" })
    await press(/^add$/i)
    const input = document.querySelector<HTMLInputElement>("input[type=file]")!
    await act(async () => fireEvent.change(input, { target: { files: [new File(["a"], "a.png", { type: "image/png" })] } }))
    await act(async () => fireEvent.submit(input.form!))
    await pass(500)
    const html = () => document.querySelector("main")!.innerHTML
    expect(html()).toContain("blob:1")
    await leaveAndReturn()
    expect(revoke).toHaveBeenCalledWith("blob:1")
    expect(html()).toContain("blob:2")
    expect(html()).not.toContain("blob:1")
  })

  test("mosaic saves the answer that is picked, not the one that was pointed at before", async () => {
    const onAnswer = vi.fn()
    show(flow("mosaic"), { defaultStep: "identify", onAnswer })
    const [first, second] = screen.getAllByRole<HTMLInputElement>("radio")
    await act(async () => {
      fireEvent.pointerDown(first.closest("label")!)
      fireEvent.click(first.closest("label")!)
    })
    await act(async () => {
      fireEvent.keyDown(first, { key: "ArrowDown" })
      fireEvent.click(second)
    })
    await pass(2000)
    expect(onAnswer).not.toHaveBeenCalled()
    await press(/continue/i)
    await pass(2000)
    expect(onAnswer).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ identity: second.value }), "identify")
  })

  test("plum opens the app once by itself, and again when they press the button later", async () => {
    const onDone = vi.fn()
    const { leaveAndReturn } = show(flow("plum"), { defaultStep: "project", plans: [], defaultAnswers: { workspace: "Acme", project: "Launch", channel: "launch" }, onDone })
    await press(/next/i)
    await pass()
    expect(onDone).toHaveBeenCalledOnce()
    await leaveAndReturn()
    await press(/opening acme/i)
    expect(onDone).toHaveBeenCalledTimes(2)
  })

  test("paper finishes once, and only opens the app again for someone who comes back", async () => {
    const onFinish = vi.fn()
    const onDone = vi.fn()
    const { leaveAndReturn } = show(flow("paper"), { defaultStep: "plan", defaultAnswers: { name: "Ada" }, onFinish, onDone })
    await press(/free plan/i)
    await pass()
    expect(onDone).toHaveBeenCalledOnce()
    await leaveAndReturn()
    await press(/free plan/i)
    await pass()
    expect(onFinish).toHaveBeenCalledOnce()
    expect(onDone).toHaveBeenCalledTimes(2)
  })

  test("preview saves the workspace again when only the logo changed, and not when nothing did", async () => {
    const onWorkspace = vi.fn()
    show(flow("preview"), { defaultStep: "workspace", defaultAnswers: { company: "Acme", handle: "acme", country: "Germany" }, onWorkspace })
    const logo = (name: string) => {
      const input = document.querySelector<HTMLInputElement>('input[name="companyLogo"]')!
      return act(async () => fireEvent.change(input, { target: { files: [new File([name], name, { type: "image/png" })] } }))
    }
    const goOn = async () => {
      await press(/^continue$/i)
      await pass(1000)
    }
    await logo("a.png")
    await goOn()
    await press(/^back$/i)
    await pass(1000)
    await goOn()
    expect(onWorkspace).toHaveBeenCalledOnce()
    await press(/^back$/i)
    await pass(1000)
    await logo("b.png")
    await goOn()
    expect(onWorkspace).toHaveBeenCalledTimes(2)
    expect(onWorkspace.mock.calls[1][0].companyLogo.name).toBe("b.png")
  })

  test("paper starts a trial once for someone who comes back and presses again", async () => {
    const onPlan = vi.fn()
    const { leaveAndReturn } = show(flow("paper"), { defaultStep: "plan", defaultAnswers: { name: "Ada" }, cardFields: <p>Card</p>, onPlan })
    fireEvent.change(screen.getByLabelText("Your name"), { target: { value: "Ada Lane" } })
    await press(/start the free trial/i)
    await pass()
    await leaveAndReturn()
    await press(/start the free trial/i)
    await pass()
    expect(onPlan.mock.calls.filter(([plan]) => plan === "trial")).toHaveLength(1)
  })

  test("focus sets up once for someone who left while the step moved out", async () => {
    const onSetUp = vi.fn()
    const { leaveAndReturn } = show(flow("focus"), { defaultStep: "setting-up", onSetUp })
    await pass(50)
    await leaveAndReturn()
    await pass(2000)
    expect(onSetUp).toHaveBeenCalledOnce()
  })

  test.each([/back/i, /skip/i])("mosaic goes on after %s is pressed twice", async (name) => {
    const onStepChange = vi.fn()
    show(flow("mosaic"), { defaultStep: "identify", onStepChange })
    const target = button(name)
    await act(async () => fireEvent.click(target))
    await act(async () => fireEvent.click(target))
    await pass(1000)
    expect(onStepChange).toHaveBeenCalledOnce()
  })

  test("lime keeps what is typed when an older save ends", async () => {
    const { call, answer } = held()
    show(flow("lime"), { defaultStep: "code", defaultAnswers: { country: "DE", phone: { country: "DE", dial: "49", number: "151234" } }, onSave: call })
    fireEvent.change(screen.getByLabelText(/digit code/i), { target: { value: "123456" } })
    await press(/^done/i)
    expect(call).toHaveBeenCalledOnce()
    await press(/another number/i)
    fireEvent.change(screen.getByLabelText("Phone number"), { target: { value: "160 999" } })
    await answer(0)
    await pass(1000)
    expect(screen.getByLabelText<HTMLInputElement>("Phone number").value).toBe("160 999")
  })

  test("lime saves nothing once someone left while the code was checked", async () => {
    const { call, answer } = held()
    const onSave = vi.fn()
    const { leaveAndReturn } = show(flow("lime"), { defaultStep: "code", defaultAnswers: { country: "DE", phone: { country: "DE", dial: "49", number: "151234" } }, onCheckCode: call, onSave })
    fireEvent.change(screen.getByLabelText(/digit code/i), { target: { value: "123456" } })
    await press(/^done/i)
    await leaveAndReturn()
    await answer(0)
    await pass(1000)
    expect(onSave).not.toHaveBeenCalled()
  })

  test("coral stays on the question when they close the wait just before it ends", async () => {
    const onStepChange = vi.fn()
    show(flow("coral"), { defaultStep: "building", onBuild: nothing, onStepChange })
    await pass(600)
    fireEvent.keyDown(document.activeElement ?? document.body, { key: "Escape" })
    await pass(3000)
    expect(onStepChange.mock.calls.flat()).not.toContain("done")
  })

  test("the short flow makes one workspace for someone who left while it was made", async () => {
    const { call, answer } = held()
    const { leaveAndReturn } = show({ ...flow("focus"), Screen: OnboardingScreen, props: {}, answers: undefined }, { onCreate: call, uses: [{ id: "one", title: "One", text: "", icon: null }], onUse: nothing })
    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Ada Labs" } })
    await press(/create workspace/i)
    expect(call).toHaveBeenCalledOnce()
    await leaveAndReturn()
    await press(/create workspace/i)
    await answer(0)
    await pass(1000)
    expect(call).toHaveBeenCalledOnce()
    expect(screen.getByText("What will you use it for?")).toBeTruthy()
  })

  test("the short flow checks the code once for someone who left while it was checked", async () => {
    document.elementFromPoint ??= () => null
    const { call, answer } = held()
    const { leaveAndReturn } = show({ ...flow("focus"), Screen: OnboardingScreen, props: {}, answers: undefined }, { onVerify: call, onCreate: nothing, uses: [{ id: "one", title: "One", text: "", icon: null }], onUse: nothing })
    const type = () => fireEvent.change(screen.getByRole("textbox", { name: "6 digit code" }), { target: { value: "123456" } })
    type()
    await pass(100)
    await leaveAndReturn()
    type()
    await answer(0)
    await pass(1000)
    expect(call).toHaveBeenCalledOnce()
    /* Both answers came, and they are one step on, not two. */
    expect(screen.getByText("Create a workspace")).toBeTruthy()
  })

  test("the short flow goes to the app once", async () => {
    const onDone = vi.fn()
    render(<OnboardingScreen onCreate={async () => {}} uses={[{ id: "one", title: "One", text: "", icon: null }]} onUse={async () => {}} onDone={onDone} defaultStep={1} />)
    await press(/skip/i, 2)
    expect(onDone).toHaveBeenCalledOnce()
  })
})

describe("the hooks", () => {
  test("useStepCall runs one at a time and is free after it worked", async () => {
    const { result, unmount } = renderHook(() => useStepCall())
    const { call, answer } = held()
    let first: Promise<unknown> = Promise.resolve()
    act(() => void (first = result.current.call(call)))
    await act(async () => expect(await result.current.call(call)).toBe(false))
    await answer(0, "No.")
    expect(await first).toBe("No.")
    expect(result.current).toMatchObject({ pending: false, error: "No." })
    await act(async () => expect(await result.current.call(() => {})).toBeUndefined())
    expect(result.current).toMatchObject({ pending: false, error: "" })
    act(() => void (first = result.current.call(call)))
    unmount()
    await answer(1, "No.")
    expect(await first).toBe(false)
  })

  test("useHandOver runs again after ten seconds", async () => {
    const run = vi.fn()
    const { result } = renderHook(() => useHandOver())
    act(() => result.current(run))
    act(() => result.current(run))
    expect(run).toHaveBeenCalledOnce()
    await pass(10_000)
    act(() => result.current(run))
    expect(run).toHaveBeenCalledTimes(2)
  })

  test("useVisit is over once the page is left", () => {
    const onLeave = vi.fn()
    const { result, unmount } = renderHook(() => useVisit(onLeave))
    const isHere = result.current()
    expect(isHere()).toBe(true)
    unmount()
    expect(isHere()).toBe(false)
    expect(onLeave).toHaveBeenCalledOnce()
  })

  test("useOnce runs again after a failure, for something else, and after a provider's page cut it off", async () => {
    const { result } = renderHook(() => useOnce())
    const run = vi.fn(async (): Promise<{ error: string } | string[]> => ["made"])
    run.mockResolvedValueOnce({ error: "No." })
    await result.current("make", "a", run)
    expect(await result.current("make", "a", run)).toEqual(["made"])
    await result.current("make", "a", run)
    expect(run).toHaveBeenCalledTimes(2)
    await result.current("make", "b", run)
    expect(run).toHaveBeenCalledTimes(3)
    const never = vi.fn(() => new Promise<void>(() => {}))
    void result.current("pay", 1, never)
    void result.current("pay", 1, never)
    expect(never).toHaveBeenCalledOnce()
    window.dispatchEvent(Object.assign(new Event("pageshow"), { persisted: true }))
    void result.current("pay", 1, never)
    expect(never).toHaveBeenCalledTimes(2)
    await result.current("make", "b", run)
    expect(run).toHaveBeenCalledTimes(3)
  })

  test("useStepCall leaves out the answer of a call the browser froze", async () => {
    const { result } = renderHook(() => useStepCall())
    const { call, answer } = held()
    let first: unknown
    act(() => void (first = result.current.call(call)))
    act(() => void window.dispatchEvent(Object.assign(new Event("pageshow"), { persisted: true })))
    expect(result.current.pending).toBe(false)
    act(() => void result.current.call(call))
    await answer(0, "Cut off.")
    expect(await first).toBe(false)
    expect(result.current.pending).toBe(true)
    expect(result.current.error).toBe("")
  })

  test("useLatest stays one function and runs the newest", () => {
    const { result, rerender } = renderHook(({ n }) => useLatest(() => n), { initialProps: { n: 1 } })
    const first = result.current
    rerender({ n: 2 })
    expect(result.current).toBe(first)
    expect(first()).toBe(2)
  })

  test("useFileUrl lets go of each address", () => {
    const revoke = vi.fn()
    let made = 0
    vi.stubGlobal("URL", Object.assign(URL, { createObjectURL: () => `blob:${++made}`, revokeObjectURL: revoke }))
    const { result, rerender, unmount } = renderHook(({ file }) => useFileUrl(file), { initialProps: { file: null as File | null } })
    expect(result.current).toBe("")
    rerender({ file: new File(["a"], "a.png") })
    expect(result.current).toBe("blob:1")
    rerender({ file: new File(["b"], "b.png") })
    expect(result.current).toBe("blob:2")
    unmount()
    expect(revoke.mock.calls).toEqual([["blob:1"], ["blob:2"]])
  })
})

/* Plain works from React 19.0. These came later, and would crash an older app. */
test("no part that ships needs a newer React than the docs say", () => {
  const files = ["components/ui", "components/blocks", "components/screens", "components/icons"].flatMap((folder) =>
    readdirSync(folder).map((file) => `${folder}/${file}`),
  )
  const libs = new Set(readFileSync("registry.json", "utf8").match(/(?<="path": ")lib\/[^"]+/g))
  expect(libs).toContain("lib/block-hooks.ts")
  const newer = [...files, ...libs].filter((file) => /\buseEffectEvent\(|\bReact\.Activity\b|import \{[^}]*\bActivity\b[^}]*\} from "react"/.test(readFileSync(file, "utf8")))
  expect(newer).toEqual([])
})
