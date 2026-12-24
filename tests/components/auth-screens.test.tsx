import { act, cleanup, fireEvent, render, renderHook, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import type { ComponentType } from "react"
import { afterEach, describe, expect, test, vi } from "vitest"

import { useCall, useCountdown, useFlow } from "@/lib/block-hooks"
import { CircuitAuthScreen } from "@/components/screens/circuit-auth-screen"
import { DialogAuthScreen } from "@/components/screens/dialog-auth-screen"
import { GalleryAuthScreen } from "@/components/screens/gallery-auth-screen"
import { GridAuthScreen } from "@/components/screens/grid-auth-screen"
import { LatticeAuthScreen } from "@/components/screens/lattice-auth-screen"
import { LilacAuthScreen } from "@/components/screens/lilac-auth-screen"
import { PanelAuthScreen } from "@/components/screens/panel-auth-screen"
import { PillAuthScreen } from "@/components/screens/pill-auth-screen"
import { SkyAuthScreen } from "@/components/screens/sky-auth-screen"
import { WaveAuthScreen } from "@/components/screens/wave-auth-screen"

/* input-otp asks where the pointer is, and jsdom can't say. */
document.elementFromPoint ??= () => null

/* What every auth flow has to do the same way, run on all ten. */
type Flow = {
  name: string
  Screen: unknown
  /** The step that asks for the password, and what it calls. */
  logIn: string
  onLogIn: string
  password?: string
  /** A step that can send again, and what it calls. */
  sent: string
  onResend: string
  resend: RegExp
  /** The control that leaves the password step while it waits. */
  leave: RegExp
}

const FLOWS: Flow[] = [
  { name: "pill", Screen: PillAuthScreen, logIn: "password", onLogIn: "onLogIn", sent: "code", onResend: "onSendCode", resend: /resend email/i, leave: /edit/i },
  { name: "grid", Screen: GridAuthScreen, logIn: "sign-in", onLogIn: "onSignIn", sent: "sent", onResend: "onSendLink", resend: /send it again/i, leave: /have an account/i },
  { name: "panel", Screen: PanelAuthScreen, logIn: "password", onLogIn: "onLogIn", sent: "sent", onResend: "onSendLink", resend: /send it again/i, leave: /back|another email/i },
  { name: "wave", Screen: WaveAuthScreen, logIn: "log-in", onLogIn: "onLogIn", sent: "sent", onResend: "onSendLink", resend: /send it again/i, leave: /create/i },
  { name: "sky", Screen: SkyAuthScreen, logIn: "password", onLogIn: "onLogIn", sent: "reset-sent", onResend: "onSendLink", resend: /send it again/i, leave: /create an account/i },
  { name: "gallery", Screen: GalleryAuthScreen, logIn: "log-in", onLogIn: "onLogIn", sent: "sent", onResend: "onSendLink", resend: /send it again/i, leave: /sign up/i },
  { name: "circuit", Screen: CircuitAuthScreen, logIn: "password", onLogIn: "onLogIn", sent: "reset-code", onResend: "onSendCode", resend: /resend/i, leave: /another method/i },
  { name: "lattice", Screen: LatticeAuthScreen, logIn: "log-in", onLogIn: "onLogIn", password: "Enter password", sent: "sent", onResend: "onSendLink", resend: /send it again/i, leave: /sign up|create/i },
  { name: "dialog", Screen: DialogAuthScreen, logIn: "password", onLogIn: "onPassword", sent: "reset-code", onResend: "onSendReset", resend: /resend/i, leave: /change|another|back/i },
  { name: "lilac", Screen: LilacAuthScreen, logIn: "log-in", onLogIn: "onLogIn", sent: "reset-sent", onResend: "onSendLink", resend: /send (it|the email) again/i, leave: /forgot/i },
]

function show({ Screen }: Flow, props: Record<string, unknown>) {
  const Any = Screen as ComponentType<Record<string, unknown>>
  return render(<Any defaultEmail="ada@example.com" {...props} />)
}

const passwordOf = (flow: Flow) => screen.getByLabelText<HTMLInputElement>(flow.password ?? /^password/i, { selector: "input" })

/** Long enough for the browser to go back or forward. */
const settled = () => act(() => new Promise<void>((done) => setTimeout(done, 40)))
async function back() {
  await act(async () => window.history.back())
  await settled()
}
async function forward() {
  await act(async () => window.history.forward())
  await settled()
}

afterEach(async () => {
  vi.useRealTimers()
  cleanup()
  await settled()
  window.history.pushState(null, "")
})

describe.each(FLOWS)("$name", (flow) => {
  test("says what went wrong, and sends once when it works", async () => {
    const answers = [() => "Wrong password.", () => ({ error: "Locked out." }), () => Promise.reject(new Error("down")), () => undefined]
    const onLogIn = vi.fn(async () => answers[onLogIn.mock.calls.length - 1]())
    const onDone = vi.fn()
    show(flow, { defaultStep: flow.logIn, [flow.onLogIn]: onLogIn, onDone })
    const field = passwordOf(flow)
    fireEvent.change(field, { target: { value: "a good long password 1A!" } })

    for (const message of ["Wrong password.", "Locked out.", "Something went wrong. Try again."]) {
      fireEvent.submit(field.form!)
      await waitFor(() => expect(screen.getByText(message)).toBeTruthy())
      expect(document.activeElement?.tagName).toBe("INPUT")
    }
    expect(onDone).not.toHaveBeenCalled()

    /* Twice in a row, and once more after it worked while the next page loads. */
    fireEvent.submit(field.form!)
    fireEvent.submit(field.form!)
    await waitFor(() => expect(onLogIn).toHaveBeenCalledTimes(4))
    await act(async () => {})
    if (field.form) fireEvent.submit(field.form)
    expect(onLogIn).toHaveBeenCalledTimes(4)
  })

  test("an answer that comes late does not move someone who left", async () => {
    let answer = () => {}
    const onLogIn = vi.fn(() => new Promise<void>((resolve) => (answer = resolve)))
    const onDone = vi.fn()
    const onStepChange = vi.fn()
    show(flow, { defaultStep: flow.logIn, [flow.onLogIn]: onLogIn, onDone, onStepChange })
    await settled()
    fireEvent.change(passwordOf(flow), { target: { value: "a good long password 1A!" } })
    fireEvent.submit(passwordOf(flow).form!)
    expect(onLogIn).toHaveBeenCalledOnce()
    fireEvent.click(screen.getAllByRole("button", { name: flow.leave })[0])
    expect(onStepChange).toHaveBeenCalledOnce()
    await act(async () => answer())
    expect(onStepChange).toHaveBeenCalledOnce()
  })

  test("Back goes one step back with the email in it, and Forward opens the step again", async () => {
    const onStepChange = vi.fn()
    show(flow, { defaultStep: flow.logIn, onStepChange })
    await settled()
    const length = window.history.length
    fireEvent.click(screen.getAllByRole("button", { name: flow.leave })[0])
    await settled()
    const next = onStepChange.mock.calls[0][0]
    expect(window.history.length).toBe(length + 1)
    await back()
    expect(onStepChange.mock.calls.map(([step]) => step)).toEqual([next, flow.logIn])
    expect(document.body.innerHTML).toContain("ada@example.com")
    await forward()
    expect(onStepChange).toHaveBeenLastCalledWith(next)
  })

  test("a flow told to leave the history alone does", async () => {
    show(flow, { defaultStep: flow.logIn, history: false })
    await settled()
    const length = window.history.length
    fireEvent.click(screen.getAllByRole("button", { name: flow.leave })[0])
    await settled()
    expect(window.history.length).toBe(length)
    expect(window.history.state).toBeNull()
  })

  test("sending again waits, keeps the focus and says so", async () => {
    vi.useFakeTimers()
    const onResend = vi.fn(async () => {})
    show(flow, { defaultStep: flow.sent, [flow.onResend]: onResend })
    const button = () => screen.getByRole<HTMLButtonElement>("button", { name: flow.resend })
    /* One of them opens waiting. */
    await act(() => vi.advanceTimersByTimeAsync(61_000))
    button().focus()
    await act(async () => fireEvent.click(button()))
    fireEvent.click(button())
    expect(onResend).toHaveBeenCalledOnce()
    expect(button().getAttribute("aria-disabled")).toBe("true")
    expect(button().disabled).toBe(false)
    /* One of them hands it to the field for the new code. */
    expect([button(), screen.queryByLabelText("Verification code")]).toContain(document.activeElement)
    expect(button().textContent).toMatch(/\d/)
    await act(() => vi.advanceTimersByTimeAsync(61_000))
    expect(button().textContent).not.toMatch(/\d/)
    await act(async () => fireEvent.click(button()))
    expect(onResend).toHaveBeenCalledTimes(2)
  })
})

test("a code pasted with a space or a dash is read as its digits", async () => {
  const user = userEvent.setup()
  const onCode = vi.fn(() => "No.")
  show(FLOWS[4], { defaultStep: "two-step", onCode })
  await user.click(screen.getByLabelText("Code"))
  await user.paste("123 456")
  await user.keyboard("{Enter}")
  expect(onCode).toHaveBeenCalledWith("123456")
  cleanup()

  const onVerify = vi.fn(() => "No.")
  show(FLOWS[8], { defaultStep: "verify", onVerify })
  await user.click(screen.getByLabelText("Code"))
  await user.paste("123-456")
  await user.keyboard("{Enter}")
  expect(onVerify).toHaveBeenCalledWith("ada@example.com", "123456")
})

test("the typed email is kept from log in to sign up", async () => {
  const user = userEvent.setup()
  show(FLOWS[1], { defaultStep: "sign-in", defaultEmail: "" })
  await user.type(screen.getByLabelText("Email"), "grace@example.com")
  await user.click(screen.getAllByRole("button", { name: /have an account/i })[0])
  expect(screen.getByLabelText<HTMLInputElement>("Email").value).toBe("grace@example.com")
})

test("the browser's Back never opens a used code again", async () => {
  const user = userEvent.setup()
  const onStepChange = vi.fn()
  show(FLOWS[0], { defaultStep: "reset", onStepChange, onSendCode: () => {}, onCheckCode: () => {}, onNewPassword: () => {} })
  await settled()
  await user.click(screen.getByRole("button", { name: "Continue" }))
  await user.type(screen.getByLabelText("Code"), "123456{Enter}")
  await settled()
  expect(onStepChange.mock.calls.map(([step]) => step)).toEqual(["code", "new-password"])
  /* The entry of the code is gone from behind it, and the one still ahead does not open it. */
  await forward()
  expect(onStepChange).toHaveBeenCalledTimes(2)
  expect(screen.getByLabelText("New password")).toBeTruthy()
})

test("Forward does not open a step that was for another email", async () => {
  const user = userEvent.setup()
  show(FLOWS[0], { defaultStep: "log-in" })
  await settled()
  await user.click(screen.getByRole("button", { name: "Continue" }))
  expect(screen.getByLabelText("Password")).toBeTruthy()
  await back()
  await user.type(screen.getByLabelText("Email address"), ".au")
  await user.tab()
  await forward()
  expect(screen.queryByLabelText("Password")).toBeNull()
  expect(screen.getByLabelText<HTMLInputElement>("Email address").value).toBe("ada@example.com.au")
})

test("what was typed is there after Back, without leaving the field first", async () => {
  const user = userEvent.setup()
  show(FLOWS[8], { defaultStep: "log-in" })
  await settled()
  await user.click(screen.getByRole("button", { name: /new to|sign up|join|create/i }))
  await user.type(screen.getByLabelText(/First name/), "Ada")
  await back()
  await forward()
  expect(screen.getByLabelText<HTMLInputElement>(/First name/).value).toBe("Ada")
})

test("Forward does not take an answer past its check", async () => {
  const user = userEvent.setup()
  show(FLOWS[5], { defaultStep: "name" })
  await settled()
  await user.type(screen.getByLabelText("Name"), "Ada{Enter}")
  await waitFor(() => expect(screen.getByText("How old are you?")).toBeTruthy())
  await back()
  await user.clear(await screen.findByLabelText("Name"))
  await forward()
  expect(screen.getByLabelText("Name")).toBeTruthy()
  expect(screen.queryByText("How old are you?")).toBeNull()
})

test("Back before the step has faded out gives a form that works", async () => {
  const user = userEvent.setup()
  show(FLOWS[5], { defaultStep: "sign-up" })
  await settled()
  await user.click(screen.getByRole("button", { name: /next/i }))
  await back()
  await act(() => new Promise<void>((done) => setTimeout(done, 500)))
  await user.click(screen.getByRole("button", { name: /next/i }))
  await waitFor(() => expect(screen.getByText("Choose a password")).toBeTruthy())
})

test("Back while the password is checked frees the form for another email", async () => {
  const user = userEvent.setup()
  let answer: (value: unknown) => void = () => {}
  show(FLOWS[4], { defaultStep: "log-in", onLogIn: () => new Promise((done) => (answer = done)) })
  await settled()
  await user.click(screen.getByRole("button", { name: "Continue" }))
  await waitFor(() => expect(screen.getByRole("button", { name: "Log in" })).toBeTruthy())
  await user.type(screen.getByLabelText("Password"), "correct horse{Enter}")
  expect(screen.getByLabelText<HTMLInputElement>("Email").readOnly).toBe(true)
  await back()
  expect(screen.getByLabelText<HTMLInputElement>("Email").readOnly).toBe(false)
  await act(async () => answer({ twoStep: true }))
  expect(screen.getByLabelText<HTMLInputElement>("Email").readOnly).toBe(false)
  expect(screen.queryByLabelText("Code")).toBeNull()
})

test("a workspace that was made while they went back is not asked for again", async () => {
  const user = userEvent.setup()
  let answer: () => void = () => {}
  show(FLOWS[9], { defaultStep: "company", onWorkspace: () => new Promise<void>((done) => (answer = done)) })
  await settled()
  await user.type(screen.getByLabelText("Company name"), "Acme{Enter}")
  await user.type(await screen.findByLabelText("Short name"), "acme{Enter}")
  await back()
  await act(async () => answer())
  await forward()
  expect(screen.queryByLabelText("Short name")).toBeNull()
  expect(screen.getByLabelText("Company name")).toBeTruthy()
})

test("a password is not kept for another email", async () => {
  const user = userEvent.setup()
  show(FLOWS[4], { defaultStep: "log-in" })
  await settled()
  await user.click(screen.getByRole("button", { name: "Continue" }))
  await waitFor(() => expect(screen.getByRole("button", { name: "Log in" })).toBeTruthy())
  await user.type(screen.getByLabelText("Password"), "secret one")
  await back()
  expect(document.activeElement).toBe(screen.getByLabelText("Email"))
  await forward()
  expect(screen.getByLabelText<HTMLInputElement>("Password").value).toBe("")
})

test("an error from a step they left does not show on another", async () => {
  const user = userEvent.setup()
  let answer: (value: unknown) => void = () => {}
  show(FLOWS[8], { defaultStep: "password", onPassword: () => ({ verify: ["app", "email"] }), onSendCode: () => new Promise((done) => (answer = done)) })
  await settled()
  await user.type(passwordOf(FLOWS[8]), "correct horse{Enter}")
  await user.click(await screen.findByRole("button", { name: "Email" }))
  await back()
  await act(async () => answer("Could not send it."))
  expect(passwordOf(FLOWS[8])).toBeTruthy()
  expect(screen.queryByText("Could not send it.")).toBeNull()
})

describe("the hooks", () => {
  type Step = "a" | "b" | "c" | "d"
  const start = async (props?: Parameters<typeof useFlow<Step>>[2]) => {
    const view = renderHook(() => useFlow<Step>("a", undefined, props))
    await settled()
    return view
  }

  test("useFlow goes back to a step that is behind instead of adding it again", async () => {
    const { result } = await start()
    const length = window.history.length
    act(() => result.current.go("b"))
    act(() => result.current.go("c"))
    act(() => result.current.go("a"))
    await settled()
    act(() => result.current.go("d"))
    expect(window.history.length).toBe(length + 1)
    await back()
    expect(result.current.step).toBe("a")
    await forward()
    expect(result.current.step).toBe("d")
  })

  test("useFlow puts a new step after the browser has gone back, however quick", async () => {
    const { result } = await start()
    act(() => result.current.go("b"))
    act(() => result.current.go("c", "close"))
    act(() => result.current.go("d"))
    await settled()
    expect(result.current.step).toBe("d")
    await back()
    expect(result.current.step).toBe("c")
    await forward()
    expect(result.current.step).toBe("d")
  })

  test("useFlow lets the app keep the address in step", async () => {
    const replace = (step: Step) => window.history.replaceState(null, "", `?step=${step}`)
    window.history.replaceState(null, "", "?step=a")
    const { result } = renderHook(() => useFlow<Step>("a", replace))
    await settled()
    act(() => result.current.go("b"))
    act(() => result.current.go("c"))
    expect(window.location.search).toBe("?step=c")
    await back()
    expect(window.location.search).toBe("?step=b")
    act(() => result.current.go("d", "close"))
    await settled()
    expect(result.current.step).toBe("d")
    expect(window.location.search).toBe("?step=d")
    window.history.replaceState(null, "", "/")
  })

  test("useFlow keeps what a router has in the history", async () => {
    window.history.replaceState({ router: 1 }, "")
    const { result } = await start()
    act(() => result.current.go("b"))
    expect(window.history.state).toMatchObject({ router: 1 })
    await back()
    expect(window.history.state).toMatchObject({ router: 1 })
  })

  test("useFlow starts on the first step for someone who comes back after the end", async () => {
    const { result } = await start()
    act(() => result.current.go("b"))
    act(() => result.current.end())
    expect(result.current.step).toBe("b")
    act(() => void window.dispatchEvent(new PageTransitionEvent("pageshow", { persisted: true })))
    await settled()
    expect(result.current).toMatchObject({ step: "a", moved: false })
    await forward()
    expect(result.current.step).toBe("a")
  })

  test("useFlow after a reload has nothing behind it", async () => {
    const before = await start()
    act(() => before.result.current.go("b"))
    before.unmount()
    const { result } = await start()
    await forward()
    expect(result.current.step).toBe("a")
    act(() => result.current.go("c"))
    await back()
    expect(result.current.step).toBe("a")
  })

  test("useFlow after the end starts on a safe step when the first one was finished", async () => {
    const { result } = renderHook(() => useFlow<Step>("a", undefined, { start: "d" }))
    await settled()
    act(() => result.current.go("b", "close"))
    /* Every time, and not only the first. */
    for (let times = 0; times < 2; times++) {
      act(() => result.current.end())
      act(() => void window.dispatchEvent(new PageTransitionEvent("pageshow", { persisted: true })))
      await settled()
      expect(result.current).toMatchObject({ step: "d", moved: false })
    }
  })

  test("useFlow keeps the address right on an entry from before a reload", async () => {
    window.history.replaceState(null, "", "?step=a")
    const before = await start()
    act(() => before.result.current.go("b"))
    /* A router that replaces the address drops what the flow wrote. */
    window.history.replaceState(null, "", "?step=b")
    before.unmount()
    renderHook(() => useFlow<Step>("b", (step) => window.history.replaceState(null, "", `?step=${step}`)))
    await settled()
    await back()
    expect(window.location.search).toBe("?step=b")
    window.history.replaceState(null, "", "/")
  })

  test("useFlow does not open a step again that was finished while they went back", async () => {
    const { result } = await start()
    act(() => result.current.go("b"))
    const late = result.current.go
    await back()
    act(() => late("c", "close"))
    expect(result.current.step).toBe("a")
    await forward()
    expect(result.current.step).toBe("a")
    act(() => result.current.go("d"))
    await back()
    expect(result.current.step).toBe("a")
  })

  test("useFlow goes on from a finished step they went away from and came back to", async () => {
    const { result } = await start()
    act(() => result.current.go("b"))
    const late = result.current.go
    await back()
    await forward()
    expect(result.current.step).toBe("b")
    act(() => late("c", "close"))
    expect(result.current.step).toBe("c")
  })

  test("useFlow takes a finished step away from behind", async () => {
    const { result } = renderHook(() => useFlow<Step>("a", (step) => window.history.replaceState(null, "", `?step=${step}`)))
    await settled()
    act(() => result.current.go("b"))
    const late = result.current.go
    act(() => result.current.go("c"))
    act(() => late("d", "close"))
    await settled()
    expect(result.current.step).toBe("c")
    expect(window.location.search).toBe("?step=c")
    act(() => result.current.go("d"))
    await back()
    expect(result.current.step).toBe("c")
  })

  test("useFlow refuses Forward when any answer in the list changed", async () => {
    const { result, rerender } = renderHook(({ name }) => useFlow<Step>("a", undefined, { about: ["ada", name] }), { initialProps: { name: "Ada" } })
    await settled()
    act(() => result.current.go("b"))
    await back()
    rerender({ name: "Ada" })
    await forward()
    expect(result.current.step).toBe("b")
    await back()
    rerender({ name: "" })
    await forward()
    expect(result.current.step).toBe("a")
  })

  test("useFlow tells the step again when a reload moves to another entry", async () => {
    const before = await start()
    act(() => before.result.current.go("b"))
    before.unmount()
    const told = vi.fn()
    const { result } = renderHook(() => useFlow<Step>("b", told))
    await settled()
    expect(result.current.step).toBe("b")
    expect(told.mock.calls).toEqual([["b"]])
  })

  test("useCall starts over with each visit, and a late answer changes nothing", async () => {
    let answer: (message: string) => void = () => {}
    const { result, rerender } = renderHook(({ visit }) => useCall(undefined, visit), { initialProps: { visit: 0 } })
    act(() => void result.current.call(() => new Promise<string>((done) => (answer = done))))
    expect(result.current.pending).toBe(true)
    rerender({ visit: 1 })
    expect(result.current.pending).toBe(false)
    await act(async () => answer("No."))
    expect(result.current).toMatchObject({ pending: false, error: "" })
  })

  test("useCall locks until it is freed, and tells when it leaves", async () => {
    const told = vi.fn()
    const { result, unmount } = renderHook(() => useCall(told))
    await act(async () => expect(await result.current.call(() => "No.")).toBe("No."))
    expect(result.current).toMatchObject({ pending: false, error: "No." })
    await act(async () => expect(await result.current.call(() => {})).toBe(""))
    expect(result.current).toMatchObject({ pending: true, done: true, error: "" })
    await act(async () => expect(await result.current.call(() => {})).toBeUndefined())
    act(() => result.current.free())
    expect(result.current.pending).toBe(false)
    await act(async () => void (await result.current.call(() => {})))
    unmount()
    expect(told.mock.calls.map(([locked]) => locked)).toEqual([true, false, true, false])
  })

  test("useFlow ignores a step asked for from one that is gone", () => {
    const { result } = renderHook(() => useFlow<"a" | "b" | "c">("a"))
    const old = result.current.go
    act(() => old("b"))
    act(() => old("c"))
    expect(result.current).toMatchObject({ step: "b", moved: true })
  })

  test("useCountdown waits at 0 until it is started", () => {
    vi.useFakeTimers()
    const { result } = renderHook(() => useCountdown(3, false))
    act(() => vi.advanceTimersByTime(2000))
    expect(result.current[0]).toBe(0)
    act(() => result.current[1]())
    expect(result.current[0]).toBe(3)
    act(() => vi.advanceTimersByTime(3000))
    expect(result.current[0]).toBe(0)
  })
})
