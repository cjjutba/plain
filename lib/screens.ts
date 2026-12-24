/*
 * Every screen, in one place, the way lib/blocks.ts holds the blocks. The
 * sidebar, the screens grid, the search, the screen pages, the markdown and
 * the MCP server all read from here, in this order.
 *
 * The file that ships is components/screens/<name>.tsx. Its live demo is in
 * components/docs/screen-demos/, and /view/<name> shows it on its own.
 */
import type { Prop } from "@/lib/catalog";
import type { Mode } from "@/lib/look";

export type ScreenCategory = "auth" | "onboarding" | "workspace" | "ai" | "settings" | "status";

/* In the order someone meets them in an app. */
export const SCREEN_CATEGORIES: { id: ScreenCategory; label: string; text: string }[] = [
  { id: "auth", label: "Auth", text: "Signing in, signing up and getting back in." },
  { id: "onboarding", label: "Onboarding", text: "From a new account to a workspace that is ready." },
  { id: "workspace", label: "Workspace", text: "Where the work happens every day." },
  { id: "ai", label: "AI", text: "Asking an agent and reading its answer." },
  { id: "settings", label: "Settings and billing", text: "The account, the team and the plan." },
  { id: "status", label: "Status", text: "When there is nothing to show, or something went wrong." },
];

export type Screen = {
  /** Registry name, file name and URL slug. It ends in -screen, so it never clashes with a block. */
  name: string;
  title: string;
  category: ScreenCategory;
  description: string;
  usage: string;
  /** What it does and what is left to you. */
  notes: string[];
  props: Prop[];
  /** Height of the preview, in pixels. */
  height: number;
  /** For a screen with a look of its own: the mode the product it was studied from is in. Its preview starts there. */
  mode?: Mode;
  /** The product it was studied from, where to see that, and what was read. */
  source?: { name: string; href: string; text: string };
};

/** Follows every source, on the page and in the markdown. */
export const NOT_THEIRS = "This screen is not made or approved by them, and it ships with none of their brand.";

const NAVIGATE: Prop = ["onNavigate", "(href: string) => void", "", "Called on a link click, in place of the browser's own navigation."];
const SEARCH: Prop = ["onSearch", "() => void", "", "Shows the Search item in the sidebar and runs when it is pressed."];
const SHELL: Prop = ["shell", "ShellOptions", "", "The user, the workspaces, the nav, the counts and the rest of App shell, for a screen on its own. Not needed inside an AppFrame."];
const ONE_SHELL = "The sidebar comes from App shell. Put its AppFrame in your layout, with the user, the workspaces and your nav, and the screen draws only its page inside it. The App shell page shows how. On its own, the screen draws the sidebar too, and takes the same options as shell.";

export const SCREENS: Screen[] = [
  {
    name: "auth-screen",
    title: "Auth",
    category: "auth",
    description: "The whole way in, in Plain's own look: the email first with no password, a sign up that asks what it is for, a code by email and a way back in for people with a password.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { AuthScreen } from "@/components/screens/auth-screen"

async function post(url: string, body: object, problem: string) {
  const response = await fetch(url, { method: "POST", body: JSON.stringify(body) })
  if (!response.ok) return problem
}

export function SignInPage() {
  const router = useRouter()

  return (
    <AuthScreen
      appName="Acme"
      termsHref="/terms"
      privacyHref="/privacy"
      uses={[
        { id: "team", label: "Work with a team", tag: "Pro" },
        { id: "personal", label: "Something of my own", tag: "Free" },
      ]}
      onSendCode={(email, reason) => post("/api/send-code", { email, reason }, "The code was not sent. Try again.")}
      onCheckCode={(code, email, reason) => post("/api/check-code", { code, email, reason }, "That code is wrong or too old.")}
      onSignUp={(details) => post("/api/sign-up", details, "The account was not made. Try again.")}
      onPassword={(details) => post("/api/sign-in", details, "The email or the password is wrong.")}
      onNewPassword={(password, email) => post("/api/new-password", { password, email }, "The password was not changed. Try again.")}
      onProvider={(provider, account) => {
        window.location.assign(\`/api/sign-in/\${provider}?\${new URLSearchParams({ ...account })}\`)
        /* It never answers, because the provider's page takes over. */
        return new Promise(() => {})
      }}
      onDone={() => router.push("/overview")}
    />
  )
}`,
    notes: [
      "It has no look of its own. The main button is ink, and links, the chosen answer and focus take your accent, so it matches the pages behind it.",
      "Signing in is an open page, and signing up is one wide card. One install has all eight steps, with their errors and waits.",
      "On your sign up page, set defaultStep to sign-up.",
      "Only onSendCode and onCheckCode are needed. Without onPassword there are no passwords, without onNewPassword no reset, without onSignUp no sign up, and without onProvider no provider buttons.",
      "Your server does the checking. Before it saves a new password, it has to know that the code for that email was right, so keep that in a session and never trust the email alone.",
      "Answer the same way for an email with no account, on a sign in and on a reset.",
      "The sign up saves nothing until the email is sent. onSignUp and onProvider get what the first page asked.",
      "A new password needs 12 characters. Change that at the top of the file.",
      "Onboarding is the screen for what comes after a sign up.",
    ],
    props: [
      ["onSendCode", "(email: string, reason: AuthReason) => Promise<string | { error: string } | void>", "", "Email a code. The reason is sign-in, sign-up or reset. For a sign-up it is only called for another one."],
      ["onCheckCode", "(code: string, email: string, reason: AuthReason) => Promise<string | { error: string } | void>", "", "Check the six digits. Return nothing when they are right, or the message to show."],
      ["onSignUp", "(details: { email: string; name: string; use?: string }) => Promise<string | { error: string } | void>", "", "Make the account and email the code. Without it there is no way to sign up."],
      ["onPassword", "(details: { email: string; password: string }) => Promise<string | { error: string } | void>", "", "Check an email and a password. Without it there is no password step."],
      ["onNewPassword", "(password: string, email: string) => Promise<string | { error: string } | void>", "", "Save the new password, after the code for a reset. Without it there is no reset."],
      ["onProvider", "(provider: Provider, account?: AuthAccount) => Promise<string | { error: string } | void>", "", "Called with the one that was pressed, and on a sign up with the name and the use. Without it the buttons are hidden. If it opens the provider's own page, go there and never answer: an answer runs onDone."],
      ["providers", "Provider[]", "[\"google\", \"github\", \"passkey\"]", "Which buttons, in order: google, apple, microsoft, github, gitlab, bitbucket, chatgpt, passkey, sso and email."],
      ["uses", "AuthUse[]", "[]", "What an account can be for: { id, label, tag }. The first is picked at the start. Without them the sign up asks only for the name."],
      ["signUpTitle", "string", "\"Create your account\"", "The title of the first page of the sign up."],
      ["useLabel", "string", "\"What is it for?\"", "Over the uses."],
      ["nameLabel", "string", "\"Workspace name\"", "Over the name. Say \"Your name\" in an app for one person."],
      ["onDone", "() => void", "", "Signed in. Go to the app. If they come back with the Back button, the flow starts on its first step."],
      ["defaultStep", "AuthStep", "\"sign-in\"", "Where it starts: sign-in, password, sign-up, join, code, reset, new-password or changed. A step whose callback is missing starts on sign-in."],
      ["defaultEmail", "string", "", "Fills in the email. Pass it when it starts on code or new-password."],
      ["defaultAccount", "AuthAccount", "", "The answers of the first page of the sign up: { name, use }. To start on join it needs a name, or it starts on sign-up."],
      ["defaultReason", "AuthReason", "\"sign-in\"", "What the code is for, when it starts on the code."],
      ["onStepChange", "(step: AuthStep) => void", "", "Called with each new step, to keep the address in step or to count them."],
      ["history", "boolean", "true", "Lets the browser's Back and Forward go through the steps, on the same address. To put the step in the address, replace it in onStepChange and don't push. Turn this off for a flow in a dialog."],
      ["appName", "string", "", "The name in the title."],
      ["logo", "ReactNode", "", "Your mark, at the top left."],
      ["homeHref", "string", "\"/\"", "Where the mark goes."],
      ["termsHref, privacyHref", "string", "", "Links at the bottom, and in the line under the sign up."],
    ],
    height: 760,
    source: {
      name: "Vercel's login and sign up",
      href: "https://vercel.com/login",
      text: "The layout and the order of the parts follow it, from captures of December 2026. The look is Plain's. The password, the reset and the words are ours.",
    },
  },
  {
    name: "pill-auth-screen",
    title: "Pill auth",
    category: "auth",
    description: "The whole way in, one question at a time: log in, sign up, a code by email, the profile and a new password. Studied from OpenAI.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { PillAuthScreen } from "@/components/screens/pill-auth-screen"

async function post(url: string, body: object, problem: string) {
  const response = await fetch(url, { method: "POST", body: JSON.stringify(body) })
  if (!response.ok) return problem
}

export function LogInPage() {
  const router = useRouter()

  return (
    <PillAuthScreen
      appName="Acme"
      onLogIn={(details) => post("/api/log-in", details, "Incorrect email address or password")}
      onSignUp={(details) => post("/api/sign-up", details, "The account was not made. Try again.")}
      onSendCode={(email, reason) => post("/api/send-code", { email, reason }, "The code could not be sent. Try again.")}
      onCheckCode={(code, email, reason) => post("/api/check-code", { code, email, reason }, "That code is wrong or too old.")}
      onNewPassword={(password, email) => post("/api/new-password", { password, email }, "The password was not changed. Try again.")}
      onProfile={(profile) => post("/api/profile", profile, "That was not saved. Try again.")}
      onProvider={(provider) => post("/api/log-in/provider", { provider }, "That did not work. Try again.")}
      onDone={() => router.push("/overview")}
    />
  )
}`,
    notes: [
      "One install has all nine steps, with their errors and waits. Use it on your sign up page too, with defaultStep set to sign-up.",
      "It has a look of its own, set at the top of the file: colours for light and dark, and the font. It changes nothing outside this screen.",
      "The font is Figtree, from a package that comes with the install. The product it was studied from uses a font that is not free to use.",
      "Your server does the checking. Before it saves a new password, it has to know that the code for that email was right, so keep that in a session and never trust the email alone.",
      "Answer the same way for an email with no account, on a login and on a reset.",
      "Leave onProfile out and a sign up ends after the code. Leave onProvider out to hide the provider buttons.",
      "A password needs 12 characters. Change that, the length of the code and the wait before another email at the top of the file.",
    ],
    props: [
      ["onLogIn", "(details: { email: string; password: string }) => Promise<string | { error: string } | void>", "", "Return nothing when it worked, or the message to show."],
      ["onSignUp", "(details: { email: string; password: string }) => Promise<string | { error: string } | void>", "", "Make the account and email the code."],
      ["onSendCode", "(email: string, reason: CodeReason) => Promise<string | { error: string } | void>", "", "Email a code. The reason is log-in, sign-up or reset."],
      ["onCheckCode", "(code: string, email: string, reason: CodeReason) => Promise<string | { error: string } | void>", "", "Check the code."],
      ["onNewPassword", "(password: string, email: string) => Promise<string | { error: string } | void>", "", "Save the new password, after the code for a reset."],
      ["onProfile", "(profile: { name: string; birthday: string }) => Promise<string | { error: string } | void>", "", "Save the name and the birthday. Without it there is no profile step."],
      ["onProvider", "(provider: Provider) => Promise<string | { error: string } | void>", "", "Called with the one that was pressed. Without it the buttons are hidden. If it opens the provider's own page, go there and never answer: an answer runs onDone."],
      ["providers", "Provider[]", "[\"google\", \"apple\", \"microsoft\"]", "Which buttons, in order: google, apple, microsoft, github, gitlab, bitbucket, chatgpt, passkey, sso and email."],
      ["onDone", "() => void", "", "Signed in. Go to the app. If they come back with the Back button, the flow starts on its first step."],
      ["defaultStep", "PillAuthStep", "\"log-in\"", "Where it starts: log-in, password, sign-up, create-password, code, profile, reset, new-password or changed."],
      ["defaultEmail", "string", "", "Fills in the email. Pass it when it starts after the first step."],
      ["defaultReason", "CodeReason", "", "What the code is for, when it starts on the code."],
      ["onStepChange", "(step: PillAuthStep) => void", "", "Called with each new step, to keep the address in step or to count them."],
      ["history", "boolean", "true", "Lets the browser's Back and Forward go through the steps, on the same address. To put the step in the address, replace it in onStepChange and don't push. Turn this off for a flow in a dialog."],
      ["appName", "string", "\"Plain\"", "The name in the bar and in the text."],
      ["logo", "ReactNode", "", "Your mark, before the name."],
      ["homeHref, termsHref, privacyHref", "string", "a path of that name", "Where the links go."],
    ],
    height: 880,
    mode: "light",
    source: {
      name: "OpenAI Platform's login and sign up",
      href: "https://platform.openai.com/login",
      text: "The order of the steps, the sizes, the spacing and the light colours follow it, read in December 2026. The dark colours are ours.",
    },
  },
  {
    name: "grid-auth-screen",
    title: "Grid auth",
    category: "auth",
    description: "Sign in for a developer tool: password, SSO and code hosts on one page, sign up, and a new password by link. Studied from Render.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { GridAuthScreen } from "@/components/screens/grid-auth-screen"

async function post(url: string, body: object, problem: string) {
  const response = await fetch(url, { method: "POST", body: JSON.stringify(body) })
  if (!response.ok) return problem
}

export function SignInPage() {
  const router = useRouter()

  return (
    <GridAuthScreen
      appName="Acme"
      onSignIn={(details) => post("/api/sign-in", details, "That email and password don't match")}
      onSignUp={(details) => post("/api/sign-up", details, "The account was not made. Try again.")}
      onSendLink={(email, reason) => post("/api/send-link", { email, reason }, "The email could not be sent. Try again.")}
      onNewPassword={(password) => post("/api/new-password", { password }, "The password was not changed. Try again.")}
      onSso={(email) => post("/api/sso", { email }, "No company sign in is set up for that email")}
      onProvider={(provider) => post("/api/sign-in/provider", { provider }, "That did not work. Try again.")}
      onDone={() => router.push("/overview")}
    />
  )
}`,
    notes: [
      "One install has all seven steps, with their errors and waits. Use it on your sign up page too, with defaultStep set to sign-up.",
      "The link for a new password opens a page of yours. Render the same screen there with defaultStep set to new-password, and check the token from the link on your server before you save anything.",
      "It has a look of its own, set at the top of the file: colours for light and dark, square corners, and the font. It changes nothing outside this screen.",
      "The font is Inter Tight, from a package that comes with the install. The product it was studied from uses a font that is not free to use.",
      "The three steps after an email is sent are ours: check your email, the new password, and the note that it changed. The product's own could not be seen without an account.",
      "SSO asks for a work email and then leaves for the company's own page. Leave onSso out to hide it, and onProvider out to hide every button.",
      "The grid is drawn by the code, with no image. It shows from 1024px, so it never sits behind the form.",
      "Answer the same way for a wrong email and a wrong password, and for a reset for an email with no account.",
    ],
    props: [
      ["onSignIn", "(details: { email: string; password: string }) => Promise<string | { error: string } | void>", "", "Return nothing when it worked, or the message to show."],
      ["onSignUp", "(details: { email: string; password: string }) => Promise<string | { error: string } | void>", "", "Make the account and email a link that confirms the address."],
      ["onSendLink", "(email: string, reason: LinkReason) => Promise<string | { error: string } | void>", "", "Email a link. The reason is sign-up or reset. It also runs when they ask for it again."],
      ["onNewPassword", "(password: string) => Promise<string | { error: string } | void>", "", "Save the new password."],
      ["onSso", "(email: string) => Promise<string | { error: string } | void>", "", "Send them to their company's own sign in page. Without it there is no SSO."],
      ["onProvider", "(provider: Provider) => Promise<string | { error: string } | void>", "", "Called with the one that was pressed. Without it the buttons are hidden. If it opens the provider's own page, go there and never answer: an answer runs onDone."],
      ["providers", "Provider[]", "[\"github\", \"google\", \"sso\"]", "Which buttons, in order. With three or more they sit three in a row, and two in a row on sign up when only two are left."],
      ["moreProviders", "Provider[]", "[\"gitlab\", \"bitbucket\"]", "The ones behind More options. Pass an empty list to leave that out."],
      ["onDone", "() => void", "", "Signed in. Go to the app. If they come back with the Back button, the flow starts on its first step."],
      ["defaultStep", "GridAuthStep", "\"sign-in\"", "Where it starts: sign-in, sso, sign-up, reset, sent, new-password or changed."],
      ["defaultEmail", "string", "", "Fills in the email."],
      ["defaultReason", "LinkReason", "\"reset\"", "What the link is for, when it starts on sent."],
      ["onStepChange", "(step: GridAuthStep) => void", "", "Called with each new step, to keep the address in step or to count them."],
      ["history", "boolean", "true", "Lets the browser's Back and Forward go through the steps, on the same address. To put the step in the address, replace it in onStepChange and don't push. Turn this off for a flow in a dialog."],
      ["appName", "string", "\"Plain\"", "The name in the titles, and above them when there is no logo."],
      ["logo", "ReactNode", "", "Your mark, 32px, above the title."],
      ["supportEmail", "string", "", "Shown on the reset step, for someone who has lost their email too."],
      ["homeHref, termsHref, privacyHref", "string", "a path of that name", "Where the links go."],
    ],
    height: 900,
    mode: "dark",
    source: {
      name: "Render's sign in, sign up and reset pages",
      href: "https://dashboard.render.com/login",
      text: "The sizes, the spacing, the colours in light and dark, and the first four steps follow the live pages, read in December 2026. The words, the drawing of the grid and the last three steps are ours.",
    },
  },
  {
    name: "panel-auth-screen",
    title: "Panel auth",
    category: "auth",
    description: "Sign up and log in beside a dark panel with moving slides: email first, SSO, a password with rules, and a new password by link. Studied from Typeform.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { PanelAuthScreen } from "@/components/screens/panel-auth-screen"

async function post(url: string, body: object, problem: string) {
  const response = await fetch(url, { method: "POST", body: JSON.stringify(body) })
  if (!response.ok) return problem
}

export function LogInPage() {
  const router = useRouter()

  return (
    <PanelAuthScreen
      appName="Acme"
      contactHref="/contact"
      onLogIn={(details) => post("/api/log-in", details, "That email and password don't match")}
      onSignUp={(details) => post("/api/sign-up", details, "The account was not made. Try again.")}
      onSendLink={(email, reason) => post("/api/send-link", { email, reason }, "The email could not be sent. Try again.")}
      onNewPassword={(password) => post("/api/new-password", { password }, "The password was not changed. Try again.")}
      onSso={(email) => post("/api/sso", { email }, "No company login is set up for that email")}
      onProvider={(provider) => post("/api/log-in/provider", { provider }, "That did not work. Try again.")}
      onDone={() => router.push("/overview")}
    />
  )
}`,
    notes: [
      "One install has all nine steps, with their errors and waits. Use it on your sign up page too, with defaultStep set to sign-up.",
      "Pass slides to show your own product. art is any element, and it fills a box of 492 by 230. The three drawings that come with it are code, with no images.",
      "The slides move every five seconds. They wait under the pointer, stop with the button, and never start for someone who asked for less motion. Below 1024px the panel is gone.",
      "It has a look of its own, set at the top of the file: colours for light and dark, and round corners. It changes nothing outside this screen. The font is the one of the device, so there is nothing to load.",
      "The link for a new password opens a page of yours. Render the same screen there with defaultStep set to new-password, and check the token from the link on your server before you save anything.",
      "The rules for a password are a list at the top of the file. Your server has to check them too.",
      "The switches on the sign up start off. onSignUp gets the ids of the ones that were turned on. Write your own in choices.",
      "Going on from the email checks nothing, so nobody can use it to find out who has an account. Answer the same way for a wrong email and a wrong password.",
      "panelFooter is for the logos of real customers. Leave it out until you have them.",
    ],
    props: [
      ["onLogIn", "(details: { email: string; password: string }) => Promise<string | { error: string } | void>", "", "Return nothing when it worked, or the message to show."],
      ["onSignUp", "(details: { email: string; password: string; choices: string[] }) => Promise<string | { error: string } | void>", "", "Make the account and email a link that confirms the address."],
      ["onSendLink", "(email: string, reason: LinkReason) => Promise<string | { error: string } | void>", "", "Email a link. The reason is sign-up or reset. It also runs when they ask for it again."],
      ["onNewPassword", "(password: string) => Promise<string | { error: string } | void>", "", "Save the new password."],
      ["onSso", "(email: string) => Promise<string | { error: string } | void>", "", "Send them to their company's own login page. Without it there is no SSO."],
      ["onProvider", "(provider: Provider) => Promise<string | { error: string } | void>", "", "Called with the one that was pressed. Without it the buttons are hidden, and a sign up starts on the form. If it opens the provider's own page, go there and never answer: an answer runs onDone."],
      ["providers", "Provider[]", "[\"google\", \"microsoft\"]", "Which buttons, in order."],
      ["onDone", "() => void", "", "Logged in. Go to the app. If they come back with the Back button, the flow starts on its first step."],
      ["slides", "Slide[]", "three drawings", "label, title and art for each slide in the panel."],
      ["panelTitle", "string", "a sample line", "Over the slides, on the login."],
      ["panelFooter", "ReactNode", "", "Under the slides, on the sign up."],
      ["tagline, signUpTitle", "string", "a sample line", "Under the title of the login, and the title of the sign up."],
      ["choices", "Choice[]", "two samples", "id and label for each switch behind See options. Pass an empty list to leave them out."],
      ["languages", "{ value: string; label: string }[]", "", "Shows the language menu."],
      ["language, onLanguageChange", "string, (language: string) => void", "", "The language that is picked, and what to do with a new one."],
      ["defaultStep", "PanelAuthStep", "\"log-in\"", "Where it starts: log-in, password, sso, sign-up, sign-up-email, sent, reset, new-password or changed."],
      ["defaultEmail", "string", "", "Fills in the email. Pass it when it starts on password, sent or new-password."],
      ["defaultReason", "LinkReason", "\"reset\"", "What the link is for, when it starts on sent."],
      ["onStepChange", "(step: PanelAuthStep) => void", "", "Called with each new step, to keep the address in step or to count them."],
      ["history", "boolean", "true", "Lets the browser's Back and Forward go through the steps, on the same address. To put the step in the address, replace it in onStepChange and don't push. Turn this off for a flow in a dialog."],
      ["appName", "string", "\"Plain\"", "The name at the top."],
      ["logo", "ReactNode", "", "Your mark, before the name."],
      ["contactHref", "string", "", "Shows Have a question? at the top, with a link."],
      ["homeHref, termsHref, privacyHref", "string", "a path of that name", "Where the links go."],
    ],
    height: 900,
    mode: "light",
    source: {
      name: "Typeform's login, SSO and sign up pages",
      href: "https://admin.typeform.com/login",
      text: "The layout, the sizes, the spacing, the light colours and the first steps follow the live pages, read in December 2026. The words, the drawings in the slides, the dark colours and the steps after an email are ours.",
    },
  },
  {
    name: "wave-auth-screen",
    title: "Wave auth",
    category: "auth",
    description: "Sign in over a slow ribbon of colour: password, a code from an app or a text, SSO, a passkey, sign up and a password reset. Studied from Stripe.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { WaveAuthScreen } from "@/components/screens/wave-auth-screen"

async function post(url: string, body: object, problem: string) {
  const response = await fetch(url, { method: "POST", body: JSON.stringify(body) })
  if (!response.ok) return problem
}

export function LogInPage() {
  const router = useRouter()

  return (
    <WaveAuthScreen
      appName="Acme"
      onLogIn={async (details) => {
        const response = await fetch("/api/log-in", { method: "POST", body: JSON.stringify(details) })
        if (!response.ok) return "Incorrect email or password."
        if ((await response.json()).twoStep) return { twoStep: true }
      }}
      onCode={(details) => post("/api/log-in/code", details, "That code is wrong.")}
      onSendCode={() => post("/api/log-in/text", {}, "The text could not be sent. Try again.")}
      onSignUp={(account) => post("/api/sign-up", account, "The account was not made. Try again.")}
      onSendLink={(email, reason, backupEmail) => post("/api/send-link", { email, reason, backupEmail }, "The email could not be sent. Try again.")}
      onNewPassword={(password) => post("/api/new-password", { password }, "The password was not changed. Try again.")}
      onSso={(email) => post("/api/sso", { email }, "No company login is set up for that email.")}
      onProvider={(provider) => post("/api/log-in/provider", { provider }, "That did not work. Try again.")}
      onDone={() => router.push("/overview")}
    />
  )
}`,
    notes: [
      "One install has all thirteen steps, with their errors and waits. Use it on your sign up page too, with defaultStep set to sign-up.",
      "onLogIn answers { twoStep: true } to ask for a code. The code goes off by itself on the sixth digit.",
      "The ribbon is drawn with WebGL by code in the file, with no library and no image. A still drawing of the same shape shows until it has drawn and where there is no WebGL. It stops when the tab is hidden, holds one frame for less motion, and is left out below 500px.",
      "Change the ribbon's shape in CURVES and its colours in SHEETS, at the lower half of the file. The rest of the look is at the top, for light and dark. It changes nothing outside this screen.",
      "It uses Hanken Grotesk, which installs with the screen.",
      "The link for a new password opens a page of yours. Render the same screen there with defaultStep set to new-password, and check the token from the link on your server before you save anything.",
      "Answer the same way for a wrong email and a wrong password. The screen after a reset never says whether there is an account.",
      "Check the length of a password on your server too.",
      "The lines beside the sign up form are samples. Write what is true of your product.",
    ],
    props: [
      ["onLogIn", "(details: { email: string; password: string; remember: boolean }) => Promise<string | { error: string } | { twoStep: true } | void>", "", "Return nothing when it worked, the message to show, or { twoStep: true } to ask for a code."],
      ["onCode", "(details: { code: string; method: CodeMethod }) => Promise<string | { error: string } | void>", "", "Check the second step. The method is app, text or backup."],
      ["onSendCode", "() => Promise<string | { error: string } | void>", "", "Text a code. Without it there is no text message way."],
      ["onSignUp", "(account: NewAccount) => Promise<string | { error: string } | void>", "", "email, name, password, country and updates. Make the account and email a link that confirms the address."],
      ["onSendLink", "(email: string, reason: LinkReason, backupEmail?: string) => Promise<string | { error: string } | void>", "", "Email a link. The reason is verify or reset. It also runs when they ask for it again."],
      ["onNewPassword", "(password: string) => Promise<string | { error: string } | void>", "", "Save the new password."],
      ["onSso", "(email: string) => Promise<string | { error: string } | void>", "", "Send them to their company's own login page. Without it there is no SSO."],
      ["onProvider", "(provider: Provider) => Promise<string | { error: string } | void>", "", "Google or the passkey. Without it they are hidden. If it opens the provider's own page, go there and never answer: an answer runs onDone."],
      ["onDone", "() => void", "", "Signed in. Go to the app. If they come back with the Back button, the flow starts on its first step."],
      ["providers", "Provider[]", "[\"google\", \"passkey\", \"sso\"]", "Which buttons, in order."],
      ["countries", "string[]", "eight samples", "The country menu on the sign up."],
      ["benefits", "Benefit[]", "three samples", "title and text beside the sign up form on a wide window."],
      ["mailHref", "string", "", "Shows Open your mail after a sign up."],
      ["defaultStep", "WaveAuthStep", "\"log-in\"", "Where it starts: log-in, sso, code, another-way, text-code, backup-code, sign-up, verify, verified, reset, sent, new-password or changed."],
      ["defaultEmail", "string", "", "Fills in the email. Pass it when it starts on verify, verified, sent or new-password."],
      ["onStepChange", "(step: WaveAuthStep) => void", "", "Called with each new step."],
      ["history", "boolean", "true", "Lets the browser's Back and Forward go through the steps, on the same address. To put the step in the address, replace it in onStepChange and don't push. Turn this off for a flow in a dialog."],
      ["appName", "string", "\"Plain\"", "The name at the top."],
      ["logo", "ReactNode", "", "Your mark, before the name."],
      ["homeHref, termsHref, privacyHref", "string", "\"/\", \"/terms\", \"/privacy\"", "Where the links go."],
      ["className", "string", "", "On the outer element."],
    ],
    height: 900,
    mode: "light",
    source: {
      name: "Stripe's dashboard login, reset and register pages",
      href: "https://dashboard.stripe.com/login",
      text: "The layout, sizes, spacing, light colours, the SSO swap and the motion of the ribbon follow the live login, reset and register pages, read signed out in December 2026. The steps after a password or an email were not reached on the live pages. The words, the ribbon's code, the dark colours and those later steps are ours.",
    },
  },
  {
    name: "sky-auth-screen",
    title: "Sky auth",
    category: "auth",
    description: "Log in and sign up on a sky blue page with a cream card, buttons that sink when pressed and code comments that type in the corner. Studied from PostHog.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { SkyAuthScreen } from "@/components/screens/sky-auth-screen"

async function post(url: string, body: object, problem: string) {
  const response = await fetch(url, { method: "POST", body: JSON.stringify(body) })
  if (!response.ok) return problem
}

export function LogInPage() {
  const router = useRouter()

  return (
    <SkyAuthScreen
      appName="Acme"
      supportHref="/contact"
      onLogIn={(details) => post("/api/log-in", details, "That email and password don't match")}
      onSignUp={(details) => post("/api/sign-up", details, "The account was not made. Try again.")}
      onSendLink={(email, reason) => post("/api/send-link", { email, reason }, "The email could not be sent. Try again.")}
      onNewPassword={(password) => post("/api/new-password", { password }, "The password was not changed. Try again.")}
      onCode={(code) => post("/api/two-step", { code }, "That code is not right")}
      onSso={(email) => post("/api/sso", { email }, "No company login is set up for that email")}
      onProvider={(provider) => post("/api/log-in/provider", { provider }, "That did not work. Try again.")}
      onDone={() => router.push("/overview")}
    />
  )
}`,
    notes: [
      "One install has all twelve steps, with their errors and waits. Use it on your sign up page too, with defaultStep set to sign-up.",
      "On the login and the sign up, Continue opens the password field in the same card. It opens for every email, so nobody can use it to find out who has an account. Answer the same way for a wrong email and a wrong password.",
      "onLogIn can answer { twoStep: true } to ask for a code from an authenticator app. Pass onCode with it.",
      "The comments in the corner are yours to write: two short lines for any step, in comments. They type once when the step changes, are hidden below 576px, and show at once for someone who asked for less motion.",
      "The data region menu starts with the United States and the European Union, each with two lines behind what is this. Pass your own regions, or an empty list to leave it out.",
      "It has a look of its own, set at the top of the file: a blue sky, a cream card and an orange button, in light and dark. It changes nothing outside this screen. The type is Inter, and the comments use the mono font of the device.",
      "The link for a new password opens a page of yours. Render the same screen there with defaultStep set to new-password, and check the token from the link on your server before you save anything.",
      "A password needs 8 characters. Your server has to check that too.",
    ],
    props: [
      ["onLogIn", "(details: { email: string; password: string; region?: string }) => Promise<string | { error: string } | { twoStep: true } | void>", "", "Return nothing when it worked, the message to show, or { twoStep: true } to ask for a code."],
      ["onSignUp", "(details: { email: string; password: string; region?: string }) => Promise<string | { error: string } | void>", "", "Make the account and email a link that confirms the address."],
      ["onSendLink", "(email: string, reason: LinkReason) => Promise<string | { error: string } | void>", "", "Email a link. The reason is verify or reset. It also runs when they ask for it again."],
      ["onNewPassword", "(password: string) => Promise<string | { error: string } | void>", "", "Save the new password."],
      ["onCode", "(code: string) => Promise<string | { error: string } | void>", "", "Check the six digits from their authenticator app."],
      ["onSso", "(email: string) => Promise<string | { error: string } | void>", "", "Send them to their company's own login page. Without it there is no SSO."],
      ["onProvider", "(provider: Provider) => Promise<string | { error: string } | void>", "", "Called with the logo that was pressed, or passkey. Without it the logos and the passkey are hidden. If it opens the provider's own page, go there and never answer: an answer runs onDone."],
      ["onDone", "() => void", "", "Logged in. Go to the app. If they come back with the Back button, the flow starts on its first step."],
      ["providers", "Provider[]", "[\"google\", \"github\", \"gitlab\", \"sso\", \"passkey\"]", "Which buttons, in order. The passkey is left off the sign up."],
      ["regions", "Region[]", "US and EU", "value, label, flag and points for each place data is kept. Pass an empty list to leave the menu out."],
      ["region, onRegionChange", "string, (region: string) => void", "", "The region that is picked, and what to do with a new one."],
      ["comments", "Partial<Record<SkyAuthStep, [string, string]>>", "our own", "Your two lines for any step."],
      ["defaultStep", "SkyAuthStep", "\"log-in\"", "Where it starts: log-in, password, two-step, sso, sign-up, sign-up-password, verify, reset, reset-sent, new-password, changed or done."],
      ["defaultEmail", "string", "", "Fills in the email. Pass it when it starts on a step after the email."],
      ["onStepChange", "(step: SkyAuthStep) => void", "", "Called with each new step, to keep the address in step or to count them."],
      ["history", "boolean", "true", "Lets the browser's Back and Forward go through the steps, on the same address. To put the step in the address, replace it in onStepChange and don't push. Turn this off for a flow in a dialog."],
      ["appName", "string", "\"Plain\"", "The name over the card and in the title."],
      ["logo", "ReactNode", "", "Your mark, before the name."],
      ["supportHref", "string", "", "Shows Can't log in? under the login, with a link."],
      ["homeHref, termsHref, privacyHref", "string", "a path of that name", "Where the links go."],
      ["className", "string", "", "Added to the outer element."],
    ],
    height: 900,
    mode: "light",
    source: {
      name: "PostHog's login, sign up and reset pages",
      href: "https://us.posthog.com/login",
      text: "The layout, the sizes, the light colours, the typing comments, the pressed buttons and the first steps follow the live pages, read signed out in December 2026. The words, the dark colours and the steps after an account exists or an email is sent are ours.",
    },
  },
  {
    name: "gallery-auth-screen",
    title: "Gallery auth",
    category: "auth",
    description: "Log in and sign up beside a wall of pictures that folds and opens again at each step: one question at a time, interests, and a new password by link. Studied from Cosmos.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { GalleryAuthScreen } from "@/components/screens/gallery-auth-screen"

async function post(url: string, body: object, problem: string) {
  const response = await fetch(url, { method: "POST", body: JSON.stringify(body) })
  if (!response.ok) return problem
}

export function LogInPage() {
  const router = useRouter()

  return (
    <GalleryAuthScreen
      appName="Acme"
      onLogIn={(details) => post("/api/log-in", details, "That email and password don't match")}
      onSignUp={(details) => post("/api/sign-up", details, "The account was not made. Try again.")}
      onProfile={(profile) => post("/api/profile", profile, "That was not saved. Try again.")}
      onSendLink={(email) => post("/api/send-link", { email }, "The email could not be sent. Try again.")}
      onNewPassword={(password) => post("/api/new-password", { password }, "The password was not changed. Try again.")}
      onDone={() => router.push("/overview")}
    />
  )
}`,
    notes: [
      "One install has all eleven steps, with their errors and waits. Use it on your sign up page too, with defaultStep set to sign-up.",
      "Pass images to show your own pictures. Each one is a src or any element as art, with alt, width and height. Pass captions for a line under each set. The eight that come with it are drawn in code.",
      "The pictures stay still until the sign up moves a step. Then they fold into a pile and open as the next set. With less motion asked for, they change at once. Below 1024px they are gone.",
      "It has a look of its own, set at the top of the file: colours for light and dark, round corners and Geist. It changes nothing outside this screen.",
      "The link for a new password opens a page of yours. Render the same screen there with defaultStep set to new-password, and check the token from the link on your server before you save anything.",
      "onSignUp gets the email and password, then onProfile gets the name, age and interests. Check them again on your server.",
      "Forgot password says the same thing whether or not there is an account. Answer the same way for a wrong email and a wrong password.",
    ],
    props: [
      ["onLogIn", "(details: { email: string; password: string }) => Promise<string | { error: string } | void>", "", "Return nothing when it worked, or the message to show."],
      ["onSignUp", "(details: { email: string; password: string }) => Promise<string | { error: string } | void>", "", "Make the account."],
      ["onProfile", "(profile: { name: string; age: number; interests: string[] }) => Promise<string | { error: string } | void>", "", "Save the answers to the three questions."],
      ["onSendLink", "(email: string) => Promise<string | { error: string } | void>", "", "Email a reset link. It also runs when they ask for it again."],
      ["onNewPassword", "(password: string) => Promise<string | { error: string } | void>", "", "Save the new password."],
      ["onDone", "() => void", "", "Logged in, or signed up. Go to the app. If they come back with the Back button, the flow starts on its first step."],
      ["images", "GalleryImage[]", "eight drawings", "src or art, alt, width and height for each picture."],
      ["captions", "string[]", "a line for each set", "Under the pictures, in order. Empty when you pass your own images."],
      ["interests", "InterestGroup[]", "four groups", "title and options for each group in the last question."],
      ["minInterests", "number", "3", "How many they pick before they can go on."],
      ["minAge", "number", "13", "The youngest age that can sign up."],
      ["defaultStep", "GalleryAuthStep", "\"log-in\"", "Where it starts: log-in, sign-up, create-password, name, age, interests, done, reset, sent, new-password or changed."],
      ["defaultEmail", "string", "", "Fills in the email. Pass it when it starts on create-password, sent or new-password."],
      ["onStepChange", "(step: GalleryAuthStep) => void", "", "Called with each new step, to keep the address in step or to count them."],
      ["history", "boolean", "true", "Lets the browser's Back and Forward go through the steps, on the same address. To put the step in the address, replace it in onStepChange and don't push. Turn this off for a flow in a dialog."],
      ["appName", "string", "\"Plain\"", "The name at the bottom."],
      ["logo", "ReactNode", "a ring", "Your mark, at the top. In the sign up a ring that fills takes its place."],
      ["contactHref", "string", "", "Shows Need help? under the reset, with a link."],
      ["homeHref, termsHref, privacyHref", "string", "a path of that name", "Where the links go."],
    ],
    height: 900,
    mode: "light",
    source: {
      name: "Cosmos' login, sign up and password reset pages",
      href: "https://www.cosmos.so/login",
      text: "The layout, the sizes, the light colours, the first steps and the way the pictures fold and open follow the live pages, read in December 2026. The words, the pictures, the floating labels, the dark colours, the phone layout and every step after the password are ours.",
    },
  },
  {
    name: "circuit-auth-screen",
    title: "Circuit auth",
    category: "auth",
    description: "A small card on a page where light runs along faint traces: email first, then a password, a code or a passkey, sign up and a password reset. Studied from Clerk.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { CircuitAuthScreen } from "@/components/screens/circuit-auth-screen"

async function post(url: string, body: object, problem: string) {
  const response = await fetch(url, { method: "POST", body: JSON.stringify(body) })
  if (!response.ok) return problem
}

export function LogInPage() {
  const router = useRouter()

  return (
    <CircuitAuthScreen
      appName="Acme"
      onLogIn={(details) => post("/api/log-in", details, "That email and password don't match")}
      onSignUp={(details) => post("/api/sign-up", details, "The account was not made. Try again.")}
      onSendCode={(email, reason) => post("/api/send-code", { email, reason }, "The code could not be sent. Try again.")}
      onCode={(details) => post("/api/check-code", details, "That code is wrong")}
      onNewPassword={(details) => post("/api/new-password", details, "The password was not changed. Try again.")}
      onProvider={(provider) => post("/api/log-in/provider", { provider }, "That did not work. Try again.")}
      onDone={() => router.push("/overview")}
    />
  )
}`,
    notes: [
      "One install has all eleven steps, with their errors and waits. Use it on your sign up page too, with defaultStep set to sign-up.",
      "Pass onPasskey to show the passkey link. Your function asks the browser for the passkey and checks it on your server.",
      "The code has six digits, sends itself when the last one is typed, and can be sent again after 30 seconds.",
      "The light on the traces is drawn on canvases. It stops when the tab is hidden or the lines are off screen, and there is none for someone who asked for less motion.",
      "Pass highlights to say what your own product does beside the sign up. They change every seven seconds, wait under the pointer and stop with the button. Pass an empty list to leave them out.",
      "It has a look of its own, set at the top of the file, for light and dark. It changes nothing outside this screen. The font is Geist, installed with it.",
      "The first step checks only that the email looks like one, so nobody can use it to find out who has an account. Answer the same way for a wrong email and a wrong password.",
      "Your server has to check the password rule too, and end other sessions when signOutOthers is true.",
    ],
    props: [
      ["onLogIn", "(details: { email: string; password: string }) => Promise<string | { error: string } | void>", "", "Return nothing when it worked, or the message to show."],
      ["onSignUp", "(details: { email: string; password: string }) => Promise<string | { error: string } | void>", "", "Make the account and email a code."],
      ["onSendCode", "(email: string, reason: CodeReason) => Promise<string | { error: string } | void>", "", "Email a code. The reason is log-in, sign-up or reset. It also runs when they ask for it again."],
      ["onCode", "(details: { email: string; code: string; reason: CodeReason }) => Promise<string | { error: string } | void>", "", "Check the code."],
      ["onNewPassword", "(details: { password: string; signOutOthers: boolean }) => Promise<string | { error: string } | void>", "", "Save the new password."],
      ["onPasskey", "() => Promise<string | { error: string } | void>", "", "Ask the browser for a passkey. Without it there is no passkey."],
      ["onProvider", "(provider: Provider) => Promise<string | { error: string } | void>", "", "Called with the one that was pressed. Without it the buttons are hidden. If it opens the provider's own page, go there and never answer: an answer runs onDone."],
      ["providers", "Provider[]", "[\"microsoft\", \"gitlab\", \"github\", \"google\"]", "Which buttons, in order."],
      ["onDone", "() => void", "", "Signed in. Go to the app. If they come back with the Back button, the flow starts on its first step."],
      ["highlights", "Highlight[]", "three samples", "icon, title, label and detail for each one beside the sign up."],
      ["defaultStep", "CircuitAuthStep", "\"log-in\"", "Where it starts: log-in, password, methods, code, passkey, sign-up, verify, forgot, reset-code, new-password or changed."],
      ["defaultEmail", "string", "", "Fills in the email. Pass it when it starts on a step after the email."],
      ["onStepChange", "(step: CircuitAuthStep) => void", "", "Called with each new step, to keep the address in step or to count them."],
      ["history", "boolean", "true", "Lets the browser's Back and Forward go through the steps, on the same address. To put the step in the address, replace it in onStepChange and don't push. Turn this off for a flow in a dialog."],
      ["appName", "string", "\"Plain\"", "The name at the top."],
      ["logo", "ReactNode", "", "Your mark, 20px, beside the name."],
      ["homeHref, supportHref, termsHref, privacyHref", "string", "a path of that name", "Where the links go."],
      ["className", "string", "", "Added to the outer element."],
    ],
    height: 900,
    mode: "dark",
    source: {
      name: "Clerk's dashboard sign in and sign up pages",
      href: "https://dashboard.clerk.com/sign-in",
      text: "The layout, the sizes, the colours, the first step, the sign up form and the motion follow the live pages, read signed out in December 2026. The words, the drawing of the lines and light, the highlights beside the sign up and the steps after an email are ours.",
    },
  },
  {
    name: "lattice-auth-screen",
    title: "Lattice auth",
    category: "auth",
    description: "Log in and sign up beside a column of woven strings and moving tiles: password, SSO, a code from an email, and a new password by link. Studied from Greptile.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { LatticeAuthScreen } from "@/components/screens/lattice-auth-screen"

async function post(url: string, body: object, problem: string) {
  const response = await fetch(url, { method: "POST", body: JSON.stringify(body) })
  if (!response.ok) return problem
}

export function LogInPage() {
  const router = useRouter()

  return (
    <LatticeAuthScreen
      appName="Acme"
      onLogIn={(details) => post("/api/log-in", details, "That email and password don't match")}
      onSignUp={(details) => post("/api/sign-up", details, "The account was not made. Try again.")}
      onVerify={(code) => post("/api/verify", { code }, "That code is wrong or too old")}
      onResendCode={(email) => post("/api/send-code", { email }, "The email could not be sent. Try again.")}
      onSendLink={(email) => post("/api/send-link", { email }, "The email could not be sent. Try again.")}
      onNewPassword={(password) => post("/api/new-password", { password }, "The password was not changed. Try again.")}
      onSso={(email) => post("/api/sso", { email }, "No company login is set up for that email")}
      onProvider={(provider) => post("/api/log-in/provider", { provider }, "That did not work. Try again.")}
      onDone={() => router.push("/overview")}
    />
  )
}`,
    notes: [
      "One install has all eight steps, with their errors and waits. Use it on your sign up page too, with defaultStep set to sign-up.",
      "The panel is drawn on a canvas by the file itself, with no images and no library. It stops when the tab is hidden or the panel is off screen, holds still for someone who asked for less motion, and is gone below 1024px.",
      "It has a look of its own, set at the top of the file: colours for light and dark, the colours of the strings and tiles, and Anybody and DM Sans. It changes nothing outside this screen.",
      "The link for a new password opens a page of yours. Render the same screen there with defaultStep set to new-password, and check the token from the link on your server before you save anything.",
      "The rules for a password are a list at the top of the file. Your server has to check them too.",
      "The reset never says whether there is an account. Answer the same way for a wrong email and a wrong password.",
    ],
    props: [
      ["onLogIn", "(details: { email: string; password: string }) => Promise<string | { error: string } | void>", "", "Return nothing when it worked, or the message to show."],
      ["onSignUp", "(details: { email: string; password: string }) => Promise<string | { error: string } | void>", "", "Make the account and email a code that confirms the address."],
      ["onVerify", "(code: string) => Promise<string | { error: string } | void>", "", "Check the code from that email."],
      ["onResendCode", "(email: string) => Promise<string | { error: string } | void>", "", "Email a new code."],
      ["onSendLink", "(email: string) => Promise<string | { error: string } | void>", "", "Email a link to set a new password."],
      ["onNewPassword", "(password: string) => Promise<string | { error: string } | void>", "", "Save the new password."],
      ["onSso", "(email: string) => Promise<string | { error: string } | void>", "", "Send them to their company's own sign in page. Leave out to hide SSO."],
      ["onProvider", "(provider: Provider) => Promise<string | { error: string } | void>", "", "Leave out to hide the provider buttons. If it opens the provider's own page, go there and never answer: an answer runs onDone."],
      ["onDone", "() => void", "", "Signed in. Go to the app. If they come back with the Back button, the flow starts on its first step."],
      ["appName", "string", '"Plain"', "Your name, on the sign up button and the last step."],
      ["logo", "React.ReactNode", "", "Your mark, above the title. Size it in em: it is 48px, and 32px on a phone."],
      ["providers", "Provider[]", '["github", "gitlab", "chatgpt", "google"]', "The buttons under the form, in order. SSO is added after them."],
      ["defaultStep", "LatticeAuthStep", '"log-in"', "Where it starts."],
      ["defaultEmail", "string", '""', "Fills the email in."],
      ["onStepChange", "(step: LatticeAuthStep) => void", "", "Called with each new step."],
      ["history", "boolean", "true", "Lets the browser's Back and Forward go through the steps, on the same address. To put the step in the address, replace it in onStepChange and don't push. Turn this off for a flow in a dialog."],
      ["caption", "string | null", '"The woven\\nsystem"', "Two short lines beside the strings. null leaves them out."],
      ["homeHref", "string", '"/"', "Where the mark goes."],
      ["termsHref", "string", '"/terms"', "Your terms."],
      ["privacyHref", "string", '"/privacy"', "Your privacy policy."],
      ["className", "string", "", "For the outer element."],
    ],
    height: 900,
    mode: "dark",
    source: {
      name: "Greptile",
      href: "https://app.greptile.com/login",
      text: "Its layout, sizes, colours and motion were read from the public login, sign up, SSO and forgot password pages in December 2026. The strings, the tiles, the words, the light mode and the steps after an email was sent are ours.",
    },
  },
  {
    name: "dialog-auth-screen",
    title: "Dialog auth",
    category: "auth",
    description:
      "Log in, sign up and first set up in a rounded card over your app, blurred and dimmed, then plain cards for the password, second step, codes and reset. Studied from Heidi.",
    usage:
      "Use it for a product people keep open all day, where the way in should feel like part of the app. Pass your own app through backdrop, or keep the drawing. Start it on \"sign-up\" from your sign up page.",
    notes: [
      "Every callback returns nothing when it worked, or a message to show.",
      "Return { verify: [\"app\", \"email\"] } from onPassword to ask for a second step.",
      "The login and the reset never say whether an account exists. Your server has to do the same.",
      "backdrop is hidden from screen readers and cannot be focused. Pass a still picture of your app, not live data.",
      "Passwords need 8 characters and codes are 6 digits. Check both on your server too.",
    ],
    props: [
      ["onEmail", "(email) => Promise<string | { error: string } | void>", "", "Runs before the password step."],
      ["onPassword", "({ email, password }) => Promise<string | { error: string } | { verify } | void>", "", "Checks the email and password. Required."],
      ["onSendCode", '(email, "email" | "sms") => Promise<string | { error: string } | void>', "", "Sends a second step code. Required."],
      ["onSecondStep", "(code, method) => Promise<string | { error: string } | void>", "", "Checks the second step code. Required."],
      ["onSignUp", "(details) => Promise<string | { error: string } | void>", "", "Keeps the name, email and country and emails a code. Required."],
      ["onVerify", "(email, code) => Promise<string | { error: string } | void>", "", "Checks the code for a new email. Required."],
      ["onSetPassword", "(password) => Promise<string | { error: string } | void>", "", "Saves the first password. Required."],
      ["onProfile", "(profile) => Promise<string | { error: string } | void>", "", "Saves the set up answers. Required."],
      ["onSendReset", "(email) => Promise<string | { error: string } | void>", "", "Emails a reset code. Required."],
      ["onCheckReset", "(email, code) => Promise<string | { error: string } | void>", "", "Checks the reset code. Required."],
      ["onNewPassword", "(password) => Promise<string | { error: string } | { verify } | void>", "", "Saves the new password. Required."],
      ["onProvider", "(provider) => Promise<string | { error: string } | void>", "", "Starts a provider sign in. Leave out to hide the buttons. If it opens the provider's own page, go there and never answer: an answer runs onDone."],
      ["onDone", "() => void", "", "Signed in. If they come back with the Back button, the flow starts on its first step."],
      ["appName", "string", '"Plain"', "The name in the titles and under the mark."],
      ["logo", "ReactNode", "", "Your mark, drawn at 1em."],
      ["backdrop", "ReactNode", "", "What is behind the card, blurred."],
      ["providers", "Provider[]", '["google", "microsoft", "apple"]', "Buttons on the log in."],
      ["signUpProviders", "Provider[]", '["google"]', "Buttons on the sign up."],
      ["countries", "{ value, label }[]", "", "The country list on sign up."],
      ["fields", "{ value, label }[]", "", "Kinds of work in the set up."],
      ["roles", "{ value, label }[]", "", "Roles in the set up."],
      ["teamSizes", "string[]", "", "Team size choices in the set up."],
      ["defaultStep", "DialogAuthStep", '"log-in"', "Where it starts."],
      ["defaultEmail", "string", '""', "Fills the email."],
      ["defaultMethods", "TwoStep[]", '["app", "email", "sms"]', "The ways offered when it starts on a second step."],
      ["onStepChange", "(step) => void", "", "Called with each new step."],
      ["history", "boolean", "true", "Lets the browser's Back and Forward go through the steps, on the same address. To put the step in the address, replace it in onStepChange and don't push. Turn this off for a flow in a dialog."],
      ["homeHref", "string", '"/"', "Where the mark goes."],
      ["termsHref", "string", '"/terms"', "Terms of use."],
      ["privacyHref", "string", '"/privacy"', "Privacy policy."],
      ["className", "string", "", "Added to the outer element."],
    ],
    height: 760,
    mode: "light",
    source: {
      name: "Heidi",
      href: "https://scribe.heidihealth.com/",
      text: "Read in December 2026. The first page was measured live, signed out: its card, blur, entrance, hover, focus and email error. The log in, long sign up, set up, password, code and reset pages could not be opened signed out, and come from captures of the product. The drawings, words and dark colours are ours.",
    },
  },
  {
    name: "lilac-auth-screen",
    title: "Lilac auth",
    category: "auth",
    description: "Log in and sign up on a quiet lavender page: passkeys, a two step code, backup codes, a new password by link and a workspace to name. Studied from Mercury.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { LilacAuthScreen } from "@/components/screens/lilac-auth-screen"

async function post(url: string, body: object, problem: string) {
  const response = await fetch(url, { method: "POST", body: JSON.stringify(body) })
  if (!response.ok) return problem
}

export function LogInPage() {
  const router = useRouter()

  return (
    <LilacAuthScreen
      appName="Acme"
      onLogIn={async (details) => {
        const response = await fetch("/api/log-in", { method: "POST", body: JSON.stringify(details) })
        if (!response.ok) return "That email and password do not match"
        return { next: "two-factor" }
      }}
      onCode={(code, trust) => post("/api/code", { code, trust }, "That code is wrong")}
      onBackupCode={(code) => post("/api/backup-code", { code }, "That code is wrong")}
      onCheckLink={(reason, trust) => post("/api/check-link", { reason, trust }, "Open the link in the email first")}
      onSendLink={(email, reason) => post("/api/send-link", { email, reason }, "The email could not be sent. Try again.")}
      onNewPassword={(password) => post("/api/new-password", { password }, "The password was not changed. Try again.")}
      onSignUp={(details) => post("/api/sign-up", details, "The account was not made. Try again.")}
      onWorkspace={(details) => post("/api/workspace", details, "That short name is taken")}
      onSetUpCode={(code) => post("/api/two-factor", { code }, "That code is wrong")}
      onDone={() => router.push("/overview")}
    />
  )
}`,
    notes: [
      "One install has all nineteen steps, with their errors and waits. Use it on your sign up page too, with defaultStep set to sign-up.",
      "onLogIn can answer { next: \"two-factor\" }, \"passkey\" or \"verify-device\" to ask for more. Answer nothing to let them in.",
      "Pass onPasskey and onAddPasskey to show the passkey button and the step that offers one. The browser call is yours to make.",
      "setupKey, qr and backupCodes come from your server. The screen makes no secrets and draws no QR code of its own.",
      "The links for a new password and for a new device open pages of yours. Render this screen there with defaultStep set to new-password or verify-device, and check the token on your server first.",
      "Answer the same way for a wrong email and a wrong password, and for a reset with and without an account.",
      "Under 540px the card is gone and the page is white, as on the product.",
      "It has a look of its own, set at the top of the file, with colours for light and dark. It uses Instrument Sans and changes nothing outside this screen.",
    ],
    props: [
      ["onLogIn", "(details: { email: string; password: string }) => Promise<string | { error: string } | { next } | void>", "", "Check the email and password. next is two-factor, passkey or verify-device."],
      ["onCode", "(code: string, trust: boolean) => Promise<string | { error: string } | { next } | void>", "", "The six digits from their app, and the box to trust this device."],
      ["onBackupCode", "(code: string) => Promise<string | { error: string } | { next } | void>", "", "One of the codes they saved."],
      ["onPasskey", "() => Promise<string | { error: string } | void>", "", "Ask the browser for a passkey and check it. Without it passkeys are hidden."],
      ["onCheckLink", "(reason: \"device\" | \"email\", trust: boolean) => Promise<string | { error: string } | void>", "", "They say they opened the link."],
      ["onSendLink", "(email: string, reason: LilacAuthLink) => Promise<string | { error: string } | void>", "", "Email a link. The reason is device, email or reset."],
      ["onNewPassword", "(password: string) => Promise<string | { error: string } | void>", "", "Save the new password."],
      ["onSignUp", "(details: { firstName, lastName, email, password }) => Promise<string | { error: string } | void>", "", "Make the account and email a link that confirms the address."],
      ["onWorkspace", "(details: { company: string; handle: string }) => Promise<string | { error: string } | void>", "", "The company's name and the short name of its workspace."],
      ["onSetUpCode", "(code: string) => Promise<string | { error: string } | void>", "", "Turn two step sign in on with the first code."],
      ["onAddPasskey", "() => Promise<string | { error: string } | void>", "", "Make a passkey. Without it that step is skipped."],
      ["onDone", "() => void", "", "Logged in, or done signing up. Go to the app. If they come back with the Back button, the flow starts on its first step."],
      ["defaultStep", "LilacAuthStep", "\"log-in\"", "Where it starts: log-in, two-factor, backup-code, passkey, verify-device, reset, reset-sent, new-password, password-changed, sign-up, sign-up-password, verify-email, email-verified, company, handle, set-up-code, backup-codes, add-passkey or done."],
      ["defaultEmail", "string", "", "Fills in the email."],
      ["minPassword", "number", "10", "The shortest password a new account takes."],
      ["setupKey", "string", "", "The secret to type into an authenticator app."],
      ["qr", "ReactNode", "", "The QR code of that secret."],
      ["backupCodes", "string[]", "[]", "The single use codes to save."],
      ["onStepChange", "(step: LilacAuthStep) => void", "", "Called with each new step."],
      ["history", "boolean", "true", "Lets the browser's Back and Forward go through the steps, on the same address. To put the step in the address, replace it in onStepChange and don't push. Turn this off for a flow in a dialog."],
      ["appName", "string", "\"Plain\"", "The name of your app."],
      ["logo", "ReactNode", "", "Your mark, about 32px."],
      ["homeHref, passkeyHelpHref, guideHref, helpHref, termsHref, privacyHref", "string", "a path or #", "Where the links go."],
      ["className", "string", "", "Added to the outer element."],
    ],
    height: 900,
    mode: "light",
    source: {
      name: "Mercury's login and reset pages",
      href: "https://app.mercury.com/login",
      text: "The sizes, the spacing, the light colours and the motion of the login and reset pages follow the live pages, read in December 2026. The two step code follows the public files of the login page and was not seen on screen. Sign up and the set up steps were not seen live. The words, the drawings and the dark colours are ours.",
    },
  },
  {
    name: "preview-onboarding-screen",
    title: "Preview onboarding",
    category: "onboarding",
    description: "Set up a workspace in five steps beside a drawing of the app, which zooms to the part being filled in and shows what is typed. Studied from Attio.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { PreviewOnboardingScreen } from "@/components/screens/preview-onboarding-screen"

async function post(url: string, body: object, problem: string) {
  const response = await fetch(url, { method: "POST", body: JSON.stringify(body) })
  if (!response.ok) return { error: problem }
}

export function OnboardingPage({ email }: { email: string }) {
  const router = useRouter()

  return (
    <PreviewOnboardingScreen
      appName="Acme"
      email={email}
      handlePrefix="app.acme.com/"
      onProfile={({ firstName, lastName, updates }) => post("/api/profile", { firstName, lastName, updates }, "Your profile was not saved. Try again.")}
      onCheckHandle={(handle) => post("/api/handle", { handle }, "That handle is taken. Try another one.")}
      onWorkspace={({ company, handle, country }) => post("/api/workspace", { company, handle, country }, "The workspace was not saved. Try again.")}
      onConnect={(provider, sharing) => post("/api/connect", { provider, sharing }, "That account did not connect. Try again.")}
      onInvite={(invites) => post("/api/invites", { invites }, "The invites were not sent. Try again.")}
      onSetup={() => post("/api/workspace/setup", {}, "Your workspace could not be made. Try again.")}
      onTrial={() => post("/api/trial", {}, "The trial did not start. Try again.")}
      onDone={() => router.push("/overview")}
    />
  )
}`,
    notes: [
      "One install has the whole flow: profile, workspace, connected account, what it is for, invites, the wait, the trial and a last page. Each has its errors and waits, and going back keeps the answers.",
      "The drawing is code, with no images. It lifts out the part being filled in: their name at the bottom of the menu, the company at the top, the lists they get, and the people they invite.",
      "At the end the drawing opens to the whole window and its grey bars turn into words while onSetup runs. If onSetup fails, a message and a button to try again take the place of the wait.",
      "On a tablet the drawing is a strip over the form. On a phone it is gone and the form stands alone. The end fills the window on all of them.",
      "A callback may be async. It fails by throwing or by answering { error }, and the message shows on the step with the answers kept.",
      "photo and companyLogo come as files. JSON leaves files out, so send them with FormData or upload them first.",
      "onConnect has to answer once the account is connected, so open the provider's page in a popup. For a full page redirect, come back with defaultStep and defaultAnswers.",
      "Connect Google and Connect Microsoft come from provider-buttons. The logos sit on a small white tile, because their colours are hard to see on blue.",
      "It has a look of its own, set at the top of the file: colours for light and dark, and Inter. It changes nothing outside this screen.",
      "The check of a handle here is only about its letters. Your server has to check it too, and every address that is invited.",
    ],
    props: [
      ["onProfile", "(answers: { firstName: string; lastName: string; photo: File | null; updates: boolean }) => SaveAnswer", "", "Save the first step. photo is a File or null."],
      ["onCheckHandle", "(handle: string) => SaveAnswer", "", "Runs before onWorkspace. Answer { error } when the handle is taken, and it shows under the handle."],
      ["onWorkspace", "(answers: { company: string; companyLogo: File | null; handle: string; country: string; heardFrom: string }) => SaveAnswer", "", "Save the second step."],
      ["onConnect", "(provider: Provider, sharing: string) => SaveAnswer", "", "Connect the account, and answer when that is done. sharing is the id of the choice."],
      ["onCustomize", "(answers: { use: string; work: string; team: string }) => SaveAnswer", "", "Save what they use it for. team is only filled in when they picked Other."],
      ["onInvite", "(invites: Invite[]) => SaveAnswer", "", "Send the invites. Each has an email and a role. It does not run when they skip."],
      ["onSetup", "(answers: PreviewOnboardingAnswers) => SaveAnswer", "", "Make the workspace. The drawing fills in while this runs."],
      ["onTrial", "() => SaveAnswer", "", "Start the trial."],
      ["onDone", "(answers: PreviewOnboardingAnswers) => void", "", "The workspace is ready. Go to the app."],
      ["email", "string", "", "The address of the account. It shows and cannot be changed."],
      ["handlePrefix", "string", "\"app.plain.dev/\"", "Comes before the handle, as the address of the workspace."],
      ["countries", "string[]", "a sample list", "For the billing country."],
      ["providers", "Provider[]", "[\"google\", \"microsoft\"]", "Which accounts can be connected, in order."],
      ["sharing", "Sharing[]", "two choices", "id, title and text for who sees what of a connected inbox. The first one starts chosen."],
      ["uses", "Use[]", "nine samples", "label, work and lists for each thing it can be used for. work is the second question, lists are what the workspace starts with. Other is added at the end."],
      ["roles", "string[]", "[\"Member\", \"Admin\"]", "For the people they invite. The first one is chosen."],
      ["words", "PreviewWords", "sample words", "The words in the drawing: sources for the two pills on the connect step, and the rest in place of the bars at the end."],
      ["plan", "string", "\"Team\"", "The plan the trial is for."],
      ["trialDays", "number", "14", "Pass 0 to leave the trial out."],
      ["defaultStep", "PreviewOnboardingStep", "\"profile\"", "Where it starts: profile, workspace, sync, sync-check, customize, invite, setup, trial or done."],
      ["defaultAnswers", "Partial<PreviewOnboardingAnswers>", "", "Answers you have already. Pass them when it starts on a later step."],
      ["onStepChange", "(step: PreviewOnboardingStep) => void", "", "Called with each new step, to keep the address in step or to count them."],
      ["history", "boolean", "true", "Lets the browser's Back and Forward go through the steps, on the same address. To put the step in the address, replace it in onStepChange and don't push. Turn this off for a flow in a dialog."],
      ["appName", "string", "\"Plain\"", "The name at the top and in the text."],
      ["logo", "ReactNode", "", "Your mark, before the name."],
      ["owner", "string", "appName", "Who owns the product, in the line at the bottom."],
      ["homeHref, privacyHref, termsHref, supportHref, signOutHref", "string", "a path of that name", "Where the links go."],
      ["className", "string", "", "Added to the outer element."],
    ],
    height: 900,
    mode: "light",
    source: {
      name: "Attio's onboarding",
      href: "https://attio.com",
      text: "The steps, the layout, the sizes and the drawing follow captures of its onboarding from 2024, because that part is behind an account. Its public site and sign up page were read live in December 2026 for the type, the dark colours and the times of its moves. The words, the wait, the last page, what the drawing does with a name, a list or an invite, and most of the motion are ours.",
    },
  },
  {
    name: "focus-onboarding-screen",
    title: "Focus onboarding",
    category: "onboarding",
    description: "One centred column and one thing per step: a workspace, a light or dark style that changes the screen, a command menu to try with the real keys, GitHub, invites and updates. Studied from Linear.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { FocusOnboardingScreen } from "@/components/screens/focus-onboarding-screen"

async function post(url: string, body: object, error: string) {
  const response = await fetch(url, { method: "POST", body: JSON.stringify(body) })
  if (!response.ok) return { error }
}

export function WelcomePage({ email }: { email: string }) {
  const router = useRouter()

  return (
    <FocusOnboardingScreen
      appName="Acme"
      email={email}
      urlPrefix="acme.com/"
      onLogOut={() => router.push("/log-out")}
      onWorkspace={(workspace) => post("/api/workspaces", workspace, "That address is taken. Try another one.")}
      onSetUp={(workspace) => post("/api/workspaces/set-up", workspace, "Your workspace is not ready yet.")}
      onThemeChange={(theme) => document.documentElement.classList.toggle("dark", theme === "dark")}
      onConnect={() => post("/api/github", {}, "GitHub was not connected. Try again.")}
      onInvite={(emails) => post("/api/invites", { emails }, "The invites were not sent. Try again.")}
      onUpdates={(ids) => post("/api/updates", { ids }, "That was not saved. Try again.")}
      onDone={() => router.push("/issues")}
    />
  )
}`,
    notes: [
      "One install has all eleven steps, with their errors and waits. It starts where the account exists already, so put it behind your sign up.",
      "Picking a style changes this screen at once and calls onThemeChange. It never touches the html element. Change the mode of your app in that callback. Until they pick, the screen has the mode of your page.",
      "The command menu is the real one from the kit. Command K or Ctrl K opens it, and so does a tap on the keys. Letters filter, the arrow keys move, Enter runs, and Escape clears the text and then closes. Nothing is saved by the actions in it, because there is no issue yet. The one that changes the style works.",
      "The seven dots go back, and forward again as far as they have been. Every answer is kept. The current dot is darker than the ones behind it, and those are darker than the ones ahead.",
      "GitHub sends people away and back. When they return, render the screen with defaultStep set to connect and defaultAnswers with connected set to true.",
      "Leave out onSetUp, onConnect or onInvite and that step is gone, with its dot. The same goes for the updates, with an empty list and no follow.",
      "The address follows the name until they write their own. It takes small letters, numbers and single dashes. Your server has to check it too, and the message it answers shows under the address.",
      "The words about GitHub, the regions and the emails are samples. Change them to what your app does before you ship it, the one about reading code first of all.",
      "It has a look of its own, in two lists at the top of the file: light has every colour, dark the ones that differ. It changes nothing outside this screen. The font is Inter with its optical sizes, and it loads with the screen.",
    ],
    props: [
      ["onWorkspace", "(workspace: { name: string; url: string; region: string }) => SaveAnswer", "", "Make the workspace. Answer { error } when the address is taken."],
      ["onSetUp", "(workspace: { name: string; url: string; region: string }) => SaveAnswer", "", "Fill the new workspace. The screen waits for it and shows Try again when it fails. Without it there is no such step."],
      ["onThemeChange", "(theme: \"light\" | \"dark\") => void", "", "Called on every pick, in the style step and in the command menu. Change the mode of your app here."],
      ["onConnect", "() => SaveAnswer", "", "Connect the code host. Without it there is no such step."],
      ["onInvite", "(emails: string[]) => SaveAnswer", "", "Send the invites. The addresses are checked, in small letters and with no doubles. Without it there is no such step."],
      ["onUpdates", "(ids: string[]) => SaveAnswer", "", "Save which emails they want."],
      ["onDone", "(answers: FocusOnboardingAnswers) => SaveAnswer", "", "Finished. Gets every answer: workspace, theme, command, connected, invited and updates. Go to the app."],
      ["appName", "string", "\"Plain\"", "Used in the titles and the sentences."],
      ["logo", "ReactNode", "a plain shape", "Your mark, as an svg that fills its box and takes the text colour."],
      ["intro", "string", "a sample line", "Under the welcome."],
      ["email", "string", "", "Who is logged in, at the top of the first step."],
      ["onLogOut", "() => void", "", "Shows Log out at the top of the first step."],
      ["urlPrefix", "string", "\"example.com/\"", "Before the address of the workspace."],
      ["regions", "{ value: string; label: string }[]", "United States, European Union", "Where the data can be stored. Pass an empty list to leave it out."],
      ["regionHelp", "ReactNode", "a sample line", "What the question mark opens."],
      ["commands", "FocusOnboardingCommand[]", "five samples", "id, label, icon, shortcut and keywords for each action in the menu. The screen adds one that changes the style."],
      ["host", "FocusOnboardingHost", "GitHub", "name, logo and points for the connect step."],
      ["updates", "{ id: string; title: string; text: string }[]", "two samples", "One switch for each. All of them start off."],
      ["follow", "{ title: string; text: string; link: string; href: string; icon?: ReactNode }", "", "One more row on the updates step, with a link that opens in a new tab."],
      ["tips", "FocusOnboardingTip[]", "three samples", "title, text and icon for the cells on the last step."],
      ["defaultStep", "FocusOnboardingStep", "\"workspace\"", "Where it starts: workspace, setting-up, welcome, style, command, command-try, command-done, connect, invite, updates or ready."],
      ["defaultAnswers", "Partial<FocusOnboardingAnswers>", "", "What is known already, such as the name of the company."],
      ["onStepChange", "(step: FocusOnboardingStep) => void", "", "Called with each new step, to keep the address in step or to count them."],
      ["history", "boolean", "true", "Lets the browser's Back and Forward go through the steps, on the same address. To put the step in the address, replace it in onStepChange and don't push. Turn this off for a flow in a dialog."],
    ],
    height: 900,
    mode: "light",
    source: {
      name: "Linear",
      href: "https://linear.app",
      text: "Studied in December 2026. The onboarding is behind an account, so the steps, the layout, the sizes and the light colours are from captures of it. The way a step changes, the opening of the command menu, the buttons and the dark colours were read live on the public pages, its sign up page among them. The words, the mark and the drawings are ours. So are the errors, the dark version of each step, the choice that changes the screen at once, the keys that sink and the dots that go back.",
    },
  },
  {
    name: "paper-onboarding-screen",
    title: "Paper onboarding",
    category: "onboarding",
    description: "A workspace setup on warm paper with people drawn in black line: a profile, three ways to use it, a workspace, invites, a trial and the desktop app. Studied from Notion.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { PaperOnboardingScreen } from "@/components/screens/paper-onboarding-screen"

async function save(step: string, body: object, problem: string) {
  const response = await fetch(\`/api/setup/\${step}\`, { method: "POST", body: JSON.stringify(body) })
  if (!response.ok) return { error: problem }
}

export function SetupPage() {
  const router = useRouter()

  return (
    <PaperOnboardingScreen
      appName="Acme"
      domain="acme.com"
      onWorkspace={(workspace) => save("workspace", workspace, "That name is taken. Try another one.")}
      onInvite={(invite) => save("invite", invite, "The invites were not sent. Try again.")}
      onPlan={(plan) => save("plan", { plan }, "The plan was not saved. Try again.")}
      onFinish={(answers) => save("finish", { ...answers, photo: undefined }, "We could not finish. Try again.")}
      onDone={() => router.push("/overview")}
    />
  )
}`,
    notes: [
      "One install has all eight steps, with their errors, waits and last message. It starts where the account already exists.",
      "What they pick on the second step decides the rest. A team names a workspace, invites people and sees the trial. Someone on their own says who is with them and what they want to keep. A school goes straight to the interests. Each entry in uses lists its own steps.",
      "Every step has a callback, and each one may be async. Throw, or answer an object with an error, and the step stays with what they typed and says why. All the answers come back in one object at the end.",
      "Card details go to onPlan and nowhere else. They are not in the answers and are gone when the step is. In a real app pass your payment provider's own fields as cardFields, so no card number reaches your code.",
      "The small print of the trial is in the trial prop. Write what your own billing does, and leave the step out with trial set to null.",
      "The people are drawings in code, with no images. They take six colours from the top of the file, so they turn to chalk lines in dark mode. Pass art on a use or a company card to use your own.",
      "The one in the corner waves a small flag on each new step and shows from 1024px up. The juggler beside the interests does too, and one of the things in the air jumps for each box that is ticked. All of it stands still for someone who asked for less motion.",
      "Going on without an answer is never blocked in silence. The button is pale, and pressing it says what is missing and goes to the field.",
      "It has a look of its own, set at the top of the file: colours for light and dark, and small corners. It changes nothing outside this screen. The font is the one of the device, so there is nothing to load.",
    ],
    props: [
      ["onDone", "(answers: PaperOnboardingAnswers) => void", "", "All is saved and the last message was shown. Go to the app."],
      ["onFinish", "(answers: PaperOnboardingAnswers) => SaveAnswer", "", "The last save, with everything they answered. It waits for this before it says all is set."],
      ["onProfile", "(profile: { name: string; photo: File | null; news: boolean }) => SaveAnswer", "", "Save the name and the photo. news is true when they ticked the box."],
      ["onUse", "(use: string) => SaveAnswer", "", "Called with the value of the card they picked."],
      ["onCompany", "(company: string) => SaveAnswer", "", "Called with others or alone, or the value of your own card."],
      ["onInterests", "(interests: string[]) => SaveAnswer", "", "The values they ticked. Empty when they skipped it."],
      ["onWorkspace", "(workspace: { name: string; icon: string }) => SaveAnswer", "", "Make the workspace. The page is covered while it runs. An error shows under the name. icon is empty when they kept the letter."],
      ["onInvite", "(invite: { emails: string[]; openToDomain: boolean }) => SaveAnswer", "", "Send the invites. emails may be empty."],
      ["onInviteLink", "() => string | Promise<string>", "", "Answers the link to copy. Without it there is no link button."],
      ["onPlan", "(plan: \"trial\" | \"free\", payment?: PaperPayment) => SaveAnswer", "", "Start the trial or stay free. payment comes with the trial only."],
      ["onGetApp", "() => SaveAnswer", "", "Start the download. Without it the step about the app is left out."],
      ["onCancel", "() => void", "", "Shows Cancel at the top."],
      ["onStepChange", "(step: PaperOnboardingStep) => void", "", "Called with each new step, to keep the address in step or to count them."],
      ["history", "boolean", "true", "Lets the browser's Back and Forward go through the steps, on the same address. To put the step in the address, replace it in onStepChange and don't push. Turn this off for a flow in a dialog."],
      ["defaultStep", "PaperOnboardingStep", "\"profile\"", "Where it starts: profile, use, company, interests, workspace, invite, plan or app."],
      ["defaultAnswers", "Partial<PaperOnboardingAnswers>", "", "What you know already, such as their name."],
      ["uses", "PaperUse[]", "three samples", "value, title, text, art and steps for each card on the second step."],
      ["companies", "PaperCompany[]", "two samples", "value, title, text and art. With invite set, the step for invites comes too."],
      ["interests", "PaperInterest[]", "fourteen samples", "value, label and icon for each box."],
      ["workspaceIcons", "PaperWorkspaceIcon[]", "nine icons", "value, label and icon for each choice beside the first letter."],
      ["trial", "PaperTrial | null", "a sample trial", "The name of the plan, the days, the price after them, the name of the free plan and the small print. Pass null to leave the step out."],
      ["cardFields", "ReactNode", "", "Your payment provider's own fields, in place of the card fields."],
      ["countries", "string[]", "thirteen samples", "The countries a card can be from."],
      ["domain", "string", "", "Their company's domain, such as acme.com. With it they can let everyone there join."],
      ["appPoints", "{ text: string; icon?: ReactNode }[]", "three samples", "The list on the step about the app."],
      ["termsHref, privacyHref", "string", "", "Links under the profile. Without them there is no line about the terms."],
      ["languages", "{ value: string; label: string }[]", "", "Shows the language menu."],
      ["language, onLanguageChange", "string, (language: string) => void", "", "The language that is picked, and what to do with a new one."],
      ["appName", "string", "\"Plain\"", "The name in the titles."],
      ["logo", "ReactNode", "", "Your mark, at the top of the first step and on the step about the app."],
      ["className", "string", "", "Added to the outer element."],
    ],
    height: 900,
    mode: "light",
    source: {
      name: "Notion's onboarding",
      href: "https://www.notion.com/signup",
      text: "The steps, the layout, the sizes, the spacing and the light colours follow captures of its onboarding from 2024 to 2026. Only the sign up page was read live, in December 2026, and the button colours and the spinner follow it. The words, the drawings, the motion, the invoice choice and the dark colours are ours.",
    },
  },
  {
    name: "plum-onboarding-screen",
    title: "Plum onboarding",
    category: "onboarding",
    description: "Set up a team workspace inside a dark plum app frame, while its empty sidebar fills in with the name, the people and the first channel. Studied from Slack.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { PlumOnboardingScreen } from "@/components/screens/plum-onboarding-screen"

async function post(url: string, body: object, problem: string) {
  const response = await fetch(url, { method: "POST", body: JSON.stringify(body) })
  if (!response.ok) return { error: problem }
}

export function SetUpPage({ email, domain }: { email: string; domain: string }) {
  const router = useRouter()

  return (
    <PlumOnboardingScreen
      appName="Acme"
      email={email}
      domain={domain}
      inviteLink="https://acme.com/join/8f2k"
      pricingHref="/pricing"
      onWorkspace={(details) => post("/api/workspace", details, "There is a workspace with that name. Try another one.")}
      onProfile={({ name, photo }) => {
        const body = new FormData()
        body.set("name", name)
        if (photo) body.set("photo", photo)
        return fetch("/api/profile", { method: "POST", body }).then((response) => {
          if (!response.ok) return { error: "Your name was not saved. Try again." }
        })
      }}
      onInvite={(emails) => post("/api/invites", { emails }, "The invitations were not sent. Try again.")}
      onProject={(details) => post("/api/channels", details, "The channel was not made. Try again.")}
      onPlan={(plan) => post("/api/plan", { plan }, "The plan was not saved. Try again.")}
      onChangeEmail={() => router.push("/sign-up")}
      onDone={() => router.push("/")}
    />
  )
}`,
    notes: [
      "One install has the first page, the five questions and the finished state, with their errors and waits.",
      "The frame is part of the flow. The sidebar shows the name while they type it, then the people and the channel. It has a dim heading for each part that is still empty.",
      "The sidebar only repeats what is in the fields, so a screen reader skips it and hears the step and its title.",
      "A callback that saves can answer { error } with the message to show. The answers stay in the fields and focus goes back to the one to change.",
      "onInvite does not run when they skip. Addresses that are not whole turn red in the box, and Next waits until they are fixed or gone.",
      "Pass your own plans, and an empty list for no plan step. The prices here are samples.",
      "Leave domain out for an address like gmail.com, or anybody with that kind of address could join.",
      "photo is a File from their device, up to 5 MB. Check it again on your server.",
      "After the last step the button says what is opening, and onDone runs after 1.6 seconds. A press on it runs onDone at once.",
      "On a phone the sidebar is a strip at the top that fills in the same way.",
      "It has a look of its own, set at the top of the file: colours for light and dark, corners and the drawing. It changes nothing outside this screen. The font is Commissioner, installed with it.",
    ],
    props: [
      ["onDone", "(answers: PlumOnboardingAnswers) => void", "", "Everything is saved. Open the app."],
      ["onStart", "(details: { news: boolean }) => SaveAnswer", "", "They pressed the button on the first page."],
      ["onWorkspace", "(details: { workspace: string; openToDomain: boolean }) => SaveAnswer", "", "Make the workspace. Answer { error } when the name is taken."],
      ["onProfile", "(details: { name: string; photo: File | null }) => SaveAnswer", "", "Save who they are."],
      ["onInvite", "(emails: string[]) => SaveAnswer", "", "Send the invitations. It does not run when they skip."],
      ["onProject", "(details: { project: string; channel: string }) => SaveAnswer", "", "Make the first channel. channel is the name of it, such as spring-launch."],
      ["onPlan", "(plan: string) => SaveAnswer", "", "Save the plan, or open your checkout."],
      ["onContacts", "() => Promise<string[] | { error: string }>", "", "Lets them pick people from Google. Answer with the addresses. Without it the link is hidden."],
      ["onChangeEmail", "() => void", "", "Go back to your sign up. Without it the box about another email is hidden."],
      ["onStepChange", "(step: PlumOnboardingStep) => void", "", "Called with each new step, to keep the address in step or to count them."],
      ["history", "boolean", "true", "Lets the browser's Back and Forward go through the steps, on the same address. To put the step in the address, replace it in onStepChange and don't push. Turn this off for a flow in a dialog."],
      ["defaultStep", "PlumOnboardingStep", "\"welcome\"", "Where it starts: welcome, workspace, name, team, project, plan or ready."],
      ["defaultAnswers", "Partial<PlumOnboardingAnswers>", "", "What you know already, such as a name from their Google account."],
      ["email", "string", "", "The address they signed up with, on the first page."],
      ["domain", "string", "", "Their company's email domain. Shows the box that lets others with it join."],
      ["inviteLink", "string", "", "Shows the button that copies it."],
      ["plans", "PlumPlan[]", "two samples", "id, name, badge, price, unit, was, detail, action, points and featured for each plan."],
      ["planNote", "string", "a sample line", "The small print under the plans."],
      ["pricingHref", "string", "", "Shows a link to your pricing page."],
      ["intro", "string", "a sample line", "Under the title of the first page."],
      ["newsLabel", "ReactNode", "a sample line", "The box about email on the first page. Pass null to leave it out."],
      ["appName", "string", "\"Plain\"", "The name on the first page and in the titles."],
      ["logo", "ReactNode", "", "Your mark, before the name."],
      ["contactHref", "string", "", "Shows Contact us on the first page."],
      ["termsHref, privacyHref", "string", "a path of that name", "Where the links go."],
      ["className", "string", "", "Classes for the outer element."],
    ],
    height: 900,
    mode: "light",
    source: {
      name: "Slack's workspace setup",
      href: "https://slack.com/get-started",
      text: "The steps, the layout, the sizes and the light colours follow captures of its onboarding. The colours of the fields, the focus ring and the button times come from its public sign up pages, read in December 2026. The setup itself needs an account, so we did not see it live. The words, the drawing, the dark colours, the phone layout, the finished state and the times of the steps and the sidebar are ours.",
    },
  },
  {
    name: "chunky-onboarding-screen",
    title: "Chunky onboarding",
    category: "onboarding",
    description: "The first minutes of a learning app: a small guide asks one question at a time from a speech bubble, answers what you pick, and gets the first lesson ready. Studied from Duolingo.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { ChunkyOnboardingScreen, type ChunkyAnswers } from "@/components/screens/chunky-onboarding-screen"

async function save(answers: ChunkyAnswers) {
  const response = await fetch("/api/onboarding", { method: "POST", body: JSON.stringify(answers) })
  if (!response.ok) return { error: "Your answer was not saved. Try again." }
}

export function WelcomePage() {
  const router = useRouter()

  return (
    <ChunkyOnboardingScreen
      appName="Acme"
      guideName="Pip"
      onAnswer={save}
      onReminders={async () => {
        if ((await Notification.requestPermission()) !== "granted") return { error: "Your browser said no. Choose Not now to go on." }
      }}
      onFinish={save}
      onDone={(answers) => router.push(\`/learn/\${answers.subject}\`)}
    />
  )
}`,
    notes: [
      "One install has all twelve steps: what to learn, a hello, seven steps that count in the bar, the wait while it saves, and the last page.",
      "The guide is an axolotl drawn in code. It blinks, breathes and looks around, jumps when you pick an answer, holds out a microphone when it asks, stacks books while your app saves, and cheers at the end. Its colours are --skin, --gill and --belly at the top of the file.",
      "In every text, {subject}, {app} and {guide} are filled in. Put stars around a part of a reply to colour it, such as Seven days of that is *70 minutes*.",
      "An answer without a reply leaves the question in the bubble. A goal without one says how many minutes that makes in a week.",
      "The reminder step asks before the browser does. Allow calls onReminders when they go on, so ask for the permission there. Going on without an answer counts as Not now.",
      "A callback may be async. The screen waits for it, and shows the message when it throws or answers { error }. The answers stay. When onFinish fails, the button turns into Try again and the back arrow comes back.",
      "Everything they answered comes back in one object, after each question and at the end. A question they have not reached is null.",
      "The subjects come with a drawing each. Pass art with your own, any element of about 80 by 60 pixels.",
      "It has a look of its own, set at the top of the file, for light and dark. It changes nothing outside this screen. The font is Baloo 2, and it installs with the screen.",
      "For someone who asked for less motion the guide stands still and the pages change at once. Nothing moves while the screen is scrolled away.",
    ],
    props: [
      ["onAnswer", "(answers: ChunkyAnswers, step: ChunkyOnboardingStep) => SaveAnswer", "", "Called after each question, before the next one comes. step is the one they just answered. Return nothing when it worked, or { error } with the message to show."],
      ["onReminders", "() => SaveAnswer", "", "They chose Allow and went on. Ask the browser for the permission here."],
      ["onFinish", "(answers: ChunkyAnswers) => SaveAnswer", "", "Make the course. The guide stacks books until this is done."],
      ["onDone", "(answers: ChunkyAnswers) => void", "", "The button on the last page. Go to the first lesson."],
      ["subjects", "ChunkySubject[]", "twelve samples", "value, label, detail, lang and art for each tile on the first page. detail is the name in its own language, and lang says which one that is."],
      ["sources, reasons, levels, starts", "ChunkyChoice[]", "samples", "value, label, detail, reply and art for each answer. A level without art gets a flower with more petals for each step up."],
      ["promises", "ChunkyPromise[]", "three samples", "title, text and art for each line of what they will get."],
      ["goals", "ChunkyGoal[]", "5, 10, 15 and 20 minutes", "minutes, label and reply for each daily goal."],
      ["lines", "Partial<Record<ChunkyOnboardingStep, string>>", "", "Other words for the title or the bubble of any step."],
      ["guideName", "string", "\"Pip\"", "What the guide calls itself."],
      ["languages", "{ value: string; label: string }[]", "", "Shows the language menu on the first page, from 1100px."],
      ["language, onLanguageChange", "string, (language: string) => void", "", "The language that is picked, and what to do with a new one."],
      ["defaultStep", "ChunkyOnboardingStep", "\"subject\"", "Where it starts: subject, hello, ready, source, reason, level, promise, goal, reminder, start, saving or done."],
      ["defaultAnswers", "Partial<ChunkyAnswers>", "", "What you know already, or what they answered before they left."],
      ["onStepChange", "(step: ChunkyOnboardingStep) => void", "", "Called with each new step, to keep the address in step or to count them."],
      ["history", "boolean", "true", "Lets the browser's Back and Forward go through the steps, on the same address. To put the step in the address, replace it in onStepChange and don't push. Turn this off for a flow in a dialog."],
      ["appName", "string", "\"Plain\"", "The name on the first page and in the questions."],
      ["logo", "ReactNode", "", "Your mark, before the name on the first page."],
      ["homeHref", "string", "\"/\"", "Where the name on the first page goes."],
      ["className", "string", "", "Classes for the outer element."],
    ],
    height: 900,
    mode: "light",
    source: {
      name: "Duolingo's welcome steps",
      href: "https://www.duolingo.com/register",
      text: "The order, the layout, the sizes, the spacing and the motion between pages follow the live steps, which are open without an account, read in December 2026. Captures of its onboarding filled in the rest. The guide, all drawings, the words, the pink, the dark colours, the page that saves and the last page are ours.",
    },
  },
  {
    name: "rail-onboarding-screen",
    title: "Rail onboarding",
    category: "onboarding",
    description:
      "Somebody who sells a service sets up their listing beside a black rail with a tile for each chapter, and the tile fills with their own map, photo or offering. Studied from Airbnb.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { RailOnboardingScreen, type RailAnswers } from "@/components/screens/rail-onboarding-screen"

async function save(url: string, answers: RailAnswers) {
  const response = await fetch(url, { method: "PUT", body: JSON.stringify(answers) })
  if (!response.ok) return { error: "That was not saved. Try again." }
}

async function upload(file: File) {
  const response = await fetch("/api/photos", { method: "POST", body: file })
  if (!response.ok) return { error: "The photo was not saved. Try again." }
  const { url } = await response.json()
  return url as string
}

export function NewListingPage({ name, draft }: { name: string; draft?: Partial<RailAnswers> }) {
  const router = useRouter()

  return (
    <RailOnboardingScreen
      appName="Acme"
      personName={name}
      defaultAnswers={draft}
      onSave={(answers) => save("/api/listing/draft", answers)}
      onUpload={upload}
      onSubmit={(answers) => save("/api/listing", answers)}
      onExit={(answers) => save("/api/listing/draft", answers)}
      onDone={() => router.push("/listings")}
    />
  )
}`,
    notes: [
      "One install has the whole flow: the service, six chapters, the last look and the page after it is sent, with every dialog, error and wait.",
      "All answers are one object. onSave gets it on every Next, so a draft can go on later through defaultAnswers and defaultStep. An offering that is only half done is in it as draft, and they go on with it.",
      "A photo shows at once from the file on the device. onUpload runs when they press Add, once for each file. Answer the address where you stored it. Without onUpload the address only works until the page closes, so read the file from photos in onSubmit.",
      "When a photo is removed, an offering that used it takes the cover. Sending is held back, with a line that names the chapter, when something they gave earlier is gone.",
      "Put what people sell on your site in services. Each one has a drawing, the words for the questions, and the types an offering can have. The ten that come with it are code, with no images. The prices in them are examples, so write your own.",
      "A chapter in the rail opens again once they have been there. From the last page it leads straight back to the last page.",
      "Next looks off while something is missing, and still answers: it says what is missing and puts the focus there.",
      "The map is a drawing. It does not look up an address, so check the place on your server.",
      "The page after it is sent says that somebody reads the listing first. Change those lines in the file when you do not do that.",
      "It has a look of its own, set at the top of the file, for light and dark. It changes nothing outside this screen. The font, Wix Madefor Display, comes with the install.",
      "On a phone the rail lies above the sheet, and the dialogs come from the bottom. For someone who asked for less motion the steps only fade.",
    ],
    props: [
      ["onSave", "(answers: RailAnswers, step: RailOnboardingStep) => SaveAnswer", "", "Runs on every Next with everything so far. Throw or answer { error } to stay on the step with a message."],
      ["onUpload", "(file: File) => Promise<string | void | { error: string }>", "", "Stores one photo and answers its address. A photo that fails stays in the dialog."],
      ["onSubmit", "(answers: RailAnswers) => SaveAnswer", "", "Sends the listing in."],
      ["onExit", "(answers: RailAnswers) => SaveAnswer", "", "Keeps a draft. Without it there is no Save and exit."],
      ["onDone", "(answers: RailAnswers) => void", "", "The button on the last page. Go to your app."],
      ["personName", "string", "", "Whose account it is. The first letter is their tile, and the name is on the card at the end."],
      ["services", "RailService[]", "ten samples", "id, label, role, field, example, art and kinds for each one."],
      ["qualifications", "RailQualification[]", "three samples", "The questions about their background. Mark one optional to let them pass it."],
      ["tips", "Partial<Record<RailOnboardingStep, string[]>>", "a few for seven steps", "What Get tips shows. A step without tips has no button."],
      ["units", "string[]", "[\"session\", \"hour\", \"person\"]", "What a price is for."],
      ["currency", "string", "\"USD\"", "The code of the currency. Prices are whole numbers."],
      ["distanceUnit, maxRadius", "string, number", "\"mi\", 50", "The unit and the end of the slider for the area."],
      ["minPhotos, minOfferings", "number", "5, 1", "How many they need before they can go on."],
      ["maxPhotoSize", "number", "10000000", "In bytes. A larger file is refused with a message."],
      ["samplePhotos", "RailPhoto[]", "", "Shows Use samples in the photo dialog, for a demo."],
      ["defaultAnswers", "Partial<RailAnswers>", "", "A draft to go on with."],
      ["defaultStep", "RailOnboardingStep", "\"service\"", "Where it starts."],
      ["onStepChange", "(step: RailOnboardingStep) => void", "", "Called with each new step, to keep the address in step or to count them."],
      ["history", "boolean", "true", "Lets the browser's Back and Forward go through the steps, on the same address. To put the step in the address, replace it in onStepChange and don't push. Turn this off for a flow in a dialog."],
      ["appName", "string", "\"Plain\"", "Read out for the mark, and named in the terms."],
      ["logo", "ReactNode", "a ring", "Your mark. It takes the colour of the text."],
      ["homeHref, termsHref, rulesHref, cancellationHref, privacyHref", "string", "a path of that name", "Where the links go."],
    ],
    height: 900,
    mode: "light",
    source: {
      name: "Airbnb's flow for people who offer a service",
      href: "https://www.airbnb.com/host/services",
      text: "The steps, the layout, the sizes, the spacing and the light colours are from captures of its onboarding, because the flow opens after a login. The corners, the buttons, the fields, the dialog and the speeds are from its public pages, read in December 2026. The words, the drawings, the dark colours, the price step, the dialogs for the area and the address, and the page after it is sent are ours.",
    },
  },
  {
    name: "deck-onboarding-screen",
    title: "Deck onboarding",
    category: "onboarding",
    description: "Three questions on a deck of cards inside the app, over a soft moving light, then a setup guide made from the answers, with a name for the store and a plan. Studied from Shopify.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { DeckOnboardingScreen } from "@/components/screens/deck-onboarding-screen"

async function post(url: string, body: object, problem: string) {
  const response = await fetch(url, { method: "POST", body: JSON.stringify(body) })
  if (!response.ok) return { error: problem }
}

export function WelcomePage() {
  const router = useRouter()

  return (
    <DeckOnboardingScreen
      appName="Acme"
      trialEnds="January 11"
      onAnswers={(answers) => post("/api/setup", answers, "Your answers were not saved. Try again.")}
      onStoreName={(name) => post("/api/store", { name }, "That name is taken. Try another one.")}
      onPlan={(plan) => post("/api/plan", plan, "The plan was not started. Try again.")}
      onTask={(id) => {
        router.push(\`/setup/\${id}\`)
        return false
      }}
      onTaskDone={(id, done) => post("/api/setup/tasks", { id, done }, "That was not saved. Try again.")}
      onNavigate={(href) => router.push(href)}
      onDone={() => router.push("/")}
    />
  )
}`,
    notes: [
      "One install has all eight steps: the three questions, the wait after them, the setup guide, the box for the name, the plans and the last page. Each question is a step of its own, named by its id.",
      "Pass questions to ask your own. Two or more cards wait behind the first one, and it works with any number. An option with alone set, such as I will see later, clears the others.",
      "The guide is made from the answers. Pass guide to write yours: it gets the answers and returns groups of tasks. Keep the ids store-name and plan if you want the box for the name and the plans.",
      "The button of a task calls onTask. Send people to your own page there and return false, so the task stays open until it is done. Any other answer ticks it.",
      "For someone who comes back, save what onAnswers, onStoreName, onPlan and onTaskDone give you, and pass it in defaultAnswers with defaultStep set to guide.",
      "onDone runs from the last page and from the card under the guide, so a person can leave before all of it is done. It gets every answer, and the ids of the tasks that are done.",
      "The plans and their prices are samples. Pass your own, in the smallest unit of the currency, or an empty list for an app with no plans. The trial card goes with them.",
      "It has a look of its own, set at the top of the file: colours for light and dark, corners and shadows. It changes nothing outside this screen. The font is Inter, from a package that installs with it.",
      "The sidebar, the search and the bell stand for the app they are about to use. Give it your own links in nav and channels. The search box only shows when you pass onSearch.",
      "For someone who asked for less motion, the cards change with a short fade and the light stands still.",
    ],
    props: [
      ["onAnswers", "(answers: { picks: Record<string, string[]>; skipped: boolean }) => SaveAnswer", "", "The last question is answered, or they skipped them. Return { error } with a message when it was not saved."],
      ["onStoreName", "(name: string) => SaveAnswer", "", "Save the name of the store. Return { error } when it is taken."],
      ["onPlan", "(plan: { id: string; yearly: boolean }) => SaveAnswer", "", "Start the plan, or open your checkout."],
      ["onTask", "(id: string, which: \"action\" | \"second\") => SaveAnswer", "", "The button of a task was pressed. The task is ticked after it, unless it returns false."],
      ["onTaskDone", "(id: string, done: boolean) => SaveAnswer", "", "The circle before a task was pressed."],
      ["onDone", "(answers: DeckOnboardingAnswers) => void", "", "Setup is over, finished or not. Go to the app."],
      ["questions", "DeckOnboardingQuestion[]", "three samples", "id, title, text, many and options for each card. An option has id, label, text, icon and alone."],
      ["guide", "(picks: Record<string, string[]>) => DeckOnboardingGroup[]", "a sample guide", "The groups of the setup guide, made from the answers. A task has id, title, text, action, second and art."],
      ["plans", "DeckOnboardingPlan[]", "three samples", "id, name, text, monthly, yearly and features for each plan. Pass an empty list to leave them out."],
      ["currency", "string", "\"USD\"", "The currency of the plans."],
      ["trialEnds", "string", "", "The day the trial ends, in words."],
      ["helpHref", "string", "", "Shows Learn more after the text of each task."],
      ["nav, channels", "DeckOnboardingLink[]", "sample links", "The two lists in the sidebar: label, href and icon."],
      ["settingsHref", "string", "\"/settings\"", "The link at the bottom of the sidebar."],
      ["onNavigate", "(href: string) => void", "", "Hands the links to your router. Without it they load a page."],
      ["onSearch", "() => void", "", "Shows the search box, and its shortcut calls it too."],
      ["onNotifications", "() => void", "", "Shows the bell."],
      ["defaultStep", "DeckOnboardingStep", "the first question", "Where it starts: the id of a question, guide, name, plan or done."],
      ["defaultAnswers", "Partial<DeckOnboardingAnswers>", "", "What you know already: picks, skipped, storeName, plan and done."],
      ["onStepChange", "(step: DeckOnboardingStep) => void", "", "Called with each new step, to keep the address in step or to count them."],
      ["history", "boolean", "true", "Lets the browser's Back and Forward go through the steps, on the same address. To put the step in the address, replace it in onStepChange and don't push. Turn this off for a flow in a dialog."],
      ["appName", "string", "\"Plain\"", "The name in the bar."],
      ["logo", "ReactNode", "", "Your mark, before the name."],
      ["className", "string", "", "For the outer element."],
    ],
    height: 900,
    mode: "light",
    source: {
      name: "Shopify's first questions and setup guide",
      href: "https://www.shopify.com/pricing",
      text: "The frame, the deck, the setup guide, the sizes and the light colours follow captures of its onboarding. The public pages and the public styles of its design system were read live in December 2026, with no account made, so its motion was not seen. The words, the drawings, the way the cards move, the plans, the last page and the dark colours are ours.",
    },
  },
  {
    name: "lime-onboarding-screen",
    title: "Lime onboarding",
    category: "onboarding",
    description: "Open an account at a money company: the kind of account, country, what you can do there, a phone code, a date of birth, an address and the wait while it opens. Studied from Wise.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { LimeOnboardingScreen } from "@/components/screens/lime-onboarding-screen"

async function post(url: string, body: object, error: string) {
  const response = await fetch(url, { method: "POST", body: JSON.stringify(body) })
  if (!response.ok) return { error }
}

export function OpenAccountPage() {
  const router = useRouter()

  return (
    <LimeOnboardingScreen
      appName="Acme"
      onSave={(answers) => post("/api/onboarding", answers, "Your answers were not saved. Try again.")}
      onSendCode={(phone, channel) => post("/api/phone/send", { phone, channel }, "The code could not be sent. Try again.")}
      onCheckCode={(code, phone) => post("/api/phone/check", { code, phone }, "That code is wrong.")}
      onSearchAddress={async (query, country) => {
        const response = await fetch("/api/addresses?" + new URLSearchParams({ query, country }))
        if (!response.ok) throw new Error("No answer")
        return response.json()
      }}
      onOpen={(answers) => post("/api/account", answers, "Your account could not be opened. Your answers are kept.")}
      onNext={() => router.push("/add-money")}
      onDone={() => router.push("/overview")}
      onClose={() => router.push("/")}
    />
  )
}`,
    notes: [
      "One install has all thirteen steps, with their errors and waits. It starts where the account exists, so there is no login and no password in it.",
      "Every answer comes back in one object. onSave gets it after each step that asks something, onOpen and onDone get all of it. To let somebody go on later, keep it and pass it back as defaultAnswers with defaultStep.",
      "The date of birth has to be a real date, not in the future, at most 120 years ago and at least minAge years ago. Phone numbers and postcodes are checked by the rules of the country. Your server has to check all of it again.",
      "The countries are a sample: a flag, a dialling code, the length of a phone number, an example of a postcode and the pattern it has to match. Give a country regions to ask for a state too. Mark one unavailable to show it without letting anybody pick it.",
      "features can be a function of the country, so the list says what is true there. Don't promise something you can't do in a country.",
      "Without onSearchAddress they type the address into the form. Without onOpen there is no waiting page.",
      "Another code can be sent after 30 seconds. Count that on your server too. A number that was proved is not asked for again in the same visit.",
      "It has a look of its own, set at the top of the file: colours for light, for dark and for the two deep green pages. It changes nothing outside this screen. Inter and Mona Sans install with it.",
      "The pictures are drawn in the file, with no images: a key, a lock, two speech bubbles, a person and a shop, each cut from stacked sheets of coloured paper. Change the rows of colours beside them, or pass art with your own account types.",
      "For less motion nothing slides, floats or fans out. Steps only fade.",
    ],
    props: [
      ["onSendCode", "(phone: LimeOnboardingAnswers[\"phone\"], channel: string) => SaveAnswer", "", "Send a code. It also runs when they ask for another one or pick another way. Answer { error } or throw to show a message."],
      ["onCheckCode", "(code: string, phone: LimeOnboardingAnswers[\"phone\"]) => SaveAnswer", "", "Check the six digits. Answer { error } when they are wrong."],
      ["onSave", "(answers: LimeOnboardingAnswers, step: LimeOnboardingStep) => SaveAnswer", "", "Save as they go. Called with all the answers so far when a step that asks something is done."],
      ["onSearchAddress", "(query: string, country: string) => Promise<LimeAddress[]> | LimeAddress[]", "", "Look an address up while they type, from three letters. Leave it out to go straight to the form."],
      ["onOpen", "(answers: LimeOnboardingAnswers) => SaveAnswer", "", "Open the account. The waiting page stays until it answers. Leave it out to go straight to the last page."],
      ["onDone", "(answers: LimeOnboardingAnswers) => void", "", "The button on the last page. Go to the app."],
      ["onNext", "(answers: LimeOnboardingAnswers) => void", "", "The row on the last page. Leave it out to hide the row."],
      ["onClose", "(answers: LimeOnboardingAnswers) => void", "", "The cross at the top. Leave it out to hide the cross."],
      ["accountTypes", "LimeAccountType[]", "personal and business", "id, title, text and art for each card. art fills a box of 96 by 84."],
      ["countries", "LimeCountry[]", "22 samples", "Where people can live, and whose dialling codes they can pick."],
      ["features", "LimeFeature[] | ((country: LimeCountry) => LimeFeature[])", "five samples", "What they can do there: id, icon, title, text and a link."],
      ["channels", "LimeChannel[]", "text, call and email", "The ways to get a code. The first is used until they pick another."],
      ["occupations", "string[]", "16 samples", "The answers to what they do for work."],
      ["accountNote, phoneNote", "ReactNode", "a sample line", "The small print under the account types and under the phone number."],
      ["minAge", "number", "18", "The youngest somebody can be, in years."],
      ["nextTitle, nextText", "string", "a sample line", "The words of the row on the last page."],
      ["defaultStep", "LimeOnboardingStep", "\"confirmed\"", "Where it starts: confirmed, account-type, country, features, phone, code, method, about, address, address-form, occupation, opening or done."],
      ["defaultAnswers", "Partial<LimeOnboardingAnswers>", "", "Answers from an earlier visit."],
      ["onStepChange", "(step: LimeOnboardingStep) => void", "", "Called with each new step, to keep the address in step or to count them."],
      ["history", "boolean", "true", "Lets the browser's Back and Forward go through the steps, on the same address. To put the step in the address, replace it in onStepChange and don't push. Turn this off for a flow in a dialog."],
      ["appName", "string", "\"Plain\"", "The name at the top and in the texts."],
      ["logo", "ReactNode", "", "Your mark, before the name. On a phone it stands alone."],
      ["homeHref, helpHref, policyHref, countriesHref, securityHref, termsHref, privacyHref", "string", "a path of that name", "Where the links go."],
      ["className", "string", "", "Added to the outer element."],
    ],
    height: 900,
    mode: "light",
    source: {
      name: "Wise's account opening",
      href: "https://wise.com/register",
      text: "The colours, the type, the fields, the buttons and the header follow the public sign up page and the styles it loads, read signed out in December 2026. The steps after it need an account, so their order, layout and sizes come from captures of its onboarding. The words, the drawings, the waiting page, the dark colours and most of the motion are ours.",
    },
  },
  {
    name: "tiles-onboarding-screen",
    title: "Tiles onboarding",
    category: "onboarding",
    description: "Start in a product with two sides on wide grids of tiles: pick a side, say who you are, choose what to make from tiles with small colour drawings, pick a plan, then take a tour or set up a first agent. Studied from ElevenLabs.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { TilesOnboardingScreen } from "@/components/screens/tiles-onboarding-screen"

async function post(url: string, body: object, error: string) {
  const response = await fetch(url, { method: "POST", body: JSON.stringify(body) })
  if (!response.ok) return { error }
}

export function WelcomePage() {
  const router = useRouter()

  return (
    <TilesOnboardingScreen
      appName="Acme"
      onSave={(answers, step) => post("/api/onboarding", { answers, step }, "That was not saved. Try again.")}
      onPlan={(plan, yearly) => post("/api/plan", { plan, yearly }, "That plan could not be started. Try again.")}
      onSetup={(answers) => post("/api/workspace", answers, "The setup stopped before it was done. Try again.")}
      onCreateAgent={(agent) => post("/api/agents", agent, "The agent was not made. Try again.")}
      onDone={() => router.push("/home")}
      plansHref="/pricing"
      termsHref="/terms/sharing"
    />
  )
}`,
    notes: [
      "One install has all thirteen steps, with their errors and waits. It starts where the account exists, so there is no login in it.",
      "The side they pick decides the rest. A side that ends with \"tour\" also asks what they want to make, then shows a tour and asks about sharing. A side that ends with \"agent\" sets up a first agent in three steps, and the cross leaves that for later.",
      "Every answer comes back in one object. onSave gets it after each question, onSetup and onDone get all of it. A skipped question is null. To let somebody go on later, keep it and pass it back as defaultAnswers with defaultStep.",
      "A press on a tile with one answer goes to the next question. With the keyboard the arrows only choose, and Continue or Enter goes on.",
      "The plans, their prices and the offer are samples. Put your own in, or pass an empty list to leave the step out. Prices are in the smallest unit of the currency.",
      "They have to say they are of age before they go on. Your server has to check that too.",
      "The ten drawings and the pictures are SVG in the file, with no images. Give your own uses an art of 144 by 100. A gradient square is a base colour and a few soft spots.",
      "The app behind the last steps is a drawing. It shows their name, the side they picked and what they chose, and a screen reader skips it.",
      "It has a look of its own, set at the top of the file, for light and dark. It changes nothing outside this screen. Inter and Mona Sans install with it.",
      "For less motion the drawings, the gradients and the wall of pictures stay still. Steps only fade.",
    ],
    props: [
      ["onSave", "(answers: TilesOnboardingAnswers, step: TilesOnboardingStep) => SaveAnswer", "", "Save as they go. Called after each question with everything so far. The next step waits for it. Answer { error } or throw to show a message."],
      ["onPlan", "(plan: string, yearly: boolean) => SaveAnswer", "", "Start the plan, or open the checkout. It does not run when they skip."],
      ["onSetup", "(answers: TilesOnboardingAnswers) => SaveAnswer", "", "Make the workspace. The waiting page stays until it answers. Leave it out to have no waiting page."],
      ["onCreateAgent", "(agent: TilesOnboardingAgent) => SaveAnswer", "", "Make the first agent, with its type, use, name, goal and textOnly."],
      ["onDone", "(answers: TilesOnboardingAnswers) => void", "", "The button on the last page. Go to the app."],
      ["platforms", "TilesOnboardingPlatform[]", "Studio and Agents", "The sides of your product: value, label, text, glow, features and how it ends. The first starts chosen."],
      ["languages", "{ value: string; label: string }[]", "nine samples", "The languages they can pick. The first starts chosen."],
      ["sources", "TilesOnboardingOption[]", "15 samples", "How they heard of you: value, label and icon. A \"\\n\" in a label breaks the line."],
      ["roles", "TilesOnboardingOption[]", "eight samples", "Who they are."],
      ["uses", "TilesOnboardingOption[]", "ten samples", "What they can make. art is the drawing on the tile, icon stands beside the name later."],
      ["plans", "TilesOnboardingPlan[]", "six samples", "The plans. price null means they have to ask. firstMonth strikes the price through. Pass an empty list to leave the step out."],
      ["currency", "string", "\"USD\"", "The currency of the prices."],
      ["yearlyNote", "string", "\"2 months on us\"", "Beside the switch to pay by the year. The switch shows when a plan has a yearly price."],
      ["planNote", "{ title: string; text: string } | null", "a sample", "The note under the plans. Pass null to leave it out."],
      ["points", "{ text: string; icon: ReactNode }[]", "three samples", "The lines of the tour."],
      ["agentTypes", "TilesOnboardingAgentType[]", "three samples", "The kinds of agent. chat shows how one talks. Without it the kind is a plain row."],
      ["agentUses", "TilesOnboardingOption[]", "seven samples", "What an agent can help with."],
      ["plansHref", "string", "", "Shows a link to all your plans."],
      ["termsHref", "string", "\"/terms\"", "The terms for sharing work."],
      ["defaultStep", "TilesOnboardingStep", "\"platform\"", "Where it starts: platform, about, source, role, uses, plan, setup, tour, sharing, agent-type, agent-use, agent or done."],
      ["defaultAnswers", "Partial<TilesOnboardingAnswers>", "", "Answers from an earlier visit."],
      ["onStepChange", "(step: TilesOnboardingStep) => void", "", "Called with each new step, to keep the address in step or to count them."],
      ["history", "boolean", "true", "Lets the browser's Back and Forward go through the steps, on the same address. To put the step in the address, replace it in onStepChange and don't push. Turn this off for a flow in a dialog."],
      ["appName", "string", "\"Plain\"", "Your name, in the titles and in the app at the end."],
      ["logo", "ReactNode", "", "Your mark, in the app at the end."],
      ["className", "string", "", "Added to the outer element."],
    ],
    height: 900,
    mode: "light",
    source: {
      name: "ElevenLabs's onboarding",
      href: "https://elevenlabs.io/app/sign-up",
      text: "The buttons, the fields, their hover and focus and the way a step slides in follow the public sign up page and the styles it loads, read signed out in December 2026. The steps need an account, so their order, layout and sizes come from captures of its onboarding. The words, the drawings, the waiting page, the last page, the dark colours and the motion of the tiles are ours.",
    },
  },
  {
    name: "mosaic-onboarding-screen",
    title: "Mosaic onboarding",
    category: "onboarding",
    description: "The first minutes of an app that is a wall of pictures: a card asks a name, a gender, a country and a language, then lets you pick what you like by its picture while the dimmed wall behind it changes to match. Studied from Pinterest.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { MosaicOnboardingScreen, type MosaicAnswers, type MosaicInterest } from "@/components/screens/mosaic-onboarding-screen"

async function save(answers: MosaicAnswers) {
  const response = await fetch("/api/onboarding", { method: "POST", body: JSON.stringify(answers) })
  if (!response.ok) return { error: "Your answer was not saved. Try again." }
}

export function WelcomePage({ email, interests, wall }: { email: string; interests: MosaicInterest[]; wall: string[] }) {
  const router = useRouter()

  return (
    <MosaicOnboardingScreen
      appName="Acme"
      email={email}
      interests={interests} // { value: "cats", label: "Cats", picture: "/cats.jpg", more: ["/cats-2.jpg"] }
      wall={wall}
      onAnswer={save}
      onFinish={save}
      onDone={() => router.push("/")}
    />
  )
}`,
    notes: [
      "One install has all seven steps: the name, the gender, a page for your own words, the country and the language, the interests, the wait while the feed is made, and the last page.",
      "The pictures are yours. A picture is an image address, or any element that fills its box. An interest has one for its tile and more for the wall. Without pictures there are blocks of colour. The ones in the demo are drawn, and they are not installed.",
      "A picked interest puts its other pictures on the wall, beside the card first. Pass behind to show your own page there.",
      "In every text, {app}, {name} and {interests} are filled in. {interests} is the first two that were picked, in small letters.",
      "A click on a gender answer goes on by itself. With the arrow keys you walk past the other answers first, so a button to go on comes in then.",
      "A callback may be async. The screen waits for it, and shows the message when it throws or answers { error }. The answers stay. A name or own words that your server refuses gets the message under the field. When onFinish fails, there is a button to try again and a way back.",
      "Everything they answered comes back in one object, after each page and at the end. A question they skipped is null.",
      "The last page lets go of the wall: the card and the dark over it go away, then onDone is called. The wait lasts 2.8 seconds or as long as onFinish takes, whichever is longer.",
      "It has a look of its own, set at the top of the file, for light and dark. It changes nothing outside this screen. The font is Instrument Sans, and it installs with the screen. Text on the grey button is darker than in the product, so it is easy to read.",
      "On a phone the card is a sheet at the bottom with the wall above it. For someone who asked for less motion the pages change at once, the pictures stand still and the last page shows all its lines.",
    ],
    props: [
      ["interests", "MosaicInterest[]", "fifteen samples", "value, label, picture and more for each tile. more are pictures of it for the wall."],
      ["wall", "MosaicPicture[]", "[]", "What the wall shows before anything is picked. The first nine are the easiest to see. About 28 fill a large window."],
      ["onAnswer", "(answers: MosaicAnswers, step: MosaicOnboardingStep) => SaveAnswer", "", "Called after each page, before the next one comes. step is the one they just answered. Return nothing when it worked, or { error } with the message to show."],
      ["onFinish", "(answers: MosaicAnswers) => SaveAnswer", "", "Make the feed. The pictures turn until this is done."],
      ["onDone", "(answers: MosaicAnswers) => void", "", "The card is gone and the wall is free. Open the feed."],
      ["pickAtLeast", "number", "3", "How many interests they have to pick. The button counts down to it."],
      ["identities", "MosaicIdentity[]", "three samples", "value and label for each gender answer. own opens a page to answer in your own words."],
      ["countries, languages", "MosaicOption[]", "full lists", "value and label for each line of the two lists."],
      ["texts", "Partial<Record<MosaicOnboardingStep, MosaicText>>", "", "Other words for the title and the text of any page but the last. A new line in a title is kept."],
      ["closing", "string[]", "three lines", "What the last page says, one line after another."],
      ["email", "string", "", "Shown under the name, so they see which account this is."],
      ["switchHref", "string", "", "For someone who has another account. The line is there only with this."],
      ["behind", "ReactNode", "", "Your own page behind the card, instead of the wall."],
      ["defaultStep", "MosaicOnboardingStep", "\"name\"", "Where it starts: name, identify, describe, place, interests, tuning or ready."],
      ["defaultAnswers", "Partial<MosaicAnswers>", "", "What you know already, or what they answered before they left."],
      ["onStepChange", "(step: MosaicOnboardingStep) => void", "", "Called with each new step, to keep the address in step or to count them."],
      ["history", "boolean", "true", "Lets the browser's Back and Forward go through the steps, on the same address. To put the step in the address, replace it in onStepChange and don't push. Turn this off for a flow in a dialog."],
      ["appName", "string", "\"Plain\"", "The name in the texts."],
      ["logo", "ReactNode", "", "Your mark, at the top of the bar behind the card. 24px."],
      ["className", "string", "", "Classes for the outer element."],
    ],
    height: 900,
    mode: "light",
    source: {
      name: "Pinterest",
      href: "https://www.pinterest.com/",
      text: "The home page and the box to sign up were read live in December 2026: the type, the colours, the fields and the buttons. The questions need an account, so their layout is from captures of its onboarding. The words, the drawn pictures, the dark mode, the phone layout, the page for your own words and most of the motion are ours.",
    },
  },
  {
    name: "peach-onboarding-screen",
    title: "Peach onboarding",
    category: "onboarding",
    description: "Set up a workspace in a dialog over the empty app. A coloured panel holds the answers, and its white parts turn into the ones of the next step. Studied from folk.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { PeachOnboardingScreen } from "@/components/screens/peach-onboarding-screen"

async function post(url: string, body: object, problem: string) {
  const response = await fetch(url, { method: "POST", body: JSON.stringify(body) })
  if (!response.ok) return { error: problem }
}

export function SetupPage({ email }: { email: string }) {
  const router = useRouter()

  return (
    <PeachOnboardingScreen
      appName="Acme"
      email={email}
      onName={(name) => post("/api/me", name, "Your name was not saved. Try again.")}
      onCompany={(company) => post("/api/company", company, "Your company was not saved. Try again.")}
      onGoal={(goal) => post("/api/goal", { goal }, "That did not save. Try again.")}
      onConnect={(provider) => post("/api/connect", { provider }, "That did not connect. Try again.")}
      onExtension={() => void window.open("/extension")}
      onInvite={(emails) => post("/api/invites", { emails }, "The invites were not sent. Try again.")}
      onTrial={() => post("/api/trial", {}, "The trial did not start. Try again.")}
      onSetup={(answers) => post("/api/setup", answers, "We could not finish the setup. Try again.")}
      onDone={() => router.push("/contacts")}
    />
  )
}`,
    notes: [
      "One install has all nine steps: welcome, name, company, first goal, connect email, browser extension, invites, trial and the setup itself, with their errors and waits. It starts after the account is made.",
      "Leave out onConnect, onExtension or onTrial and that step is gone, with its dot.",
      "The goal they choose carries on. Its noun ends the titles of the next steps, its group is the first list in the app picture, and its columns are the stages.",
      "onConnect can answer { email }, and the step then shows which account was connected. They can connect one of each provider.",
      "onSetup starts when the last step opens. The lines tick at their own pace and the last one waits for your answer, so a slow server shows as a wait. When it fails, the button turns into Try again and the answers are kept.",
      "The move between two steps takes 0.62 seconds. Change MOVE and EASE at the top of the file. To let a new part of yours join in, give it data-piece. Someone who asked for less motion gets the next step at once.",
      "The app picture is code, with no images. It names nobody but the person who is signing up and their company.",
      "It has a look of its own, set at the top of the file: colours for light and dark, and one colour with its shadow for each kind of step. It changes nothing outside this screen. It brings two free fonts, Instrument Sans and Inter.",
      "On a phone the panel moves under the words, and the button stays below it.",
    ],
    props: [
      ["onName", "(name: { firstName: string; lastName: string }) => SaveAnswer", "", "Save the name. Throw or answer { error } to show a message and stay."],
      ["onCompany", "(company: { company: string; companyType: string; companySize: string; seats: string }) => SaveAnswer", "", "Save the company."],
      ["onGoal", "(goal: string) => SaveAnswer", "", "Save the id of the goal."],
      ["onConnect", "(provider: Provider) => SaveAnswer", "", "Open the provider's page. Answer { email } to show which account it was. Without it there is no such step."],
      ["onExtension", "() => SaveAnswer", "", "Open the page of your browser extension. Without it there is no such step."],
      ["onInvite", "(emails: string[]) => SaveAnswer", "", "Send the invites. It only gets the rows with an address, each one once."],
      ["onTrial", "() => SaveAnswer", "", "Start the trial. Without it there is no such step."],
      ["onSetup", "(answers: PeachOnboardingAnswers) => SaveAnswer", "", "Make the workspace. The last step waits for it."],
      ["onDone", "(answers: PeachOnboardingAnswers) => void", "", "Everything they answered, when they press the last button. Go to the app."],
      ["appName", "string", "\"Plain\"", "The name in the titles and on the extension."],
      ["logo", "ReactNode", "a check", "Your mark, on the card of the extension in the drawing."],
      ["email", "string", "\"\"", "The address the account was made with. It cannot be invited."],
      ["benefits", "string[]", "five lines", "The list under the welcome."],
      ["companyTypes, companySizes, seats", "string[]", "eight, five and five", "The choices in the three menus."],
      ["goals", "PeachOnboardingGoal[]", "six goals", "id, label, noun, group and two columns for each choice."],
      ["providers", "Provider[]", "[\"google\", \"microsoft\"]", "Which accounts can be connected, in order."],
      ["promises", "PeachOnboardingPromise[]", "four lines", "icon and text for each line about their email. Only say what is true of your app."],
      ["capturePoints", "string[]", "two lines", "Under the drawing of the extension."],
      ["plan, trialDays", "string, number", "\"Premium\", 14", "What the trial is for, and how long it lasts."],
      ["features", "PeachOnboardingFeature[]", "six", "icon, title and text for each thing in the plan."],
      ["signOutHref", "string", "\"/sign-out\"", "The log out link in the corner."],
      ["defaultStep", "PeachOnboardingStep", "\"welcome\"", "Where it starts: welcome, name, company, goal, connect, capture, invite, trial or ready."],
      ["defaultAnswers", "Partial<PeachOnboardingAnswers>", "", "Answers you have already, to go on from a later step."],
      ["onStepChange", "(step: PeachOnboardingStep) => void", "", "Called with each new step, to keep the address in step or to count them."],
      ["history", "boolean", "true", "Lets the browser's Back and Forward go through the steps, on the same address. To put the step in the address, replace it in onStepChange and don't push. Turn this off for a flow in a dialog."],
      ["className", "string", "", "For the outer element."],
    ],
    height: 760,
    mode: "light",
    source: {
      name: "folk",
      href: "https://www.folk.app",
      text: "Studied from folk's onboarding. The start page of the app was read live in December 2026, in light and dark, with its fields, buttons and colours. The steps after it need an account, so their order, sizes and colours come from captures of its onboarding. The invite step, the setup with its app picture, the dark colours of the panel and the move between two steps are ours, as are all the words and drawings.",
    },
  },
  {
    name: "slides-onboarding-screen",
    title: "Slides onboarding",
    category: "onboarding",
    description: "A workspace setup for a tool that makes slides, beside a row of slides that stands in space and moves: a name in giant letters, the team, what they will make, plans with seats and a first deck. Studied from Chronicle.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { SlidesOnboardingScreen } from "@/components/screens/slides-onboarding-screen"

async function save(step: string, body: object, problem: string) {
  const response = await fetch(\`/api/setup/\${step}\`, { method: "POST", body: JSON.stringify(body) })
  if (!response.ok) return { error: problem }
}

export function SetupPage() {
  const router = useRouter()

  return (
    <SlidesOnboardingScreen
      appName="Acme"
      onWorkspace={(name) => save("workspace", { name }, "That name is taken. Try another one.")}
      onPlan={(plan) => save("plan", plan, "The plan was not saved. Try again.")}
      onSetup={(answers) => save("finish", answers, "We could not finish setting up. Try again.")}
      onDone={() => router.push("/decks")}
    />
  )
}`,
    notes: [
      "One install has all seven steps, with their errors, waits and last page. It starts where the account already exists.",
      "The slides on the right are drawn in code and stand in CSS 3D, with no images and no 3D library. They carry the name of the workspace as it is typed.",
      "The panel answers each step. The row stands by the name, the editor by the team, a pick in the third step turns the editor to a slide of that kind, and the title of the first deck is written on its cover. The row runs fast while things are set up, and the finished deck is dealt at the end.",
      "The row stops when it is out of sight. For someone who asked for less motion the slides stand still and each step only fades.",
      "Every step has a callback, and each one may be async. Throw, or answer an object with an error, and the step stays with what they typed and says why.",
      "onSetup runs by itself while the wait is shown. When it fails, the page says why and offers to try again or go back.",
      "The plans and their prices are samples. Pass your own in plans, in the smallest unit of the currency. The yearly switch is only there when a plan has a yearly price, and it works out the saving itself.",
      "onPlan gets the plan, the seats and whether they pay for a year. Skip does not call it. Take the payment in your own checkout.",
      "Only the workspace name, the role, the size, one kind and how the deck begins are asked for. Where they heard of you can stay empty.",
      "It has a look of its own, set at the top of the file: colours for light and dark, the colours of the slides, and three fonts that install with it. It changes nothing outside this screen.",
    ],
    props: [
      ["onDone", "(answers: SlidesOnboardingAnswers) => void", "", "They pressed the last button. Open the app."],
      ["onSetup", "(answers: SlidesOnboardingAnswers) => SaveAnswer", "", "Runs while the wait is shown, with every answer. The last step comes when it is done."],
      ["onWorkspace", "(name: string) => SaveAnswer", "", "Make the workspace, or say the name is taken. An error shows under the name."],
      ["onTeam", "(team: { role: string; size: string; source: string; sourceOther: string }) => SaveAnswer", "", "Save the role, the size and where they heard of you. source is other when they typed their own words, which are in sourceOther."],
      ["onKinds", "(kinds: { kinds: string[]; kindOther: string }) => SaveAnswer", "", "Save what they will make."],
      ["onPlan", "(plan: { plan: string; seats: number; yearly: boolean }) => SaveAnswer", "", "They picked a plan. Skip does not call this."],
      ["onStart", "(start: { start: string; startText: string }) => SaveAnswer", "", "How the first deck begins, and what they typed for it."],
      ["onStepChange", "(step: SlidesOnboardingStep) => void", "", "Called with each new step, to keep the address in step or to count them."],
      ["history", "boolean", "true", "Lets the browser's Back and Forward go through the steps, on the same address. To put the step in the address, replace it in onStepChange and don't push. Turn this off for a flow in a dialog."],
      ["defaultStep", "SlidesOnboardingStep", "\"workspace\"", "Where it starts: workspace, team, create, plan, start, setup or ready."],
      ["defaultAnswers", "Partial<SlidesOnboardingAnswers>", "", "What you know already, such as the name of their company."],
      ["roles", "SlidesOption[]", "fourteen samples", "value and label for each line of the first menu."],
      ["sizes", "SlidesOption[]", "six samples", "value and label for each line of the second menu."],
      ["sources", "SlidesOption[]", "seven samples", "Where they can have heard of you. Other is always added."],
      ["kinds", "SlidesKind[]", "twelve samples", "What they can make. title and layout are the slide the editor turns to: timeline, chart, statement or grid. Other is always added."],
      ["plans", "SlidesPlan[]", "four samples", "The plans, with prices in the smallest unit of the currency, for one seat a month. seats shows how many, and badge makes one stand out."],
      ["enterprise", "SlidesEnterprise | null", "a sample", "The wide card under the plans, with a link. Pass null to leave it out."],
      ["currency", "string", "\"USD\"", "The currency of the prices."],
      ["starts", "SlidesStart[]", "four samples", "The ways to begin the first deck. field is what each asks for: line, text, url or nothing."],
      ["setupLines", "string[]", "three samples", "What the wait says it is doing, line by line."],
      ["tagline", "ReactNode", "a sample", "The small lines in the bottom corner, from 1024px up. Pass null to leave them out."],
      ["appName", "string", "\"Plain\"", "The name in the titles, and on the slides until they type one."],
      ["logo", "ReactNode", "", "Your mark, 24 by 24 at the top."],
      ["className", "string", "", "Added to the outer element."],
    ],
    height: 900,
    mode: "light",
    source: {
      name: "Chronicle's onboarding",
      href: "https://chroniclehq.com",
      text: "The first four steps, the layout, the sizes, the spacing and the light colours follow captures of its onboarding, and the first deck follows an older version of it. Only the home, pricing and sign in pages were read live, in December 2026. The words, the slides, the prices, the motion, the last two steps and the dark colours are ours.",
    },
  },
  {
    name: "coral-onboarding-screen",
    title: "Coral onboarding",
    category: "onboarding",
    description: "Set up a money app: why they came, the free trial, a search for their bank, a calm questionnaire with rows that turn coral, and goals with real amounts. Studied from Monarch.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { CoralOnboardingScreen } from "@/components/screens/coral-onboarding-screen"

async function post(url: string, body: object, error: string) {
  const response = await fetch(url, { method: "POST", body: JSON.stringify(body) })
  if (!response.ok) return { error }
}

export function SetupPage() {
  const router = useRouter()

  return (
    <CoralOnboardingScreen
      appName="Acme"
      onSave={(answers) => post("/api/onboarding", answers, "Your answers were not saved. Try again.")}
      onStartTrial={(plan) => post("/api/trial", { plan: plan.id }, "The trial could not be started. Nothing was charged.")}
      onSearchBanks={async (query) => {
        const response = await fetch("/api/banks?" + new URLSearchParams({ query }))
        if (!response.ok) throw new Error("No answer")
        return response.json()
      }}
      onConnect={async (bank) => {
        /* Open the bank connector you use here, then answer with the accounts. */
        const response = await fetch("/api/banks/" + bank.id, { method: "POST" })
        if (!response.ok) return { error: "The bank did not answer. Try again in a minute." }
        return response.json()
      }}
      onAddAccount={(account) => post("/api/accounts", account, "The account was not saved. Try again.")}
      onBuild={(answers) => post("/api/overview", answers, "We could not get everything ready. Try again.")}
      onExit={(answers) => post("/api/onboarding", answers, "Your answers were not saved. Try again.").then((problem) => problem ?? router.push("/"))}
      onDone={() => router.push("/overview")}
    />
  )
}`,
    notes: [
      "One install has all fifteen steps, with their errors and waits. It starts where the account exists, so there is no login and no password in it.",
      "Every answer comes back in one object. onSave gets it after each step, onBuild, onExit and onDone get all of it. To let somebody go on later, keep it and pass it back as defaultAnswers with defaultStep.",
      "Amounts are whole numbers in the smallest unit of the currency, so 125000 is $1,250. The fields read an amount the way people write it in your locale, with or without the sign.",
      "It asks for no card and no bank login itself. Open your checkout in onStartTrial and your bank connector in onConnect. Connecting goes on when they close the dialog or leave the step.",
      "The banks, the marks on them and the prices are made up. Pass your own, and only show a bank's logo if you may.",
      "The goals come from the priorities that have a goal, in the order they were put in. Take one out of the priorities and its goal goes too. They can add goals of their own.",
      "\"I don't know\" saves an empty answer and notes the step in unsure, so you can tell it from no answer. The step that puts priorities in order only shows with two or more of them.",
      "Say what is true for you on the trial, plan and bank pages. The texts promise an email before the first payment and that you can only read accounts.",
      "The coral of the product does not carry white text, at 2.7 to 1. Buttons, ticks and coral words are darker here, 4.6 to 1 or more, as are the lines around fields and boxes. The bright coral stays on the line under the header.",
      "It has a look of its own, set at the top of the file, for light and dark. It changes nothing outside this screen. DM Sans installs with it.",
      "The order can be changed with a mouse, a finger on the handle, or the arrow keys on it. Enter goes on from a tick, a dot or a field.",
      "The pictures are SVG in the file, with no images. For less motion nothing slides, rises or falls. Steps only fade.",
    ],
    props: [
      ["onConnect", "(bank: CoralBank) => Promise<CoralAccount[] | ActionError> | CoralAccount[] | ActionError", "", "Connect a bank and answer with the accounts it found, or with { error }. It can take as long as it needs."],
      ["onSearchBanks", "(query: string) => Promise<CoralBank[]> | CoralBank[]", "", "Look for a bank while they type. Leave it out to look through banks."],
      ["onAddAccount", "(account: CoralAccount) => SaveAnswer", "", "Save an account they typed in. May answer the saved one, so your id is used."],
      ["onRemoveAccount", "(account: CoralAccount) => SaveAnswer", "", "Take an account away. Leave it out to hide the cross on each account."],
      ["onStartTrial", "(plan: CoralPlan) => SaveAnswer", "", "Start the trial. Open your checkout here. It runs again only when they pick another plan."],
      ["onSave", "(answers: CoralOnboardingAnswers, step: CoralOnboardingStep) => SaveAnswer", "", "Save as they go. Called with all the answers so far when a step is done."],
      ["onBuild", "(answers: CoralOnboardingAnswers) => SaveAnswer", "", "Prepare the app. A list of what is going on shows until it answers. Leave it out to skip that wait."],
      ["onDone", "(answers: CoralOnboardingAnswers) => void", "", "The button on the last page. Go to the app."],
      ["onExit", "(answers: CoralOnboardingAnswers) => SaveAnswer", "", "Save what there is and leave. Leave it out to hide the button."],
      ["reasons", "CoralOption[]", "eight samples", "Why they came. The one with the id other asks for a few words."],
      ["countries", "CoralCountry[]", "five samples", "Where they can live. The first is picked until they change it."],
      ["plans", "CoralPlan[]", "a year and a month, samples", "id, per and amount. The first is picked. Pass none to leave out the trial and the price."],
      ["trialDays", "number", "14", "How long it is free, in days."],
      ["banks", "CoralBank[]", "six made up", "id, name, url, mark and issue. The first six show as tiles, and all of them before a search."],
      ["accountTypes", "CoralAccountType[]", "six samples", "The kinds of account to add by hand. One that is owed counts against the total."],
      ["priorities", "CoralPriority[]", "twelve samples", "What can matter to them. goal makes it one to save for, art fills a square of 40."],
      ["debts, insurance", "CoralOption[]", "samples", "The rows of those two questions. The one with the id none clears the others."],
      ["buildLines", "string[]", "four samples", "What shows while onBuild runs."],
      ["currency", "string", "\"USD\"", "The currency of every amount."],
      ["locale", "string", "\"en-US\"", "How amounts are written and read."],
      ["defaultStep", "CoralOnboardingStep", "\"reasons\"", "Where it starts: reasons, you, trial, plan, connect, hello, priorities, order, connected, debt, insurance, goals, monthly, building or done."],
      ["defaultAnswers", "Partial<CoralOnboardingAnswers>", "", "Answers from an earlier visit."],
      ["onStepChange", "(step: CoralOnboardingStep) => void", "", "Called with each new step, to keep the address in step or to count them."],
      ["history", "boolean", "true", "Lets the browser's Back and Forward go through the steps, on the same address. To put the step in the address, replace it in onStepChange and don't push. Turn this off for a flow in a dialog."],
      ["appName", "string", "\"Plain\"", "The name at the top and in the texts."],
      ["logo", "ReactNode", "", "Your mark, before the name."],
      ["className", "string", "", "Added to the outer element."],
    ],
    height: 900,
    mode: "light",
    source: {
      name: "Monarch's onboarding",
      href: "https://www.monarch.com/",
      text: "Its steps need an account, so their order, layout, sizes and colours come from captures of its onboarding, its questionnaire for advice and its goals, from the time it was coral and navy. Its public pages, read signed out in December 2026, are orange now and have another font. The words, the pictures, the sample banks, the dark colours and all of the motion between steps are ours.",
    },
  },
  {
    name: "neon-onboarding-screen",
    title: "Neon onboarding",
    category: "onboarding",
    description: "The first minutes in a music app, between grainy glows that drift: a birthday, who they are, a profile with a username, genres, a plan, an invite link and the wait while it gets ready. Studied from Suno.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { NeonOnboardingScreen } from "@/components/screens/neon-onboarding-screen"

async function post(url: string, body: BodyInit, error: string) {
  const response = await fetch(url, { method: "POST", body })
  if (!response.ok) return { error }
}

export function WelcomePage() {
  const router = useRouter()

  return (
    <NeonOnboardingScreen
      appName="Acme"
      onCheckUsername={(username) => post("/api/username", JSON.stringify({ username }), "Somebody has this one already.")}
      onSave={({ photo, ...answers }, step) => {
        const form = new FormData()
        form.set("step", step)
        form.set("answers", JSON.stringify(answers))
        if (photo) form.set("photo", photo)
        return post("/api/onboarding", form, "Your answers were not saved. Try again.")
      }}
      onSetup={(answers) => post("/api/setup", JSON.stringify({ genres: answers.genres }), "We could not get everything ready. Your answers are kept.")}
      inviteUrl={(username) => "https://acme.com/invite/" + username}
      onDone={() => router.push("/home")}
    />
  )
}`,
    notes: [
      "One install has all eight steps, with their errors and waits. It starts where the account exists, so there is no login in it.",
      "Every answer comes back in one object. onSave gets it after each step, onSetup and onDone get all of it. To let somebody go on later, pass it back as defaultAnswers with defaultStep.",
      "photo is a File and only lives in this visit, so upload it in onSave. Without one, pattern is a number. NeonPattern, from the same file, draws the same picture for the same number anywhere in your app.",
      "onCheckUsername runs when they leave the field and again before they go on. A username is 3 to 24 letters, numbers or underscores. Your server has to check that and the age again.",
      "The genres and the invite can stay as they are. The birthday, who they are, the username and the name cannot.",
      "The plans, their prices and their features are samples. Prices are in the smallest unit of the currency. The badge with the saving is worked out from them. Pass an empty list to skip that step.",
      "onSave runs with the plan they picked. For a paid one, open your checkout there and answer when it is done.",
      "The invite step is only a link, so nothing is sent for them.",
      "It has a look of its own, set at the top of the file. --glow-1 to --glow-4 are the light in the corners, --aura-1 to --aura-3 the light behind the plans, and --ember, --amber, --rose and --coral the main button. It changes nothing outside this screen. Inter Tight and Noto Serif Display install with it.",
      "The words on the button stand on a darker pool, --label, that does not move. White on it measured 4.5 to 1 or more all through the loop. Measure again if you change those colours.",
      "The glows are gradients under a still layer of grain. Only their position, angle and size move, and nothing is blurred while it moves. A button at the top pauses it all, and it rests while the screen is out of view.",
      "For less motion the light and the bars stand still, and steps only fade.",
    ],
    props: [
      ["onSave", "(answers: NeonOnboardingAnswers, step: NeonOnboardingStep) => SaveAnswer", "", "Save as they go. Called with all the answers so far when a step is done. Answer { error } or throw to show a message and stay."],
      ["onCheckUsername", "(username: string) => SaveAnswer", "", "Is this username free? Answer { error } when it is not."],
      ["onSetup", "(answers: NeonOnboardingAnswers) => SaveAnswer", "", "Get everything ready. The waiting page stays until it answers. Leave it out to skip that page."],
      ["onDone", "(answers: NeonOnboardingAnswers) => void", "", "The button on the last page. Go to the app."],
      ["roles", "NeonRole[]", "six samples", "The answers to who they are: id and label."],
      ["genres", "string[]", "26 samples", "What they can pick. They can add their own too."],
      ["plans", "NeonPlan[]", "three samples", "id, name, text, monthly, yearly, features, badge and highlight. An empty list skips the step."],
      ["currency", "string", "\"USD\"", "The currency of the prices."],
      ["minAge", "number", "13", "The youngest somebody can be, in years."],
      ["inviteUrl", "(username: string) => string", "a sample address", "Makes the link they send to a friend."],
      ["waits", "string[]", "three samples", "The lines that take turns on the waiting page."],
      ["defaultStep", "NeonOnboardingStep", "\"birthday\"", "Where it starts: birthday, role, profile, genres, plan, invite, setup or ready."],
      ["defaultAnswers", "Partial<Omit<NeonOnboardingAnswers, \"photo\">>", "", "Answers from an earlier visit, or a first idea for a username and a name."],
      ["onStepChange", "(step: NeonOnboardingStep) => void", "", "Called with each new step, to keep the address in step or to count them."],
      ["history", "boolean", "true", "Lets the browser's Back and Forward go through the steps, on the same address. To put the step in the address, replace it in onStepChange and don't push. Turn this off for a flow in a dialog."],
      ["appName", "string", "\"Plain\"", "The name at the top and on the last button."],
      ["logo", "ReactNode", "", "Your mark, before the name."],
      ["privacyHref, homeHref", "string", "\"/privacy\", \"/\"", "Where the links go."],
      ["className", "string", "", "Added to the outer element."],
    ],
    height: 900,
    mode: "dark",
    source: {
      name: "Suno's onboarding",
      href: "https://suno.com",
      text: "The colours, the type, the main button and the way its light drifts follow the public home, pricing and sign in pages and the styles they load, read signed out in December 2026. The steps need an account, so their order, layout and sizes come from captures of its onboarding, and the plans and the invite from captures of the app. The words, the pattern pictures, the waiting and last pages, the light colours and the way steps change are ours.",
    },
  },
  {
    name: "midnight-onboarding-screen",
    title: "Midnight onboarding",
    category: "onboarding",
    description: "The application a company fills in for a business account: country, legal form, the company, its address, your part in it, what it does, customers, money coming in, owners with their shares, documents and a page to check it all. Studied from Revolut Business.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { MidnightOnboardingScreen } from "@/components/screens/midnight-onboarding-screen"

async function send(url: string, method: string, body: BodyInit, error: string, signal?: AbortSignal) {
  const response = await fetch(url, { method, body, signal })
  if (!response.ok) return { error }
}

async function find(url: string, query: string, country: string) {
  const response = await fetch(url + "?" + new URLSearchParams({ query, country }))
  if (!response.ok) return { error: "The search did not answer. Try again." }
  return response.json()
}

export function ApplicationPage({ user }: { user: { name: string; email: string } }) {
  const router = useRouter()

  return (
    <MidnightOnboardingScreen
      appName="Acme"
      person={user}
      onSave={(step, application) => send("/api/application", "PUT", JSON.stringify({ step, application }), "Your answer was not saved. Try again.")}
      onSearchCompany={(query, country) => find("/api/companies", query, country)}
      onSearchAddress={(query, country) => find("/api/addresses", query, country)}
      onUpload={({ document, file, signal }) => {
        const form = new FormData()
        form.set("document", document)
        form.set("file", file)
        return send("/api/files", "POST", form, "This file was not uploaded.", signal)
      }}
      onRemoveFile={(document, file) => send("/api/files/" + file.id, "DELETE", document, "The file could not be removed.")}
      onSubmit={(application) => send("/api/application", "POST", JSON.stringify(application), "The application was not sent. Your answers are kept.")}
      onDone={() => router.push("/overview")}
    />
  )
}`,
    notes: [
      "One install has all twelve steps, the page to upload a file and the page after sending, with their errors and waits. It starts where the account exists, so there is no login in it.",
      "Going back never loses an answer. Any row on the review opens its step, and the button there goes back to the review.",
      "onSave runs after each step with everything answered so far. To let somebody finish another day, keep it and pass it back as defaultApplication with defaultStep. Files that are already with you come back in documents.",
      "One function in the file, problemsOf, knows what each answer needs. The button, the messages and the marks on the review all ask it. Your server has to check everything again.",
      "Owners can't add up to more than 100 percent. Less is fine, as small shareholders are not listed. Somebody who runs and owns the company alone is filled in from person.",
      "Without onSearchCompany or onSearchAddress they type into the fields. Without onUpload there is no documents step, and the count says 11.",
      "Files can be PDF, JPG or PNG up to maxFileSize. An upload goes on while they do other steps. Stop your request when signal is aborted, and call onProgress with a part from 0 to 1 if you can measure it.",
      "The countries, legal forms, industries, amounts and documents are samples. Pass what your own rules ask for. The amounts are in the currency of the country, and it asks again when the country changes.",
      "The flags of the 43 countries are drawn in the file, so they look the same on Windows. A country of yours takes its own in flag, on a square of 24. Without one it shows its code in the circle.",
      "An upload that is still running holds the application back with a message, and it is stopped when the screen goes away.",
      "It has a look of its own, set at the top of the file, light and dark. It changes nothing outside this screen. Inter installs with it.",
      "For less motion the light stands still and steps only fade.",
    ],
    props: [
      ["onSave", "(step: MidnightOnboardingStep, application: MidnightApplication) => SaveAnswer", "", "Save as they go. Called when a step is done, with all the answers so far. Answer { error } or throw to stay on the step with a message."],
      ["onSubmit", "(application: MidnightApplication) => SaveAnswer", "", "Send the application from the review. The last page comes when it answers."],
      ["onDone", "(application: MidnightApplication) => void", "", "The button on the last page. Go to the app."],
      ["onSearchCompany", "(query: string, country: string) => Promise<MidnightCompanyResult[] | ActionError>", "", "Look a company up in the register. What a result knows is filled in, its address too. Leave it out to show the fields only."],
      ["onSearchAddress", "(query: string, country: string) => Promise<MidnightAddress[] | ActionError>", "", "Look an address up while they type. Leave it out to show the fields only."],
      ["onUpload", "(upload: MidnightUpload) => Promise<{ id?: string } | void | ActionError>", "", "Upload one file. It gets document, file, onProgress and signal. Answer an id to use yours. Leave it out to skip the documents."],
      ["onRemoveFile", "(document: string, file: MidnightFile) => SaveAnswer", "", "Remove a file that was uploaded. It comes back with a message when this fails."],
      ["onStepChange", "(step: MidnightOnboardingStep) => void", "", "Called with each new step, to keep the address in step or to count them."],
      ["history", "boolean", "true", "Lets the browser's Back and Forward go through the steps, on the same address. To put the step in the address, replace it in onStepChange and don't push. Turn this off for a flow in a dialog."],
      ["person", "{ name: string; email?: string }", "", "Who is signed in. The name is filled in when they own the company, and the last page says where you will write."],
      ["defaultStep", "MidnightOnboardingStep", "\"country\"", "Where it starts: country, type, company, address, role, activity, industry, customers, volume, owners, documents, upload, review or submitted."],
      ["defaultApplication", "Partial<MidnightApplication>", "", "Answers from an earlier visit, or a country you can guess."],
      ["countries", "MidnightCountry[]", "43 samples", "code, name and currency. noPostcode for a country that has none, and flag for a drawing of your own."],
      ["types", "string[]", "ten samples", "The legal forms in the list. They can write another one."],
      ["industries", "MidnightIndustry[]", "15 samples", "value, label and words. A word that is in the description makes the industry a suggestion, four at most."],
      ["customers", "MidnightChoice[]", "five samples", "Who the business sells to. They can pick more than one."],
      ["volumes", "{ from: number; to?: number }[]", "five samples", "Money a month in whole units. They are scaled for currencies with a small unit, such as the yen."],
      ["documents", "MidnightDocument[]", "three samples", "id, title, text and a link to an example. when(application) leaves one out, as the letter is for people who own nothing."],
      ["minText", "number", "60", "The fewest characters that say what the business does."],
      ["minShare", "number", "25", "The smallest share worth listing, in percent."],
      ["maxFileSize", "number", "10", "The largest file, in MB."],
      ["appName", "string", "\"Plain\"", "The name in the texts."],
      ["logo", "ReactNode", "the first letter of the name", "Your mark, as the seal on the form on the last page."],
      ["homeHref", "string", "\"/\"", "Where the arrow on the first step goes."],
      ["invitedHref", "string", "", "For somebody a company invited. Leave it out to hide the link."],
      ["termsHref, privacyHref", "string", "\"/terms\", \"/privacy\"", "The links above the first button."],
      ["languages, language, onLanguageChange", "{ value: string; label: string }[], string, (language: string) => void", "", "The language menu on the first step. Leave languages out to hide it."],
      ["className", "string", "", "Added to the outer element."],
    ],
    height: 900,
    mode: "dark",
    source: {
      name: "Revolut Business",
      href: "https://www.revolut.com/business/",
      text: "In December 2026 its public pages answered with a security check, so nothing of it was seen live. The steps, layout and sizes come from captures of its onboarding. Some colours, the drifting light and the times of the motion are values from the interface package it publishes under an open licence. No code was copied. The words, the drawings, the review, the last page and the light colours are ours, and so are parts of the search and customer steps.",
    },
  },
  {
    name: "onboarding-screen",
    title: "Onboarding",
    category: "onboarding",
    description: "From a new account to a workspace that is ready: create it and invite people, say what it is for, bring in what you have.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { BugIcon } from "@/components/icons/bug"
import { RocketIcon } from "@/components/icons/rocket"
import { OnboardingScreen, type Use } from "@/components/screens/onboarding-screen"

async function post(url: string, body: BodyInit, problem: string) {
  const response = await fetch(url, { method: "POST", body })
  if (!response.ok) return problem
}

const uses: Use[] = [
  { id: "product", title: "Build a product", text: "Projects with a goal, a lead and a date.", icon: <RocketIcon /> },
  { id: "bugs", title: "Track bugs", text: "One list, sorted by how bad it is.", icon: <BugIcon /> },
]

export function WelcomePage({ email, hasWorkspace }: { email: string; hasWorkspace: boolean }) {
  const router = useRouter()

  return (
    <OnboardingScreen
      appName="Acme"
      email={email}
      defaultStep={hasWorkspace ? 1 : 0}
      domain="acme.app/"
      onCheck={async (slug) => {
        const response = await fetch(\`/api/workspaces/free?slug=\${slug}\`)
        if (!response.ok) throw new Error("Not checked")
        return response.json()
      }}
      onCreate={(workspace) => post("/api/workspaces", JSON.stringify(workspace), "The workspace was not made. Try again.")}
      uses={uses}
      onUse={(use) => post("/api/workspaces/use", JSON.stringify({ use }), "It was not saved. Try again.")}
      onImport={(file) => post("/api/import", file, "We could not read that file. Is it a CSV?")}
      onDone={() => router.push("/overview")}
      onSignOut={() => router.push("/sign-out")}
    />
  )
}`,
    notes: [
      "Only the first step is needed. The second is there when you pass uses and onUse, the third when you pass onImport, and people can skip both.",
      "Once the workspace is made there is no way back to that step, so nobody makes two. Pass defaultStep={1} to someone who left halfway.",
      "Use the answer from the second step to set up a first project, because the text says you do.",
      "The file is only handed to you. Read it on your server, and return a message people can act on when it does not fit.",
      "Setup checklist is the block for what comes after this, on the first page of the app.",
    ],
    props: [
      ["onCreate", "(workspace: NewWorkspace) => Promise<string | { error: string } | void>", "", "Called with name, slug and invites. Return nothing when it worked, or the message to show."],
      ["onCheck", "(slug: string) => Promise<boolean>", "", "Return true if the address is free. Leave it out to skip the check."],
      ["onUse", "(use: string) => Promise<string | { error: string } | void>", "", "Called with the id of the answer. Not called when the step is skipped."],
      ["onImport", "(file: File) => Promise<string | { error: string } | void>", "", "Called with the file. Return nothing when it worked, or the message to show."],
      ["onDone", "() => void", "", "All set, or skipped. Go to the app."],
      ["defaultStep", "number", "0", "The step to start on, from 0. With no step left there, onDone is called and nothing is drawn."],
      ["history", "boolean", "true", "Lets the browser's Back and Forward go through the steps, on the same address. Turn this off for a flow in a dialog."],
      ["uses", "Use[]", "[]", "The answers in the second step: id, title, text and icon."],
      ["domain", "string", "", "Shown before the address of the workspace, such as \"acme.app/\"."],
      ["email", "string", "", "The account they signed up with, in the bar."],
      ["onSignOut", "() => void", "", "Without it the button is hidden."],
      ["appName", "string", "", "The name in the bar."],
      ["logo", "ReactNode", "the first letter", "Your mark, beside the name."],
    ],
    height: 800,
  },
  {
    name: "overview-screen",
    title: "Overview",
    category: "workspace",
    description: "The first page of a workspace: the numbers, what is assigned to you, the setup checklist and what happened lately.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { OverviewScreen, type Task } from "@/components/screens/overview-screen"
import type { Activity } from "@/components/blocks/activity-feed"
import type { Day, Metric } from "@/components/blocks/analytics"
import type { Notice } from "@/components/blocks/notification-panel"

const metrics: Metric[] = [
  { id: "visitors", label: "Visitors" },
  { id: "revenue", label: "Revenue", format: "money" },
]

type OverviewData = { tasks: Task[]; days: Day[]; activity: Activity[]; notices: Notice[] }

export function OverviewPage({ tasks, days, activity, notices }: OverviewData) {
  const router = useRouter()

  return (
    <OverviewScreen
      tasks={tasks}
      analytics={{ metrics, days }}
      activity={{ items: activity }}
      notifications={{
        items: notices,
        onRead: async (ids) => {
          const response = await fetch("/api/notifications/read", { method: "POST", body: JSON.stringify({ ids }) })
          if (!response.ok) throw new Error("Not saved")
        },
      }}
      onNavigate={(href) => router.push(href)}
    />
  )
}`,
    notes: [
      ONE_SHELL,
      "analytics, activity, notifications and checklist each take the props of that block, so their pages list what you can pass.",
      "The bell and the setup checklist are there once you pass theirs. Leave the checklist out once a workspace is set up, and save its onDismiss, or the card comes back.",
      "The breakdowns under the chart are off here. Pass analytics={{ breakdowns }} to show them.",
      "Below 1280px the cards move under the chart, above the activity.",
      "The app needs a TooltipProvider at the root.",
    ],
    props: [
      ["tasks", "Task[]", "[]", "What is assigned to the reader: id, title, href and an optional dueLabel, already worded."],
      ["analytics", "ComponentProps<typeof Analytics>", "", "Props for the Analytics block. Without metrics and days it says there are no numbers yet."],
      ["activity", "ComponentProps<typeof ActivityFeed>", "", "Props for the Activity feed block."],
      ["notifications", "ComponentProps<typeof NotificationPanel>", "", "Props for the bell in the bar. Without them there is no bell."],
      ["checklist", "ComponentProps<typeof SetupChecklist> | null", "", "Props for the Setup checklist block. Without them it is not there."],
      NAVIGATE,
      SEARCH,
      SHELL,
    ],
    height: 860,
  },
  {
    name: "inbox-screen",
    title: "Inbox",
    category: "workspace",
    description: "What needs an answer: mentions, assignments and replies in a list, with the conversation beside it.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { InboxScreen, type InboxItem } from "@/components/screens/inbox-screen"

async function post(path: string, body: object) {
  const response = await fetch(path, { method: "POST", body: JSON.stringify(body) })
  if (!response.ok) throw new Error("Not saved")
  return response.status === 204 ? undefined : response.json()
}

export function InboxPage({ items, me }: { items: InboxItem[]; me: string }) {
  const router = useRouter()

  return (
    <InboxScreen
      defaultItems={items}
      me={me}
      onRead={(ids, read) => post("/api/inbox/read", { ids, read })}
      onArchive={(ids, archived) => post("/api/inbox/archive", { ids, archived })}
      onReply={(item, text) => post(\`/api/inbox/\${item}/replies\`, { text })}
      onNavigate={(href) => router.push(href)}
    />
  )
}`,
    notes: [
      ONE_SHELL,
      "A change shows at once and is saved behind it. If onRead or onArchive throws or answers { error }, only that change goes back, and a toast says so.",
      "onReply may answer the saved entry, or a part of it such as its id, and the thread uses it. If it fails, the text stays in the box.",
      "To follow new items, pass a new list: as items when your app keeps the list, or as defaultItems when the screen does. A new list never drops a change that is still being saved.",
      "Opening an item marks it as read. In Unread, the open one stays in the list until you leave it.",
      "Archive opens the next item and shows an Undo in a toast. The Archived view brings items back too.",
      "Below 1024px the item takes the place of the list, with a way back. The focus moves along with it.",
      "The number in the sidebar follows the list when the screen draws the sidebar. Inside an AppFrame, pass the count to the frame as counts.",
      "The app needs a Toaster and a TooltipProvider at the root.",
    ],
    props: [
      ["defaultItems", "InboxItem[]", "[]", "Newest first: id, who, did, what, href and time, and optionally text, thread, read and archived. The screen keeps the list, until you pass one with other content."],
      ["items", "InboxItem[]", "", "The same list, when your app keeps it. Pass a new one after each save."],
      ["defaultOpenId", "string | null", "null", "The item that is open at the start, for example from the URL."],
      ["me", "string", '"You"', "The name of the person who is signed in, for the replies they write."],
      ["onRead", "(ids: string[], read: boolean) => Promise<void | ActionError> | void | ActionError", "", "Save that these are read, or unread again."],
      ["onArchive", "(ids: string[], archived: boolean) => Promise<void | ActionError> | void | ActionError", "", "Save that these are archived, or back in the inbox. Without it, and without onChange, there is no Archive button."],
      ["onReply", "(item: string, text: string) => Promise<Partial<CommentEntry> | void | ActionError> | Partial<CommentEntry> | void | ActionError", "", "Save a reply. Without it there is no box."],
      ["onChange", "(items: InboxItem[]) => void", "", "Called with the whole list after a change is saved."],
      NAVIGATE,
      SEARCH,
      SHELL,
    ],
    height: 800,
  },
  {
    name: "issues-screen",
    title: "Issue list",
    category: "workspace",
    description: "A list with search, filters and bulk actions, and the open issue beside it with its fields and comments.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { IssuesScreen, type IssueComment } from "@/components/screens/issues-screen"
import type { Issue } from "@/components/blocks/issue-table"

async function save(url: string, method: string, body?: object) {
  const response = await fetch(url, { method, body: body && JSON.stringify(body) })
  if (!response.ok) throw new Error("Not saved")
  return response
}

export function IssuesPage({ issues, comments, me }: { issues: Issue[]; comments: IssueComment[]; me: string }) {
  const router = useRouter()

  return (
    <IssuesScreen
      defaultIssues={issues}
      defaultComments={comments}
      me={me}
      onCreate={async (issue) => (await save("/api/issues", "POST", issue)).json()}
      onUpdate={async (id, values) => {
        await save(\`/api/issues/\${id}\`, "PATCH", values)
      }}
      onDelete={async (ids) => {
        await save("/api/issues", "DELETE", { ids })
      }}
      onRestore={async (deleted) => {
        await save("/api/issues/restore", "POST", { ids: deleted.map((issue) => issue.id) })
      }}
      onComment={async (issue, text) => (await save(\`/api/issues/\${issue}/comments\`, "POST", { text })).json()}
      onNavigate={(href) => router.push(href)}
    />
  )
}`,
    notes: [
      ONE_SHELL,
      "To list something else, change the Issue type, STATUS and COLUMNS in the Issue table block. The panel takes its fields from detail, in this file.",
      "Previous and next follow the list the way it was sorted and filtered when the issue was opened.",
      "Below 1024px the open issue is a sheet over the list. The button at the top of it opens /issues/<id>, which Issue page is for.",
      "A change shows right away. If its callback throws or answers { error }, only that change goes back, and a message says so.",
      "A callback you leave out takes its control away. To save the whole list yourself, pass only onChange, which turns them all on.",
      "Answer the saved item in onCreate, so it gets the id of your server. The form stays open until then.",
      "Mark as done calls onUpdate once for each ticked issue. A delete has an Undo when you pass onRestore, and asks first when you do not. Both use a toast, so the app needs a Toaster at the root. It needs a TooltipProvider too.",
    ],
    props: [
      ["defaultIssues", "Issue[]", "[]", "New data in it shows. id, title, status, assignee, updated and an optional text."],
      ["defaultComments", "IssueComment[]", "[]", "id, issue (the id it belongs to), who, text and time, already worded."],
      ["defaultOpenId", "string | null", "null", "The issue that is open at the start, for example from the URL."],
      ["me", "string", '"You"', "The name of the person who is signed in."],
      ["onCreate", "(issue: Omit<Issue, \"id\" | \"updated\">) => Promise<Partial<Issue> | { error: string } | void> | void", "", "Save a new issue, and answer the saved one."],
      ["onUpdate", "(id: string, values: Partial<Issue>) => Promise<{ error: string } | void> | void", "", "Save new values of one issue."],
      ["onDelete", "(ids: string[]) => Promise<{ error: string } | void> | void", "", "Delete these."],
      ["onRestore", "(issues: Issue[]) => Promise<Issue[] | void> | void", "", "Bring back what was just deleted, for Undo. Answer the saved issues if they get new ids. Issues that keep their id may come in any order. If all of them get new ids, answer in the order they were sent."],
      ["onChange", "(issues: Issue[]) => void", "", "Called with the whole list once a change is saved."],
      ["onComment", "(issue: string, text: string) => Promise<Partial<CommentEntry> | { error: string } | void> | void", "", "Save a comment, and answer the saved one. If it throws, the text stays in the box. Without it there is no box."],
      NAVIGATE,
      SEARCH,
      SHELL,
    ],
    height: 800,
  },
  {
    name: "issue-detail-screen",
    title: "Issue page",
    category: "workspace",
    description: "One issue on a page of its own: the text, the tasks in it, the conversation and the fields.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { IssueDetailScreen, type SubTask } from "@/components/screens/issue-detail-screen"
import type { CommentEntry } from "@/components/blocks/comments"
import type { Detail } from "@/components/blocks/detail-panel"

async function save(url: string, method: string, body?: object) {
  const response = await fetch(url, { method, body: body && JSON.stringify(body) })
  if (!response.ok) throw new Error("Not saved")
  return response
}

export function IssuePage({ issue, tasks, history, me }: { issue: Detail; tasks: SubTask[]; history: CommentEntry[]; me: string }) {
  const router = useRouter()
  const url = \`/api/issues/\${issue.id}\`

  return (
    <IssueDetailScreen
      key={issue.id}
      defaultIssue={issue}
      defaultTasks={tasks}
      defaultHistory={history}
      me={me}
      onFieldChange={async (field, value) => {
        await save(url, "PATCH", { [field]: value })
      }}
      onEdit={async (next) => {
        await save(url, "PATCH", next)
      }}
      onTaskAdd={async (title) => (await save(\`\${url}/tasks\`, "POST", { title })).json()}
      onTaskTick={async (id, done) => {
        await save(\`\${url}/tasks/\${id}\`, "PATCH", { done })
      }}
      onComment={async (text) => (await save(\`\${url}/comments\`, "POST", { text })).json()}
      onDelete={async () => {
        await save(url, "DELETE")
        router.push("/issues")
      }}
      onNavigate={(href) => router.push(href)}
    />
  )
}`,
    notes: [
      ONE_SHELL,
      "The issue has the same shape as in the Detail panel, so the list and the page can share it. The button in that panel opens this page.",
      "A field with options is a select. Without options, or without onFieldChange, it is plain text.",
      "What was not saved goes back, and a message says so. Leave a callback out for people who may not do it, and its control is not there.",
      "A changed field adds a line to the activity. Write the same line on your server, so it is there after a reload.",
      "Below 1024px the fields sit between the text and the tasks.",
      "The app needs a Toaster and a TooltipProvider at the root.",
    ],
    props: [
      ["defaultIssue", "Detail", "", "Required. New data in it shows. id, title, text and fields, the same shape as in Detail panel."],
      ["defaultTasks", "SubTask[]", "[]", "id, title and an optional done."],
      ["defaultHistory", "CommentEntry[]", "[]", "Comments and changes, oldest first, the same shape as in Comments."],
      ["me", "string", '"You"', "The name of the person who is signed in."],
      ["listHref", "string", '"/issues"', "The list it came from."],
      ["onFieldChange", "(field: string, value: string) => Promise<{ error: string } | void> | void", "", "Save one field. If it throws, the field goes back."],
      ["onEdit", "(next: { title: string; text: string }) => Promise<{ error: string } | void> | void", "", "Save the title and the text. If it throws, the form stays open."],
      ["onTaskAdd", "(title: string) => Promise<Partial<SubTask> | { error: string } | void> | void", "", "Save a new task, and answer the saved one."],
      ["onTaskTick", "(id: string, done: boolean) => Promise<{ error: string } | void> | void", "", "Save that a task is done, or not."],
      ["onTasksChange", "(tasks: SubTask[]) => Promise<{ error: string } | void> | void", "", "Save every task at once, in place of the two above."],
      ["onComment", "(text: string) => Promise<Partial<CommentEntry> | { error: string } | void> | void", "", "Save a comment, and answer the saved one. If it throws, the text stays in the box. Without it there is no box."],
      ["onDelete", "() => Promise<{ error: string } | void> | void", "", "Delete it and leave the page. Without it the action is hidden."],
      NAVIGATE,
      SEARCH,
      SHELL,
    ],
    height: 860,
  },
  {
    name: "board-screen",
    title: "Board",
    category: "workspace",
    description: "The issues as a board, one column for each status, with the open one beside it.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { BoardScreen, type IssueComment } from "@/components/screens/board-screen"
import type { Issue } from "@/components/blocks/issue-table"

async function save(url: string, method: string, body?: object) {
  const response = await fetch(url, { method, body: body && JSON.stringify(body) })
  if (!response.ok) throw new Error("Not saved")
  return response
}

export function BoardPage({ issues, comments, me }: { issues: Issue[]; comments: IssueComment[]; me: string }) {
  const router = useRouter()

  return (
    <BoardScreen
      defaultIssues={issues}
      defaultComments={comments}
      me={me}
      onMove={async (id, status, before) => {
        await save(\`/api/issues/\${id}/move\`, "POST", { status, before })
      }}
      onCreate={async (issue) => (await save("/api/issues", "POST", issue)).json()}
      onUpdate={async (id, values) => {
        await save(\`/api/issues/\${id}\`, "PATCH", values)
      }}
      onComment={async (issue, text) => (await save(\`/api/issues/\${issue}/comments\`, "POST", { text })).json()}
      onNavigate={(href) => router.push(href)}
    />
  )
}`,
    notes: [
      ONE_SHELL,
      "It takes the same issues as the Issue list, so both pages can show one list from your database. Their order is the order on the board.",
      "The columns come from STATUS in components/blocks/issue-table.tsx. A new status there is a new column here.",
      "The limit for each column is in LIMITS, at the top of the file.",
      "Moving a card while a filter is on leaves the hidden cards where they are.",
      "Below 1024px the open issue is a sheet over the board.",
      "A change shows right away. If its callback throws or answers { error }, only that change goes back, and a message says so.",
      "A callback you leave out takes its control away. To save the whole list yourself, pass only onChange, which turns them all on.",
      "Answer the saved issue in onCreate, so the card gets the id of your server. It has no number until then.",
      "The app needs a Toaster and a TooltipProvider at the root.",
    ],
    props: [
      ["defaultIssues", "Issue[]", "[]", "New data in it shows. The same shape the Issue table block uses, top to bottom."],
      ["defaultComments", "IssueComment[]", "[]", "id, issue, who, text and time, oldest first."],
      ["defaultOpenId", "string | null", "null", "The issue to start with, for example from the URL."],
      ["me", "string", '"You"', "The name of the person who is signed in. New issues are theirs."],
      ["onMove", "(id: string, status: Status, before: string | null) => Promise<{ error: string } | void> | void", "", "Save a move. before is the issue it now sits above, or null at the end."],
      ["onCreate", "(issue: Omit<Issue, \"id\" | \"updated\">) => Promise<Partial<Issue> | { error: string } | void> | void", "", "Save a new issue, and answer the saved one."],
      ["onUpdate", "(id: string, values: Partial<Issue>) => Promise<{ error: string } | void> | void", "", "Save new values of one issue."],
      ["onChange", "(issues: Issue[]) => void", "", "Called with the whole list once a change is saved."],
      ["onComment", "(issue: string, text: string) => Promise<Partial<CommentEntry> | { error: string } | void> | void", "", "Save a comment, and answer the saved one. If it throws, the text stays in the box. Without it there is no box."],
      NAVIGATE,
      SEARCH,
      SHELL,
    ],
    height: 800,
  },
  {
    name: "projects-screen",
    title: "Projects",
    category: "workspace",
    description: "Every project as cards or as a table, with its progress, its people and its date.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { ProjectsScreen, type Project, type ProjectView } from "@/components/screens/projects-screen"

async function save(url: string, method: string, body?: object) {
  const response = await fetch(url, { method, body: body && JSON.stringify(body) })
  if (!response.ok) throw new Error("Not saved")
  return response
}

export function ProjectsPage({ projects, view, me }: { projects: Project[]; view: ProjectView; me: string }) {
  const router = useRouter()

  return (
    <ProjectsScreen
      defaultProjects={projects}
      defaultView={view}
      me={me}
      onCreate={async (project) => (await save("/api/projects", "POST", project)).json()}
      onUpdate={async (id, values) => {
        await save(\`/api/projects/\${id}\`, "PATCH", values)
      }}
      onViewChange={(next) => {
        document.cookie = \`projects-view=\${next}; path=/; max-age=31536000\`
      }}
      onNavigate={(href) => router.push(href)}
    />
  )
}`,
    notes: [
      ONE_SHELL,
      "To open the same view next time, save it in onViewChange. In a cookie, the server can read it before the first paint.",
      "Archiving and changing the status show an Undo in a toast. Archived projects leave this page, so list them somewhere else if people need them.",
      "A change shows right away. If its callback throws or answers { error }, only that change goes back, and a message says so.",
      "A callback you leave out takes its control away. To save the whole list yourself, pass only onChange, which turns them all on.",
      "Answer the saved project in onCreate, so it gets the id of your server. The form stays open until then. Without an href its page is /projects/<id>.",
      "The list is filtered in the browser. Filter on the server if you have hundreds.",
      "The app needs a Toaster and a TooltipProvider at the root.",
    ],
    props: [
      ["defaultProjects", "Project[]", "[]", "New data in it shows. id, name, status, lead, people, done, total and href, and optionally text, due and archived."],
      ["defaultView", '"grid" | "list"', '"grid"', "Cards or a table."],
      ["me", "string", '"You"', "The name of the person who is signed in. They lead a new project unless someone else is picked."],
      ["onCreate", "(project: Pick<Project, \"name\" | \"text\" | \"lead\" | \"due\">) => Promise<Partial<Project> | { error: string } | void> | void", "", "Save a new project, and answer the saved one."],
      ["onUpdate", "(id: string, values: Partial<Project>) => Promise<{ error: string } | void> | void", "", "Save new values of one project."],
      ["onChange", "(projects: Project[]) => void", "", "Called with the whole list once a change is saved."],
      ["onViewChange", "(view: ProjectView) => void", "", "Called when someone switches between cards and the table."],
      NAVIGATE,
      SEARCH,
      SHELL,
    ],
    height: 800,
  },
  {
    name: "calendar-screen",
    title: "Calendar",
    category: "workspace",
    description: "The team's meetings, due dates and days off by month, by week or as a list, with a form to add one.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { CalendarScreen, type TeamEvent } from "@/components/screens/calendar-screen"
import { toMoments } from "@/lib/event-time"

async function save(url: string, method: string, body?: object) {
  const response = await fetch(url, { method, body: body && JSON.stringify(body) })
  if (!response.ok) throw new Error("Not saved")
  return response
}

export function CalendarPage({ events, today, me }: { events: TeamEvent[]; today: string; me: string }) {
  const router = useRouter()

  return (
    <CalendarScreen
      defaultEvents={events}
      defaultDate={today}
      me={me}
      onCreate={async (event, timeZone) => (await save("/api/events", "POST", toMoments(event, timeZone))).json()}
      onUpdate={async (id, values, timeZone) => {
        await save(\`/api/events/\${id}\`, "PATCH", toMoments(values, timeZone))
      }}
      onDelete={async (id) => {
        await save(\`/api/events/\${id}\`, "DELETE")
      }}
      onRestore={async (event) => {
        await save(\`/api/events/\${event.id}/restore\`, "POST")
      }}
      onNavigate={(href) => router.push(href)}
    />
  )
}`,
    notes: [
      ONE_SHELL,
      "Click an empty day or hour to add an event there. The form opens with those times filled in.",
      "A time with a Z or an offset is a moment. It shows in timeZone, or where the reader is, and comes back in UTC after a change. A time without one is what the clock says.",
      "The times of a new event have no zone, and neither has a time given to an all day event. onCreate and onUpdate get the time zone of the calendar as their last argument, and toMoments turns the times into UTC with it. Leave toMoments out only if you store what the clock says.",
      "Deleting shows an Undo in a toast when you pass onRestore, and asks first when you do not.",
      "An event with an href gets a button that opens that page, for example the issue that is due.",
      "Below 1024px the open event is a sheet over the calendar.",
      "A change shows right away. If its callback throws or answers { error }, only that change goes back, and a message says so.",
      "A callback you leave out takes its control away. To save the whole list yourself, pass only onChange, which turns them all on.",
      "Answer the saved item in onCreate, so it gets the id of your server. The form stays open until then.",
      "The app needs a Toaster and a TooltipProvider at the root.",
    ],
    props: [
      ["defaultEvents", "TeamEvent[]", "[]", "New data in it shows. id, title, start and end, and optionally kind, where, text, who and href."],
      ["kinds", "EventKind[]", "KINDS", "What an event can be, with its colour. The first one is the default in the form."],
      ["timeZone", "string", "", "Where the clock is, such as Asia/Manila. Without it, where the reader is."],
      ["defaultDate", "string", "", "The day to start on, an ISO date. Without it, today, once the page has loaded."],
      ["defaultView", '"month" | "week" | "list"', '"month"', "The view to start with."],
      ["defaultOpenId", "string | null", "null", "The event to start with, for example from the URL."],
      ["weekStart", "0 | 1", "1", "0 for Sunday, 1 for Monday."],
      ["me", "string", '"You"', "The name of the person who is signed in. New events have them on it."],
      ["onCreate", "(event: Omit<TeamEvent, \"id\">, timeZone: string) => Promise<Partial<TeamEvent> | { error: string } | void> | void", "", "Save a new event, and answer the saved one. Its times are what the clock says in timeZone."],
      ["onUpdate", "(id: string, values: Partial<TeamEvent>, timeZone: string) => Promise<{ error: string } | void> | void", "", "Save new values of one event."],
      ["onDelete", "(id: string) => Promise<{ error: string } | void> | void", "", "Delete it."],
      ["onRestore", "(event: TeamEvent) => Promise<Partial<TeamEvent> | void> | void", "", "Bring back what was just deleted, for Undo."],
      ["onChange", "(events: TeamEvent[]) => void", "", "Called with the whole list once a change is saved."],
      ["onViewChange", "(view: CalendarView) => void", "", "Called when someone switches the view."],
      NAVIGATE,
      SEARCH,
      SHELL,
    ],
    height: 840,
  },
  {
    name: "ask-screen",
    title: "AI start",
    category: "ai",
    description: "Where a chat with an assistant starts: a box to write in, a few prompts and the chats from before.",
    usage: `"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

import { AskScreen, type RecentChat } from "@/components/screens/ask-screen"

export function AskPage({ recent }: { recent: RecentChat[] }) {
  const router = useRouter()
  const [busy, setBusy] = useState(false)

  return (
    <AskScreen
      description="It reads your issues and files, and asks before it changes anything."
      prompts={["Summarise this week", "Draft a release note"]}
      recent={recent}
      busy={busy}
      onSend={async ({ text, files, model }) => {
        const form = new FormData()
        form.append("text", text)
        form.append("model", model)
        for (const file of files) form.append("files", file)

        setBusy(true)
        try {
          const response = await fetch("/api/chats", { method: "POST", body: form })
          if (!response.ok) throw new Error("Not sent")
          const { id } = await response.json()
          router.push(\`/ask/\${id}\`)
        } finally {
          setBusy(false)
        }
      }}
      onNavigate={(href) => router.push(href)}
    />
  )
}`,
    notes: [
      ONE_SHELL,
      "Sending makes a chat on your server and goes to its page. AI chat is the screen for that page.",
      "If onSend throws or answers { error }, the message and its files go back in the box, with a line that says so.",
      "Say in the description what the assistant can read and what it asks about first. People trust the box more when they know.",
      "A prompt fills the box and does not send, so people can change it.",
      "The recent chats hide when the list is empty.",
      "The app needs a TooltipProvider at the root.",
    ],
    props: [
      ["onSend", "(message: Message) => Promise<void | ActionError> | void | ActionError", "", "Make the chat and go to its page. It gets text, files and the model id."],
      ["title", "ReactNode", '"Ask about your workspace"', "The heading above the box."],
      ["description", "ReactNode", "", "What the assistant can see and do."],
      ["prompts", "string[]", "[]", "Shown while the box is empty."],
      ["models", "Model[]", "[]", "id, name and hint. Without any there is no menu."],
      ["recent", "RecentChat[]", "[]", "Newest first: id, title, href and time, already worded."],
      ["busy", "boolean", "false", "The chat is being made."],
      NAVIGATE,
      SEARCH,
      SHELL,
    ],
    height: 760,
  },
  {
    name: "chat-screen",
    title: "AI chat",
    category: "ai",
    description: "One chat with an agent: its steps, its answers, and a card where it stops and asks before it does something.",
    usage: `"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

import { ChatScreen, type Turn } from "@/components/screens/chat-screen"

export function ChatPage({ id, title, initial }: { id: string; title: string; initial: Turn[] }) {
  const router = useRouter()
  const [turns, setTurns] = useState(initial)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")

  async function reply() {
    /* On a second try, the new reply takes the place of the last one. */
    setTurns((all) => (all.at(-1)?.role === "assistant" ? all.slice(0, -1) : all))
    setBusy(true)
    setError("")
    try {
      const response = await fetch(\`/api/chats/\${id}/reply\`, { method: "POST" })
      if (!response.ok) throw new Error("No reply")
      const turn: Turn = await response.json()
      setTurns((all) => [...all, turn])
    } catch {
      setError("The reply did not come through.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <ChatScreen
      title={title}
      turns={turns}
      busy={busy}
      error={error}
      onRetry={reply}
      onSend={async ({ text, files, model }) => {
        const form = new FormData()
        form.append("text", text)
        form.append("model", model)
        for (const file of files) form.append("files", file)

        const response = await fetch(\`/api/chats/\${id}/messages\`, { method: "POST", body: form })
        if (!response.ok) throw new Error("Not sent")
        const turn: Turn = await response.json()
        setTurns((all) => [...all, turn])
        reply()
      }}
      onDecide={async (turn, decision, always) => {
        const response = await fetch("/api/approvals", { method: "POST", body: JSON.stringify({ turn, decision, always }) })
        if (!response.ok) throw new Error("Not saved")
      }}
      onNavigate={(href) => router.push(href)}
    />
  )
}`,
    notes: [
      ONE_SHELL,
      "You keep the turns. Add one when someone sends, and replace the last one with a longer text as the reply streams in.",
      "A message that does not reach your server goes back in the box, so let onSend throw. When the message is there and the reply fails, set error, and the thread shows it with Try again.",
      "A turn is plain data: text, and optionally files, steps, seconds and approval. You can store it as JSON.",
      "Save the answer to an approval as its decision, so the card is still answered after a reload.",
      "The card is only the question. Check on your server that the action was allowed before you run it.",
      "Replies are plain text until you pass renderText with your markdown renderer.",
      "The app needs a TooltipProvider at the root.",
    ],
    props: [
      ["onSend", "(message: Message) => Promise<void | ActionError> | void | ActionError", "", "Send it: text, files and the model id. If it fails, the message goes back in the box."],
      ["title", "ReactNode", '"Chat"', "The name of the chat, in the bar."],
      ["turns", "Turn[]", "[]", "Oldest first: id, role, text, and optionally files, steps, seconds and approval."],
      ["busy", "boolean", "false", "A reply is on its way."],
      ["error", "ReactNode", "", "Why the last reply did not come, for the reader."],
      ["onStop", "() => void", "", "Called by the stop button."],
      ["onRetry", "() => void", "", "Ask for the last reply again. Without it the button is hidden."],
      ["onDecide", "(turn: string, decision: Decision, always: boolean) => Promise<void | ActionError> | void | ActionError", "", "Save the answer on a card. If it fails, the card stays open and says so. Without it the cards have no buttons."],
      ["models", "Model[]", "[]", "id, name and hint. Without any there is no menu."],
      ["renderText", "(text: string) => ReactNode", "", "Turns a reply into markup."],
      NAVIGATE,
      SEARCH,
      SHELL,
    ],
    height: 800,
  },
  {
    name: "settings-screen",
    title: "Settings",
    category: "settings",
    description: "Four settings pages in one: general, members, billing and API keys, with the danger zone at the end of the first.",
    usage: `"use client"

import { usePathname, useRouter } from "next/navigation"

import type { ApiKey } from "@/components/blocks/api-keys"
import type { Member } from "@/components/blocks/team-members"
import { SettingsScreen } from "@/components/screens/settings-screen"

type Props = Pick<React.ComponentProps<typeof SettingsScreen>, "shell" | "groups" | "billing"> & { members?: Member[]; keys?: ApiKey[] }

async function send(method: string, url: string, body?: object) {
  const response = await fetch(url, { method, body: JSON.stringify(body) })
  if (!response.ok) throw new Error("Not saved")
  return response
}

/* Render it from app/settings/[[...page]]/page.tsx, so each page has a URL. */
export function SettingsPage({ shell, groups, billing, members, keys }: Props) {
  const router = useRouter()

  return (
    <SettingsScreen
      current={usePathname()}
      onNavigate={(href) => router.push(href)}
      shell={shell}
      groups={groups}
      onSave={async (id, value) => {
        await send("PATCH", "/api/settings", { [id]: value })
      }}
      members={{
        defaultMembers: members,
        onInvite: async ({ email, role }) => (await send("POST", "/api/members", { email, role })).json(),
        onRemove: async (id) => {
          await send("DELETE", \`/api/members/\${id}\`)
        },
      }}
      billing={{ ...billing, onChangePlan: () => router.push("/plans") }}
      apiKeys={{
        defaultKeys: keys,
        onCreate: async (name) => (await send("POST", "/api/keys", { name })).json(),
        onRevoke: async (id) => {
          await send("DELETE", \`/api/keys/\${id}\`)
        },
      }}
      danger={{
        actions: [{ id: "delete", title: "Delete the workspace", text: "This can't be undone.", button: "Delete workspace", question: "Delete Acme?", confirm: "acme" }],
        onConfirm: async (id) => {
          await send("POST", \`/api/workspace/\${id}\`)
        },
      }}
    />
  )
}`,
    notes: [
      ONE_SHELL,
      "Each page has its own href, so people can link to it and the back button works. Pass the path as current.",
      "The pages are in PAGES at the top of the file. To add one, add a line there and a case in the list under it.",
      "members, billing, apiKeys and danger each take the props of that block, so their pages list what you can pass. Leave members, billing or apiKeys out and that page is not listed. Pass them while their data loads too.",
      "Every setting saves on its own. If onSave throws or answers { error }, the row goes back and says so. The app needs a TooltipProvider at the root.",
    ],
    props: [
      ["current", "string", '"/settings"', "The href of the open page."],
      ["groups", "ComponentProps<typeof SettingsGroup>[]", "[]", "The cards on the general page. Each one is a Settings group."],
      ["onSave", "(id: string, value: string | boolean) => Promise<void> | void", "", "Called with one setting's new value. Throw if it was not saved."],
      ["apiKeys", "ComponentProps<typeof ApiKeys>", "", "Props for the API keys block."],
      ["danger", "ComponentProps<typeof DangerZone>", "", "Props for the Danger zone block, at the end of the general page. onConfirm is required."],
      ["members", "ComponentProps<typeof TeamMembers>", "", "Props for the Team members block."],
      ["billing", "ComponentProps<typeof Billing>", "", "Props for the Billing and usage block."],
      ["shell", "ShellOptions", "", "The user, the workspaces, the links and the rest of the App shell."],
      NAVIGATE,
      SEARCH,
      SHELL,
    ],
    height: 860,
  },
  {
    name: "plans-screen",
    title: "Choose a plan",
    category: "settings",
    description: "The plans on a page of their own, with a table of what each one has and the questions people ask before they pay.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import type { PlanOption } from "@/components/blocks/plan-picker"
import { PlansScreen, type CompareRow } from "@/components/screens/plans-screen"

type Choice = { id: string; per: "month" | "year" }
type Props = { plans: PlanOption[]; compare: CompareRow[]; current?: Choice; planned?: Choice; seats: number; renews?: string }

export function PlansPage({ plans, compare, current, planned, seats, renews }: Props) {
  const router = useRouter()

  return (
    <PlansScreen
      picker={{
        plans,
        seats,
        renews,
        defaultCurrent: current,
        defaultPlanned: planned,
        onChange: async (plan, per) => {
          const response = await fetch("/api/billing/plan", { method: "POST", body: JSON.stringify({ plan, per }) })
          if (!response.ok) return "The card was declined. Update it and try again."
        },
      }}
      compare={compare}
      onNavigate={(href) => router.push(href)}
    />
  )
}`,
    notes: [
      "Open it from onChangePlan in the Billing and usage block.",
      "picker takes the props of the Plan picker block, so its page lists what you can pass.",
      "The columns of the table are your plans. Each row has a value for every plan id: true, false, or a short text.",
      "A plan that a row leaves out has an empty cell, not a No.",
      "The questions make promises about billing, so write your own. Without them there is no such part.",
      "The app needs a Toaster at the root.",
    ],
    props: [
      ["picker", "ComponentProps<typeof PlanPicker>", "", "Props for the Plan picker block. plans is required."],
      ["compare", "CompareRow[]", "[]", "The table: label, and values by plan id. Without rows there is no table."],
      ["questions", "{ q: string; a: ReactNode }[]", "[]", "The questions at the end."],
      ["title", "ReactNode", '"Choose a plan"', "The heading."],
      ["description", "ReactNode", '"Every plan is for the whole workspace. You can change it at any time."', "One line under it."],
      ["back", "{ label: string; href: string }", "Billing", "The page it was opened from."],
      NAVIGATE,
    ],
    height: 860,
  },
  {
    name: "status-screen",
    title: "Not found and errors",
    category: "status",
    description: "One page for when there is no page: a wrong link, something that broke, or a page this account can't open.",
    usage: `"use client"

/* This is app/error.tsx. In app/not-found.tsx, render <StatusScreen appName="Acme" /> on its own. */
import { StatusScreen } from "@/components/screens/status-screen"

export default function ErrorPage({ error, retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return <StatusScreen appName="Acme" kind="error" reference={error.digest} onRetry={retry} homeHref="/" homeLabel="Go home" />
}`,
    notes: [
      "In Next.js, use it in app/not-found.tsx, app/error.tsx and, for no-access, in the page itself or in app/forbidden.tsx.",
      "Say no-access only for a page people may know about. If its name is a secret, show not-found.",
      "The reference is what people send you, so make it something you can find in your logs. In Next.js that is error.digest.",
      "Send a request for access to an owner from onAsk. The screen then says you did. If it throws or answers { error }, it says why not.",
      "Each action shows up only when you pass it. The way home is always there.",
    ],
    props: [
      ["kind", '"not-found" | "error" | "no-access"', '"not-found"', "What went wrong. It picks the icon, the text and the actions."],
      ["title", "ReactNode", "", "In place of the title for that kind."],
      ["text", "ReactNode", "", "In place of the text for that kind."],
      ["onBack", "() => void", "", "Go back one page, for not-found."],
      ["onRetry", "() => Promise<void> | void", "", "Load the page again, for error. If it throws, a line says it still does not load."],
      ["reference", "string", "", "The id of the error in your logs, with a copy button."],
      ["onAsk", "() => Promise<void> | void", "", "Ask an owner for access, for no-access."],
      ["email", "string", "", "The account that is signed in, for no-access."],
      ["onSwitch", "() => void", "", "Sign in with another account, for no-access."],
      ["homeHref, homeLabel", "string", '"/overview", "Go to the overview"', "Where the way home goes, and what it says."],
      ["helpHref", "string", '"/help"', "The link in the bar."],
      ["appName", "string", "", "The name in the bar."],
      ["logo", "ReactNode", "the first letter", "Your mark, beside the name."],
      NAVIGATE,
    ],
    height: 760,
  },
];

export const SCREEN_COUNT = SCREENS.length;

export function findScreen(name: string) {
  return SCREENS.find((s) => s.name === name);
}

export function screensIn(id: ScreenCategory) {
  return SCREENS.filter((s) => s.category === id);
}
