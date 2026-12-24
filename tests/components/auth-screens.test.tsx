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

afterEach(() => {
  vi.useRealTimers()
  cleanup()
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
    fireEvent.change(passwordOf(flow), { target: { value: "a good long password 1A!" } })
    fireEvent.submit(passwordOf(flow).form!)
    expect(onLogIn).toHaveBeenCalledOnce()
    fireEvent.click(screen.getAllByRole("button", { name: flow.leave })[0])
    expect(onStepChange).toHaveBeenCalledOnce()
    await act(async () => answer())
    expect(onStepChange).toHaveBeenCalledOnce()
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

describe("the hooks", () => {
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
