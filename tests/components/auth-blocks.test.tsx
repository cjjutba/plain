import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test, vi } from "vitest";

import { CheckEmail } from "@/components/blocks/check-email";
import { EmailSignIn } from "@/components/blocks/email-sign-in";
import { ForgotPassword } from "@/components/blocks/forgot-password";
import { SignIn } from "@/components/blocks/sign-in";
import { SignUp } from "@/components/blocks/sign-up";
import { VerifyCode } from "@/components/blocks/verify-code";

afterEach(() => vi.useRealTimers());

const FORMS: [string, (send: () => Promise<void>, go: (href: string) => void) => React.ReactNode, link: string, href: string][] = [
  ["Sign in", (send, go) => <SignIn onSignIn={send} onNavigate={go} defaultEmail="ana@example.com" />, "Forgot it?", "/forgot-password"],
  ["Create account", (send, go) => <SignUp onSignUp={send} onNavigate={go} defaultValues={{ name: "Ana", email: "ana@example.com" }} />, "Sign in", "/sign-in"],
  ["Continue", (send, go) => <EmailSignIn onEmail={send} onNavigate={go} defaultEmail="ana@example.com" />, "Create an account", "/sign-up"],
  ["Send the link", (send, go) => <ForgotPassword onSend={send} onNavigate={go} defaultEmail="ana@example.com" />, "Back to sign in", "/sign-in"],
];

test.each(FORMS)("%s sends once, never in the address, and its links use the router", async (button, form, link, href) => {
  const user = userEvent.setup();
  const [send, go] = [vi.fn().mockResolvedValue(undefined), vi.fn()];
  const { container } = render(form(send, go));
  expect(container.textContent).not.toMatch(/Acme|jo@/);
  expect(container.querySelector("form")?.method).toBe("post");
  expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  const password = container.querySelector<HTMLInputElement>("[name=password]");
  if (password) await user.type(password, "long enough");
  await user.click(screen.getByRole("button", { name: button }));
  await waitFor(() => expect(send).toHaveBeenCalledOnce());
  fireEvent.submit(container.querySelector("form")!);
  await act(async () => {});
  expect(send).toHaveBeenCalledOnce();
  await user.click(screen.getByRole("link", { name: link }));
  expect(go).toHaveBeenCalledWith(href);
});

test("a wrong password can be tried again, from the password", async () => {
  const user = userEvent.setup();
  render(<SignIn onSignIn={async () => ({ error: "They don't match." })} defaultEmail="ana@example.com" />);
  await user.type(screen.getByLabelText("Password"), "nope{Enter}");
  await screen.findByText("They don't match.");
  expect(document.activeElement).toBe(screen.getByLabelText("Password"));
  expect(screen.getByRole<HTMLButtonElement>("button", { name: "Sign in" }).disabled).toBe(false);
});

test("the form unlocks when a provider page never came", async () => {
  vi.useFakeTimers();
  render(<SignIn onSignIn={() => {}} onProvider={async () => {}} />);
  const button = screen.getByRole<HTMLButtonElement>("button", { name: "Sign in" });
  await act(async () => fireEvent.click(screen.getByRole("button", { name: "Continue with Google" })));
  expect(button.disabled).toBe(true);
  await act(async () => vi.advanceTimersByTime(11_000));
  expect(button.disabled).toBe(false);
});

test("nothing offers to send again when nothing can", () => {
  render(<VerifyCode onVerify={() => {}} />);
  render(<CheckEmail />);
  expect(screen.queryByRole("button")).toBeNull();
  expect(document.body.textContent).not.toMatch(/@/);
});

test("the countdown is right after the tab slept, and a new code is announced", async () => {
  vi.useFakeTimers();
  const onResend = vi.fn().mockResolvedValue(undefined);
  render(<VerifyCode onVerify={() => {}} onResend={onResend} wait={30} length={4} />);
  expect(screen.getByText("Send again in 30s")).toBeTruthy();
  act(() => {
    vi.setSystemTime(Date.now() + 40_000);
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await act(async () => fireEvent.click(screen.getByRole("button", { name: "Send a new code" })));
  expect(onResend).toHaveBeenCalledOnce();
  expect(screen.getByText("A new code is on its way. Use the newest one.")).toBeTruthy();
  expect(screen.getByText("Send again in 30s")).toBeTruthy();
  expect(screen.getByRole("textbox", { name: "4 digit code" })).toBeTruthy();
});
