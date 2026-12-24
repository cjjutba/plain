import { act, cleanup, render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import type { ComponentProps } from "react"
import { afterEach, expect, test, vi } from "vitest"

import { AuthScreen } from "@/components/screens/auth-screen"

/* input-otp asks where the pointer is, and jsdom can't say. */
document.elementFromPoint ??= () => null

const settled = () => act(() => new Promise<void>((done) => setTimeout(done, 40)))

async function show(props: Partial<ComponentProps<typeof AuthScreen>> = {}) {
  render(<AuthScreen onSendCode={() => {}} onCheckCode={() => {}} onSignUp={() => {}} onPassword={() => {}} onNewPassword={() => {}} {...props} />)
  await settled()
  return userEvent.setup()
}

const USES = [
  { id: "team", label: "With a team", tag: "Pro" },
  { id: "me", label: "On my own" },
]

const email = () => screen.getByLabelText<HTMLInputElement>("Email")
const password = () => screen.getByLabelText<HTMLInputElement>(/password$/i, { selector: "input" })
const code = () => screen.getByLabelText("6 digit code")
const press = (name: string) => screen.getAllByRole("button", { name })[0]

afterEach(async () => {
  cleanup()
  await settled()
  window.history.pushState(null, "")
})

test("a sign in needs an email, then a code, and then it is done", async () => {
  const onSendCode = vi.fn()
  const onCheckCode = vi.fn()
  const onDone = vi.fn()
  const user = await show({ onSendCode, onCheckCode, onDone })
  await user.click(press("Continue with email"))
  expect(screen.getByRole("alert").textContent).toBe("Enter your email.")
  expect(document.activeElement).toBe(email())
  await user.type(email(), "ada{Enter}")
  expect(screen.getByRole("alert").textContent).toBe("That email is not complete.")
  expect(onSendCode).not.toHaveBeenCalled()
  await user.type(email(), "@example.com{Enter}")
  await settled()
  expect(onSendCode).toHaveBeenCalledWith("ada@example.com", "sign-in")
  await user.type(code(), "123456")
  await settled()
  expect(onCheckCode).toHaveBeenCalledWith("123456", "ada@example.com", "sign-in")
  expect(onDone).toHaveBeenCalledOnce()
})

test("a wrong password says why, and a right one is sent once", async () => {
  const answers = ["Wrong.", { error: "Locked out." }]
  const onPassword = vi.fn(async () => {
    const answer = answers.shift()
    if (onPassword.mock.calls.length === 3) throw new Error("down")
    return answer
  })
  const onDone = vi.fn()
  const user = await show({ onPassword, onDone, defaultEmail: "ada@example.com" })
  await user.click(press("Use a password"))
  expect(document.activeElement).toBe(password())
  await user.keyboard("{Enter}")
  expect(screen.getByRole("alert").textContent).toBe("Enter your password.")
  await user.type(password(), "a password")
  for (const message of ["Wrong.", "Locked out.", "Something went wrong. Try again."]) {
    await user.keyboard("{Enter}")
    await waitFor(() => expect(screen.getByRole("alert").textContent).toBe(message))
    expect(document.activeElement).toBe(password())
  }
  await user.keyboard("{Enter}{Enter}")
  await settled()
  expect(onPassword).toHaveBeenCalledTimes(4)
  expect(onDone).toHaveBeenCalledOnce()
})

test("a sign up passes on what it asked, and Back keeps the answers", async () => {
  const onSignUp = vi.fn()
  const onCheckCode = vi.fn()
  const onDone = vi.fn()
  const user = await show({ onSignUp, onCheckCode, onDone, uses: USES })
  await user.click(press("Sign up"))
  expect(document.activeElement).toBe(screen.getByRole("heading", { name: "Create your account" }))
  expect(screen.getByRole("radio", { name: /With a team/ }).getAttribute("aria-checked")).toBe("true")
  await user.click(press("Continue"))
  expect(screen.getByRole("alert").textContent).toBe("Give it a name. You can change it later.")
  expect(document.activeElement).toBe(screen.getByLabelText("Workspace name"))
  await user.click(screen.getByText("On my own"))
  await user.type(screen.getByLabelText("Workspace name"), " Acme {Enter}")
  await user.click(press("Back"))
  expect(screen.getByRole("radio", { name: /On my own/ }).getAttribute("aria-checked")).toBe("true")
  expect(screen.getByLabelText<HTMLInputElement>("Workspace name").value).toBe("Acme")
  await user.click(press("Continue"))
  await user.type(email(), "ada@example.com{Enter}")
  await settled()
  expect(onSignUp).toHaveBeenCalledWith({ email: "ada@example.com", name: "Acme", use: "me" })
  await user.type(code(), "123456")
  await settled()
  expect(onCheckCode).toHaveBeenCalledWith("123456", "ada@example.com", "sign-up")
  expect(onDone).toHaveBeenCalledOnce()
})

test("a provider gets the account on a sign up, and only there", async () => {
  const onProvider = vi.fn(() => "No.")
  const user = await show({ onProvider })
  await user.click(press("Continue with Google"))
  expect(onProvider).toHaveBeenLastCalledWith("google")
  await user.click(press("Sign up"))
  await user.type(screen.getByLabelText("Workspace name"), "Acme{Enter}")
  await user.click(press("Continue with GitHub"))
  expect(onProvider).toHaveBeenLastCalledWith("github", { name: "Acme", use: undefined })
})

test("a reset goes from the email to a code to a new password, and never back to the code", async () => {
  const onStepChange = vi.fn()
  const onSendCode = vi.fn()
  const onNewPassword = vi.fn()
  const user = await show({ onStepChange, onSendCode, onNewPassword, defaultEmail: "ada@example.com", defaultStep: "password" })
  await user.click(press("Forgot your password?"))
  await user.keyboard("{Enter}")
  await settled()
  expect(onSendCode).toHaveBeenCalledWith("ada@example.com", "reset")
  await user.type(code(), "123456")
  await settled()
  await act(async () => window.history.back())
  await settled()
  expect(screen.queryByLabelText("6 digit code")).toBeNull()
  await user.type(password(), "short{Enter}")
  expect(screen.getByRole("alert").textContent).toBe("Use at least 12 characters.")
  await user.type(password(), " but longer{Enter}")
  await settled()
  expect(onNewPassword).toHaveBeenCalledWith("short but longer", "ada@example.com")
  expect(document.activeElement).toBe(screen.getByRole("heading", { name: "Password changed" }))
  /* A step can be told twice, when the browser went to another entry under it. */
  expect([...new Set(onStepChange.mock.calls.map(([step]) => step))]).toEqual(["reset", "code", "new-password", "changed"])
})

test("the browser's Back goes one step back with the email in it", async () => {
  const user = await show()
  await user.type(email(), "ada@example.com")
  await user.click(press("Use a password"))
  await settled()
  await act(async () => window.history.back())
  await settled()
  expect(screen.getByRole("heading", { name: "Sign in" })).toBeTruthy()
  expect(email().value).toBe("ada@example.com")
})

test("a late answer to a reset does not change what the code of a sign up is for", async () => {
  let answer = () => {}
  const onCheckCode = vi.fn()
  const user = await show({ onCheckCode, onSendCode: () => new Promise<void>((done) => (answer = done)), defaultStep: "reset", defaultEmail: "ada@example.com" })
  await user.click(press("Send code"))
  await user.click(press("Back to sign in"))
  await user.click(press("Sign up"))
  await user.type(screen.getByLabelText("Workspace name"), "Acme{Enter}")
  await user.click(press("Continue with email"))
  await settled()
  await act(async () => answer())
  await user.type(code(), "123456")
  await settled()
  expect(onCheckCode).toHaveBeenCalledWith("123456", "ada@example.com", "sign-up")
})

test("what has no callback is not drawn", async () => {
  await show({ onSignUp: undefined, onPassword: undefined, defaultStep: "sign-up" })
  expect(screen.getByRole("heading", { name: "Sign in" })).toBeTruthy()
  expect(screen.queryByRole("button", { name: "Sign up" })).toBeNull()
  expect(screen.queryByRole("button", { name: "Use a password" })).toBeNull()
  expect(screen.queryByRole("button", { name: /Google/ })).toBeNull()
  cleanup()
  await show({ onNewPassword: undefined, defaultStep: "password" })
  expect(screen.queryByRole("button", { name: "Forgot your password?" })).toBeNull()
})

test("a provider locks the form, and one that fails gives it back", async () => {
  let answer: (message?: string) => void = () => {}
  const user = await show({ onProvider: () => new Promise((done) => (answer = done)) })
  await user.click(press("Continue with Google"))
  expect((press("Continue with email") as HTMLButtonElement).disabled).toBe(true)
  await act(async () => answer("Google did not answer."))
  expect(screen.getByRole("alert").textContent).toBe("Google did not answer.")
  expect((press("Continue with email") as HTMLButtonElement).disabled).toBe(false)
})

test("a step with nothing to call is never the first one", async () => {
  for (const [defaultStep, props] of [
    ["password", { onPassword: undefined }],
    ["reset", { onNewPassword: undefined }],
    ["new-password", { onNewPassword: undefined }],
    ["changed", { onNewPassword: undefined }],
    ["code", { onNewPassword: undefined, defaultReason: "reset" }],
  ] as const) {
    await show({ defaultStep, ...props })
    expect(screen.getByRole("heading", { name: "Sign in" })).toBeTruthy()
    cleanup()
  }
  await show({ defaultStep: "join" })
  expect(screen.getByRole("heading", { name: "Create your account" })).toBeTruthy()
  cleanup()
  await show({ defaultStep: "join", defaultAccount: { name: "Acme" } })
  expect(screen.getByText("Acme")).toBeTruthy()
})

test("an account is made once, and coming back from its code only sends another code", async () => {
  let answer = () => {}
  const onSignUp = vi.fn(() => new Promise<void>((done) => (answer = done)))
  const onSendCode = vi.fn()
  const user = await show({ onSignUp, onSendCode, defaultStep: "join", defaultAccount: { name: "Acme" }, defaultEmail: "ada@example.com" })
  await user.click(press("Continue with email"))
  await user.click(press("Back"))
  await act(async () => answer())
  await user.click(press("Continue"))
  await user.click(press("Continue with email"))
  await settled()
  expect(code()).toBeTruthy()
  expect(onSignUp).toHaveBeenCalledOnce()
  expect(onSendCode).not.toHaveBeenCalled()
  await user.click(press("Use another email"))
  await user.click(press("Continue with email"))
  await settled()
  expect(code()).toBeTruthy()
  expect(onSignUp).toHaveBeenCalledOnce()
  expect(onSendCode).toHaveBeenCalledWith("ada@example.com", "sign-up")
})

test("uses that come later still have the first one picked", async () => {
  const onSignUp = vi.fn()
  const props = { onSendCode: () => {}, onCheckCode: () => {}, onSignUp, defaultStep: "sign-up" as const }
  const { rerender } = render(<AuthScreen {...props} />)
  await settled()
  rerender(<AuthScreen {...props} uses={USES} />)
  const user = userEvent.setup()
  expect(screen.getByRole("radio", { name: /With a team/ }).getAttribute("aria-checked")).toBe("true")
  await user.type(screen.getByLabelText("Workspace name"), "Acme{Enter}")
  await user.type(email(), "ada@example.com{Enter}")
  await settled()
  expect(onSignUp).toHaveBeenCalledWith({ email: "ada@example.com", name: "Acme", use: "team" })
})
