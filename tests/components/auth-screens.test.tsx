import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test, vi } from "vitest";

import { CheckEmailScreen } from "@/components/screens/check-email-screen";
import { EmailSignInScreen } from "@/components/screens/email-sign-in-screen";
import { ForgotPasswordScreen } from "@/components/screens/forgot-password-screen";
import { SignInScreen } from "@/components/screens/sign-in-screen";
import { SignUpScreen } from "@/components/screens/sign-up-screen";
import { SplitSignInScreen } from "@/components/screens/split-sign-in-screen";

/* jsdom has no layout, and the code field asks what is under it. */
document.elementFromPoint ??= () => null;

const ok = async () => {};
const SCREENS: [string, (go: (href: string) => void) => React.ReactNode][] = [
  ["Check your email", (go) => <CheckEmailScreen onNavigate={go} />],
  ["Email first", (go) => <EmailSignInScreen onSend={ok} onVerify={ok} onNavigate={go} />],
  ["Forgot password", (go) => <ForgotPasswordScreen onSend={ok} onNavigate={go} />],
  ["Sign in", (go) => <SignInScreen onSignIn={ok} onNavigate={go} />],
  ["Sign up", (go) => <SignUpScreen onSignUp={ok} onNavigate={go} />],
  ["Split sign in", (go) => <SplitSignInScreen onSignIn={ok} onNavigate={go} />],
];

test.each(SCREENS)("%s makes nothing up, has one title and uses the router", async (_, view) => {
  const user = userEvent.setup();
  const go = vi.fn();
  const { container } = render(view(go));
  expect(container.textContent).not.toMatch(/Acme|jo@|New in/);
  expect(container.querySelector("aside")).toBeNull();
  expect(screen.getAllByRole("heading")).toHaveLength(1);
  await user.click(screen.getByRole("link", { name: "Help" }));
  await user.click(screen.getByRole("link", { name: "Terms" }));
  expect(go.mock.calls).toEqual([["/help"], ["/terms"]]);
});

test("the focus follows the step, there and back", async () => {
  const user = userEvent.setup();
  render(<ForgotPasswordScreen onSend={ok} defaultEmail="ana@example.com" />);
  await user.click(screen.getByRole("button", { name: "Send the link" }));
  const sent = await screen.findByRole("heading", { name: "Check your email" });
  expect(document.activeElement).toBe(sent);
  await user.click(screen.getByRole("button", { name: "Use another email" }));
  expect(document.activeElement).toBe(screen.getByRole("heading", { name: "Forgot your password?" }));
  expect(screen.getByLabelText<HTMLInputElement>("Email").value).toBe("ana@example.com");
});

test("a code step with no way to send another does not offer it", async () => {
  const user = userEvent.setup();
  const onDone = vi.fn();
  render(<SignInScreen onSignIn={ok} onVerify={ok} onDone={onDone} />);
  await user.type(screen.getByLabelText("Email"), "ana@example.com");
  await user.type(screen.getByLabelText("Password"), "secret{Enter}");
  const code = await screen.findByRole("textbox", { name: "6 digit code" });
  expect(document.activeElement).toBe(code);
  expect(screen.queryByRole("button", { name: /Send/ })).toBeNull();
  await user.type(code, "123456");
  await waitFor(() => expect(onDone).toHaveBeenCalledOnce());
});

const nothingWrong = async () => ({ error: "" });
const WAYS_IN: [string, (done: () => void) => React.ReactNode][] = [
  ["Sign in", (done) => <SignInScreen onSignIn={nothingWrong} onDone={done} />],
  ["Sign up", (done) => <SignUpScreen onSignUp={nothingWrong} onDone={done} />],
  ["Split sign in", (done) => <SplitSignInScreen onSignIn={nothingWrong} onDone={done} />],
];

test.each(WAYS_IN)("%s goes on after an answer with an empty error", async (_, view) => {
  const user = userEvent.setup();
  const done = vi.fn();
  const { container } = render(view(done));
  for (const input of container.querySelectorAll("input")) await user.type(input, input.type === "email" ? "ana@example.com" : "long enough 1");
  await user.keyboard("{Enter}");
  await waitFor(() => expect(done).toHaveBeenCalledOnce());
});

test.each<[string, React.ReactNode]>([
  ["Email first", <EmailSignInScreen key="e" onSend={nothingWrong} onVerify={ok} />],
  ["Forgot password", <ForgotPasswordScreen key="f" onSend={nothingWrong} />],
])("%s shows the next step after an answer with an empty error", async (_, view) => {
  const user = userEvent.setup();
  const { container } = render(view);
  await user.type(container.querySelector("input")!, "ana@example.com{Enter}");
  expect(await screen.findByRole("heading", { level: 1, name: /Check your email/ })).toBeTruthy();
});

const REFUSED = (async () => ({ data: null, error: { message: "row level security" } })) as never;

test.each<[string, (done: () => void) => React.ReactNode]>([
  ["sign in", (done) => <SignInScreen onSignIn={REFUSED} onDone={done} />],
  ["split sign in", (done) => <SplitSignInScreen onSignIn={REFUSED} onDone={done} />],
  ["sign up", (done) => <SignUpScreen onSignUp={REFUSED} onDone={done} />],
])("an error that is an object keeps you on the %s screen", async (_, screenOf) => {
  const user = userEvent.setup();
  const done = vi.fn();
  const { container } = render(screenOf(done));
  for (const input of container.querySelectorAll("input")) await user.type(input, input.type === "email" ? "ana@example.com" : "long enough 1");
  await user.keyboard("{Enter}");
  expect((await screen.findByRole("alert")).textContent).toMatch(/again/i);
  expect(done).not.toHaveBeenCalled();
});

test.each<[string, React.ReactNode]>([
  ["email sign in", <EmailSignInScreen key="a" onSend={REFUSED} onVerify={ok} />],
  ["forgot password", <ForgotPasswordScreen key="b" onSend={REFUSED} />],
])("an error that is an object keeps you on the first step of %s", async (_, node) => {
  const user = userEvent.setup();
  const { container } = render(node);
  await user.type(container.querySelector("input")!, "ana@example.com{Enter}");
  expect((await screen.findByRole("alert")).textContent).toMatch(/again/i);
  expect(screen.queryByRole("heading", { name: /Check your email/ })).toBeNull();
});

test("signing up goes on when the save answers null", async () => {
  const user = userEvent.setup();
  const done = vi.fn();
  const { container } = render(<SignUpScreen onSignUp={(async () => null) as never} onDone={done} />);
  for (const input of container.querySelectorAll("input")) await user.type(input, input.type === "email" ? "ana@example.com" : "long enough 1");
  await user.keyboard("{Enter}");
  await waitFor(() => expect(done).toHaveBeenCalledOnce());
});
