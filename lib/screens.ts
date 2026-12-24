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
    name: "focus-issues-screen",
    title: "Focus issues",
    category: "workspace",
    description: "An issue tracker for a team that works from the keyboard: a dense list and a board, filters, many changes at once, an issue page and an inbox on the same data. Studied from Linear.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { FocusIssuesScreen, type FocusIssue, type FocusNotification, type FocusPerson } from "@/components/screens/focus-issues-screen"

async function send(method: string, url: string, body: object) {
  const response = await fetch(url, { method, body: JSON.stringify(body) })
  if (!response.ok) return { error: "Your change was not saved. Try again." }
  return response.json()
}

export function IssuesPage({ issues, inbox, people, me }: { issues: FocusIssue[]; inbox: FocusNotification[]; people: FocusPerson[]; me: FocusPerson }) {
  const router = useRouter()

  return (
    <FocusIssuesScreen
      appName="Acme"
      team={{ name: "Web", key: "WEB" }}
      issues={issues}
      notifications={inbox}
      people={people}
      me={me}
      onCreate={(issue) => send("POST", "/api/issues", issue)}
      onUpdate={(id, values, entry) => send("PATCH", "/api/issues/" + id, { values, entry })}
      onDelete={(ids) => send("DELETE", "/api/issues", { ids })}
      onRestore={(gone) => send("POST", "/api/issues/restore", { ids: gone.map((issue) => issue.id) })}
      onNotificationUpdate={(ids, values) => send("PATCH", "/api/inbox", { ids, values })}
      onNotificationDelete={(ids) => send("DELETE", "/api/inbox", { ids })}
      onNavigate={(href) => router.push(href)}
    />
  )
}`,
    notes: [
      "The list, the board, the issue page and the inbox read one list of issues. A status you change in the inbox is changed in the list too.",
      "Every property of a row opens its picker with a click or a key: S, A, P, L, and Shift with P, D or E. A number takes the value beside it. Press ? for all the keys.",
      "Each change shows at once and saves through onUpdate, one call for each issue. When a save fails, only that issue goes back, and a toast says why.",
      "onUpdate also gets the line the screen wrote in the activity, such as a comment or a new status. Save it with the issue, or write your own on the server.",
      "Command Z takes back the last change. Without onRestore a deleted issue can't come back, so the screen asks before it deletes.",
      "A callback you leave out takes its controls away. With no callbacks the screen only reads. onChange alone turns every change on.",
      "You can drag rows between groups, and inside a group when the order is Manual. Option, Shift and an arrow key do the same.",
      "It has a look of its own, set at the top of the file, light and dark. It changes nothing outside this screen. Inter comes from a font package.",
      "On a phone the sidebar is a drawer and a bar at the bottom has the pages. Hold a row for its menu, and choose Select there to change many.",
      "Projects, views and goals in the sidebar are links to pages of yours. The screen does not have those pages.",
    ],
    props: [
      ["me", "FocusPerson", "", "The person who is signed in. Needed."],
      ["issues", "FocusIssue[]", "[]", "Every issue of the team. New data in it shows."],
      ["notifications", "FocusNotification[]", "[]", "What is in the inbox. Each one names the issue it is about."],
      ["statuses", "FocusStatus[]", "six samples", "id, name, kind and progress, in the order work goes through them."],
      ["people", "FocusPerson[]", "[]", "Who issues can be given to."],
      ["labels", "FocusLabel[]", "[]", "id, name and color."],
      ["projects", "FocusProject[]", "[]", "id, name and color."],
      ["team", "FocusTeam", "{ name: \"Issues\", key: \"ISS\" }", "Its name, the letters before a number, and its mark."],
      ["onCreate", "(issue: FocusDraft) => FocusIssue | SaveAnswer", "", "Save a new issue. Answer the saved one, so it gets the id and the key of your server. May be async."],
      ["onUpdate", "(id: string, values: Partial<FocusIssue>, entry?: FocusActivity) => SaveAnswer", "", "Save new values of one issue. entry is the line for its activity. May be async."],
      ["onDelete", "(ids: string[]) => SaveAnswer", "", "Delete them. May be async."],
      ["onRestore", "(issues: FocusIssue[]) => FocusIssue[] | SaveAnswer", "", "Bring back what was deleted. Without it Delete asks first."],
      ["onChange", "(issues: FocusIssue[]) => void", "", "Called with every issue once a change is saved. On its own it turns every change on."],
      ["onNotificationUpdate", "(ids: string[], values: Partial<FocusNotification>) => SaveAnswer", "", "Read, unread or snoozed."],
      ["onNotificationDelete", "(ids: string[]) => SaveAnswer", "", "Take them out of the inbox."],
      ["onNotificationRestore", "(notifications: FocusNotification[]) => FocusNotification[] | SaveAnswer", "", "Bring them back, for Undo."],
      ["onPlaceChange", "(place: FocusPlace) => void", "", "The page, the tab and the open issue. Put it in the address."],
      ["onDisplayChange", "(display: FocusDisplay) => void", "", "Save it, and pass it as defaultDisplay next time."],
      ["issueHref", "(issue: FocusIssue) => string", "\"/issues/\" and its key", "The address of an issue, for the links people copy."],
      ["defaultPage", "\"issues\" | \"mine\" | \"inbox\"", "\"issues\"", "Where it starts."],
      ["defaultTab", "FocusTab", "\"all\", or \"assigned\" on mine", "all, active or backlog. On mine: assigned, created or subscribed."],
      ["defaultOpenId", "string | null", "null", "The issue it starts with."],
      ["defaultNotificationId", "string | null", "null", "The notification it starts with, on the inbox."],
      ["defaultFilters", "FocusFilter[]", "[]", "field, values and not."],
      ["defaultDisplay", "Partial<FocusDisplay>", "a list by status", "Layout, grouping, order, and what a row shows."],
      ["defaultSelected", "string[]", "[]", "Issues that start selected."],
      ["defaultPanel", "FocusPanel", "", "What starts open: create, command, display, filter, menu or keys."],
      ["loading", "boolean", "false", "Shows grey rows in place of the list."],
      ["error", "string", "", "Why the issues did not load."],
      ["onRetry", "() => void", "", "Shows Try again under the error."],
      ["now", "string", "the browser's clock", "The moment to count from, ISO."],
      ["timeZone", "string", "\"UTC\"", "Where the days begin, such as Asia/Manila."],
      ["links", "FocusLinks[]", "[]", "More links in the sidebar, in sections."],
      ["teamLinks", "FocusLinks[\"links\"]", "[]", "More links under the team."],
      ["onNavigate", "(href: string) => void", "", "Go to a page of your app. Without it the links are plain links."],
      ["onSignOut", "() => void", "", "Shows Log out in the menu at the top."],
      ["appName", "string", "\"Plain\"", "The name at the top."],
      ["logo", "ReactNode", "", "Your mark, before the name."],
      ["className", "string", "", "On the outer element."],
    ],
    height: 900,
    mode: "light",
    source: {
      name: "Linear's issue list, issue page and inbox",
      href: "https://linear.app/homepage",
      text: "The layout, the sizes, the spacing and the colours were measured on captures of the app, light and dark. The app itself needs an account and was not opened. The font, the speed of a highlight, the focus ring and the shortcuts were read in December 2026 on the public home page and in the public docs. The words, the drawn marks, the icons, the sample data, a few darker greys and the slower motions are ours.",
    },
  },
  {
    name: "thread-issue-screen",
    title: "Thread issue",
    category: "workspace",
    description: "The issues of a project: one issue with comments and events on a timeline, settings with pickers beside it, a markdown composer with a preview, sub-issues, a list you filter by typing, and a page for a new one. Studied from GitHub.",
    usage: `"use client"

import * as React from "react"
import { useRouter } from "next/navigation"

import { ThreadIssueScreen, type ThreadIssue, type ThreadLabel, type ThreadPerson } from "@/components/screens/thread-issue-screen"

async function send(method: string, url: string, body?: object) {
  const response = await fetch(url, { method, body: body && JSON.stringify(body) })
  if (!response.ok) return { error: "The server did not save it." }
}

type Props = { issues: ThreadIssue[]; me: ThreadPerson; people: ThreadPerson[]; labels: ThreadLabel[]; open?: string }

export function IssuesPage({ issues, me, people, labels, open }: Props) {
  const router = useRouter()

  return (
    <ThreadIssueScreen
      issues={issues}
      me={me}
      people={people}
      labels={labels}
      owner="acme"
      repo="website"
      defaultView={open ? "issue" : "list"}
      defaultIssue={open}
      onNavigate={(href) => router.push(href)}
      onCreateIssue={(issue) => send("POST", "/api/issues", issue)}
      onUpdateIssue={(id, changes, events) => send("PATCH", \`/api/issues/\${id}\`, { changes, events })}
      onDeleteIssue={(id) => send("DELETE", \`/api/issues/\${id}\`)}
      onCreateComment={(issue, comment) => send("POST", \`/api/issues/\${issue}/comments\`, comment)}
      onUpdateComment={(issue, comment, changes) => send("PATCH", \`/api/issues/\${issue}/comments/\${comment}\`, changes)}
      onDeleteComment={(issue, comment) => send("DELETE", \`/api/issues/\${issue}/comments/\${comment}\`)}
      onReact={(issue, comment, reaction, on) => send(on ? "PUT" : "DELETE", \`/api/issues/\${issue}/reactions\`, { comment, reaction })}
    />
  )
}`,
    notes: [
      "One install has the issue, the list and the page for a new issue. defaultView and defaultIssue open it on any of them, and onViewChange says when the person moves, so you can keep the address in step.",
      "Pass issues and the screen keeps the list. Pass items instead when your app keeps it. Every change shows at once. If your callback throws or answers { error }, the screen puts the old value back and shows the message.",
      "onUpdateIssue gets the lines for the timeline as its third value, such as who added which label. Save them with the change, or the line is gone after a reload.",
      "Answer { id } from onCreateIssue or onCreateComment, and the id of your server takes the place of the one made in the browser.",
      "The text is markdown. A small renderer in the file draws headings, lists, task lists, tables, code, quotes, notes, links, pictures, @people and #numbers as React elements. It never writes HTML from a string, so tags in a comment show as text. Links with any other address than http, https, mailto, tel, / or # stay plain text.",
      "Labels and types take any color of six digits. The screen works out text that can be read on it, in light and dark.",
      "The query of the list knows is, state, author, assignee, label, milestone, project, type, mentions, no and sort. A minus before a word leaves it out. All of it runs in the browser on the issues you pass.",
      "Without onUpload nobody can add a file. The other controls also go away when nothing would save them, so a page for reading needs no other version.",
      "Single keys work while no field has the focus: C, L, A, M, P, T, E, R and U, and J, K and X in the list. The question mark shows them all.",
      "It has a look of its own, set at the top of the file, for light and dark. It changes nothing outside this screen. The font is the one of the device.",
      "The page scrolls with the window. Put the screen on a page of its own, without another header above it.",
    ],
    props: [
      ["issues", "ThreadIssue[]", "[]", "The list to start with, when the screen keeps it."],
      ["items", "ThreadIssue[]", "", "Your list, when your app keeps it. Use it with onChange."],
      ["onChange", "(issues: ThreadIssue[]) => void", "", "The whole list after each change."],
      ["me", "ThreadPerson", "", "The person signed in. Without it nobody can comment or react."],
      ["people", "ThreadPerson[]", "[]", "id, login and name, and if you like a color, an avatar and a role such as Maintainer."],
      ["labels", "ThreadLabel[]", "[]", "id, name, color and description."],
      ["milestones", "ThreadMilestone[]", "[]", "id, title, a due day and the progress from 0 to 100."],
      ["types", "ThreadType[]", "[]", "id, name, color and description, such as Bug."],
      ["projects", "ThreadProject[]", "[]", "id, title and statuses."],
      ["pulls", "ThreadPull[]", "[]", "The pull requests an issue can be linked to."],
      ["savedReplies", "ThreadReply[]", "[]", "Texts behind the last button of the toolbar."],
      ["template", "string", "\"\"", "Fills in the text of a new issue."],
      ["owner, repo", "string", "\"\", \"Project\"", "The name at the top."],
      ["private", "boolean", "false", "Draws a lock before the name."],
      ["repos", "ThreadLink[]", "[]", "The other projects, behind the arrow beside the name."],
      ["tabs", "ThreadLink[]", "[]", "The tabs under the name. The one with href issues is this screen. The ones that do not fit go behind More."],
      ["shortcuts", "ThreadLink[]", "[]", "The square buttons at the top."],
      ["links, accountLinks", "ThreadLink[]", "[]", "The menu behind the first button, and the one behind the picture of the person signed in."],
      ["appName, logo, homeHref", "string, ReactNode, string", "\"Plain\", none, \"/\"", "The mark at the top and where it goes."],
      ["loading", "boolean", "false", "Shows the shape of the page."],
      ["error, onRetry", "string, () => void", "", "Why the issues did not load, and what Try again does."],
      ["defaultView", "\"issue\" | \"list\" | \"new\"", "\"issue\"", "Where it starts. Without defaultIssue it starts on the list."],
      ["defaultIssue", "string", "", "The id of the issue to open."],
      ["defaultQuery", "string", "\"is:issue state:open\"", "The query of the list."],
      ["defaultDraft", "string", "", "A comment that was typed and not sent, for the issue that opens first."],
      ["defaultPanel", "ThreadIssuePanel", "", "Opens a panel at the start: labels, assignees, close, edit, preview, sub-issue, search, keys or selected."],
      ["now", "string", "the clock of the device", "The time it is, as an ISO time."],
      ["issueHref", "(number: number) => string", "/issues/ and the number", "The address of an issue, for links and Copy link."],
      ["onNavigate", "(href: string) => void", "", "Called for links that leave the screen."],
      ["onViewChange", "(view: ThreadIssueView, issue?: string) => void", "", "Called when the screen shows another page."],
      ["onCreateIssue", "(issue: ThreadIssue) => SaveAnswer | { id }", "", "Save a new issue. It may answer the saved one."],
      ["onUpdateIssue", "(id: string, changes: ThreadIssueChanges, events: ThreadEvent[]) => SaveAnswer", "", "Save what changed, and the lines it adds to the timeline."],
      ["onDeleteIssue", "(id: string) => SaveAnswer", "", "Delete an issue. The screen has asked first."],
      ["onCreateComment", "(issue: string, comment: ThreadComment) => SaveAnswer | { id }", "", "Save a new comment."],
      ["onUpdateComment", "(issue: string, comment: string, changes: Partial<ThreadComment>) => SaveAnswer", "", "Save a comment that was edited, hidden or shown again."],
      ["onDeleteComment", "(issue: string, comment: string) => SaveAnswer", "", "Delete a comment. The screen has asked first."],
      ["onReact", "(issue: string, comment: string | null, reaction: ThreadReaction, on: boolean) => SaveAnswer", "", "Add or take back a reaction. comment is null for the text at the top."],
      ["onUpload", "(file: File) => Promise<string>", "", "Save a file and answer its address. Without it no files can be added."],
      ["className", "string", "", "Classes for the outer element."],
    ],
    height: 900,
    mode: "light",
    source: {
      name: "GitHub's issue page, issue list and new issue page",
      href: "https://github.com/primer/react/issues",
      text: "The layout, sizes, type, colours and motion of the issue page and the list were read signed out on public repositories in December 2026, in light and dark. The controls of a person who is signed in, such as the pickers, the composer and the page for a new issue, were measured on captures of the app. The words, the sample issue, the icons, the darker edges of the fields and the parts of the phone that need an account are ours.",
    },
  },
  {
    name: "wallpaper-board-screen",
    title: "Wallpaper board",
    category: "workspace",
    description: "A board over a full wallpaper: lists of cards you drag, colour labels, covers and dates, a card window with checklists and comments, a table, an inbox and a planner. Studied from Trello.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { WallpaperBoardScreen, type BoardLabel, type BoardList, type BoardPerson, type WallpaperBoard, type WallpaperCard } from "@/components/screens/wallpaper-board-screen"

async function send(url: string, method: string, body: object = {}) {
  const response = await fetch(url, { method, body: JSON.stringify(body) })
  if (!response.ok) return { error: "The server did not answer." }
  return response.json()
}

type Data = { board: WallpaperBoard; boards: WallpaperBoard[]; lists: BoardList[]; cards: WallpaperCard[]; labels: BoardLabel[]; people: BoardPerson[]; me: string }

export function BoardPage({ board, boards, lists, cards, labels, people, me }: Data) {
  const router = useRouter()

  return (
    <WallpaperBoardScreen
      appName="Acme"
      board={board}
      boards={boards}
      defaultLists={lists}
      defaultCards={cards}
      defaultLabels={labels}
      people={people}
      me={me}
      onCardCreate={(card, before) => send("/api/cards", "POST", { card, before })}
      onCardUpdate={(id, values) => send(\`/api/cards/\${id}\`, "PATCH", values)}
      onCardMove={(id, place) => send(\`/api/cards/\${id}/place\`, "PUT", place)}
      onCardDelete={(id) => send(\`/api/cards/\${id}\`, "DELETE")}
      onListCreate={(list, before) => send("/api/lists", "POST", { list, before })}
      onListUpdate={(id, values) => send(\`/api/lists/\${id}\`, "PATCH", values)}
      onListMove={(id, before) => send(\`/api/lists/\${id}/place\`, "PUT", { before })}
      onBoardUpdate={(values) => send(\`/api/boards/\${board.id}\`, "PATCH", values)}
      onBoardOpen={(id) => router.push(\`/boards/\${id}\`)}
      onNavigate={(href) => router.push(href)}
    />
  )
}`,
    notes: [
      "One install has the board, the table, the inbox, the planner, the card window, quick edit, the filter, the menus and the board window. They all read the same cards, so a step you tick in the window counts on the card behind it.",
      "Drag a card or a list with the mouse, or hold it for a moment with a finger. The board scrolls by itself near an edge, and Escape puts it back. Without a mouse, Shift and an arrow moves the card that has the focus.",
      "Every change shows at once and is saved after. If your callback throws or answers { error }, the change goes back and a toast says why. Answer the saved card from onCardCreate, and its id replaces the temporary one.",
      "A control whose callback is missing is not drawn. Without onCardMove no card can be dragged, and with no callbacks at all the board is one to read.",
      "The ten wallpapers are code: six drawings and four gradients, no image files. Pass your own in wallpapers. background takes any CSS background, so a photo works too. Set tone to light when dark words read better on it.",
      "The inbox is a list with the id inbox. Give a card that listId and only the inbox shows it. Filter those cards to the person who is signed in on your server.",
      "Days are strings such as 2026-12-14, and times such as 2026-12-18T17:00, in the time of the reader. Change them to your own time zone where you save them.",
      "description takes headings, lists, bold, italic, code and links, written as plain text. The screen builds the elements itself and never puts your HTML on the page. A link opens only when it starts with http, https, mailto, tel, / or #.",
      "Press ? for all the keys. They work on the card under the pointer or the one with the focus, and they are off while you type. Undo with Z covers cards and lists until the page reloads.",
      "It has a look of its own, set at the top of the file: colours for light and dark, corners and shadows. The font is Inter from its own package. Nothing outside this screen changes.",
      "The board draws every card it gets. We dragged with 526 cards and it held 60 frames a second. For thousands, archive the old ones or send fewer.",
    ],
    props: [
      ["board", "WallpaperBoard", "", "The open board: id, title, wallpaper, starred, visibility, team and recent. A new id starts the screen again."],
      ["defaultLists", "BoardList[]", "[]", "id, title, color, folded and archived for each list, in order."],
      ["defaultCards", "WallpaperCard[]", "[]", "Every card, in order. listId says which list it is in, and inbox is the inbox. It can hold a description, labelIds, memberIds, start, due, done, a cover, checklists, links, notes and a plan."],
      ["defaultLabels", "BoardLabel[]", "[]", "id, name and one of ten colours for each label."],
      ["boards", "WallpaperBoard[]", "[]", "Every board, for the board window and the search."],
      ["people", "BoardPerson[]", "[]", "id, name, handle and color for everybody on the board."],
      ["me", "string", "", "The id of the person who is signed in. Without it nobody can comment or join a card."],
      ["events", "PlannerEvent[]", "[]", "What is in their calendar. The planner shows it and changes nothing about it."],
      ["wallpapers", "Wallpaper[]", "ten drawn ones", "id, name, background and tone for each."],
      ["covers", "{ id: string; name: string; background: string }[]", "[]", "Pictures the cover menu offers beside the colours."],
      ["now", "string", "the clock", "The local time, such as 2026-12-16T10:30. It decides what is late."],
      ["onCardCreate", "(card: WallpaperCard, before: string | null) => Created<WallpaperCard>", "", "Save a new card. before is the card it goes above, or null for the end. Answer the saved card."],
      ["onCardUpdate", "(id: string, values: Partial<WallpaperCard>) => SaveAnswer", "", "Save the values that changed: the title, labels, dates, checklists, comments, done or archived."],
      ["onCardMove", "(id: string, place: CardPlace) => SaveAnswer", "", "Save the new place: listId, and the card it is above."],
      ["onCardDelete", "(id: string) => SaveAnswer", "", "Delete an archived card for good."],
      ["onListCreate", "(list: BoardList, before: string | null) => Created<BoardList>", "", "Save a new list. Answer the saved list."],
      ["onListUpdate", "(id: string, values: Partial<BoardList>) => SaveAnswer", "", "Save the title, the colour, folded or archived."],
      ["onListMove", "(id: string, before: string | null) => SaveAnswer", "", "Save the new place of a list."],
      ["onLabelCreate", "(label: BoardLabel) => Created<BoardLabel>", "", "Save a new label. Answer the saved label."],
      ["onLabelUpdate", "(id: string, values: Partial<BoardLabel>) => SaveAnswer", "", "Save the name or the colour of a label."],
      ["onLabelDelete", "(id: string) => SaveAnswer", "", "Delete a label. It goes from every card."],
      ["onCardsChange", "(cards: WallpaperCard[]) => void", "", "Every card, once a change is saved. On its own it turns on every change to cards, for an app that saves the whole board."],
      ["onListsChange", "(lists: BoardList[]) => void", "", "The same for lists."],
      ["onLabelsChange", "(labels: BoardLabel[]) => void", "", "The same for labels."],
      ["onBoardUpdate", "(values: Partial<WallpaperBoard>) => SaveAnswer", "", "Save the title, the wallpaper, the star or who can see it."],
      ["onBoardOpen", "(id: string) => void", "", "Another board was picked. Load it and pass its data."],
      ["onBoardCreate", "(board: { title: string; wallpaper: string }) => SaveAnswer", "", "Make a board. Without it there is no Create a board."],
      ["onInvite", "(email: string) => SaveAnswer", "", "Send an invitation. Without it there is no Share button."],
      ["onNotifications", "() => void", "", "Shows the bell, and runs when it is pressed."],
      ["unread", "boolean", "false", "Puts a dot on the bell."],
      ["onViewChange", "(view: WallpaperBoardView) => void", "", "Called with board or table, to keep the address in step."],
      ["onNavigate", "(href: string) => void", "", "Go to a page with your router, in place of a full page load."],
      ["homeHref", "string", "", "Where the grid button at the top goes."],
      ["helpHref", "string", "", "Where the question mark goes."],
      ["accountHref", "string", "", "Where your picture at the top goes."],
      ["loading", "boolean", "false", "Shows grey lists while the board loads."],
      ["error", "string", "", "Why the board did not open. It takes the place of the lists."],
      ["onRetry", "() => void", "", "Shows Try again under the error."],
      ["defaultView", "\"board\" | \"table\"", "\"board\"", "Where it starts."],
      ["defaultPanes", "(\"inbox\" | \"planner\" | \"board\")[]", "[\"board\"]", "Which panes are open at the start. A phone shows one at a time."],
      ["defaultOpenId", "string | null", "null", "The card that is open at the start, from the address."],
      ["defaultNames", "boolean", "false", "Start with the names on the labels."],
      ["defaultFilter", "Partial<BoardFilter>", "", "Start with a filter: words, members, status, due and labels."],
      ["defaultShow", "WallpaperBoardShow", "", "What is open at the start: filter, menu, wallpapers, boards, create, share, list, compose, quick or keys."],
      ["appName", "string", "\"Plain\"", "The name at the top."],
      ["logo", "ReactNode", "", "Your mark, before the name."],
      ["className", "string", "", "Classes for the outer element."],
    ],
    height: 900,
    mode: "light",
    source: {
      name: "Trello's public boards, signed out",
      href: "https://trello.com/b/nC8QJJoZ/trello-development-roadmap",
      text: "The board bar, the lists, the cards, the labels, the badges, the card window, the filter, the board menu, the colours and the motion of what opens follow live public boards, read signed out in December 2026. The top bar, the inbox, the planner, the table, quick edit, the list menu and the board window come from captures of the app. The wallpapers, the drawings, the words, the timing of the drag and the phone layout are ours.",
    },
  },
  {
    name: "rainbow-projects-screen",
    title: "Rainbow projects",
    category: "workspace",
    description: "A work board in loud flat cells, with groups, a palette of status labels, deadlines and sums under every group, all changed in place by mouse or keyboard. The same rows are a timeline, a gantt, a kanban and charts. Studied from monday.com.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { RainbowProjectsScreen, type RainbowColumn, type RainbowGroup, type RainbowItem, type RainbowPerson } from "@/components/screens/rainbow-projects-screen"

async function send(method: string, url: string, body?: object) {
  const response = await fetch(url, { method, body: body && JSON.stringify(body) })
  if (!response.ok) return { error: "The change was not saved. Try again." }
}

type Data = { items: RainbowItem[]; groups: RainbowGroup[]; columns: RainbowColumn[]; people: RainbowPerson[] }

export function BoardPage({ me, data }: { me: string; data: Data }) {
  const router = useRouter()

  return (
    <RainbowProjectsScreen
      {...data}
      board={{ name: "Night market" }}
      me={me}
      noun="task"
      views={[
        { id: "main", name: "Main table", kind: "table" },
        { id: "kanban", name: "Kanban", kind: "kanban" },
      ]}
      onCreate={(item) => send("POST", "/api/items", item)}
      onUpdate={(id, changes) => send("PATCH", \`/api/items/\${id}\`, changes)}
      onDelete={(ids) => send("DELETE", "/api/items", { ids })}
      onRestore={(items) => send("POST", "/api/items/restore", { items })}
      onPost={(item, update, to) => send("POST", \`/api/items/\${item}/updates\`, { ...update, to })}
      onNavigate={(href) => router.push(href)}
    />
  )
}`,
    notes: [
      "One install has the table, the timeline, the gantt, the kanban, the charts and the item panel. They share one list of items, so a change in one tab shows in the others.",
      "You choose the columns. A column is people, a status, a date, a timeline, a number, a text or a checkbox. values in an item holds one value for each column, by the id of the column.",
      "Mark one label of a status with done. The date next to it is then struck through, a late one stops being late, and the progress in the charts counts it.",
      "The sum, the average or the count under a number follows what you can see, so it changes with the filter.",
      "Every callback may be async. The board shows the change at once. If the save throws or answers { error }, the old value comes back and a toast says why. In the demo a budget over $50,000 fails, so you can see it.",
      "A control without its callback is not drawn. Without onUpdate the board is read only.",
      "Undo works for cells, names, moves, new rows and deleted rows. A deleted row comes back through onRestore, or through onCreate if you leave that out.",
      "Filters, sorting and hidden columns stay with a tab until the page is left. onViewsChange saves them into the tab or into a new one.",
      "Items, groups and columns are sorted by order. A moved one gets a number between its neighbours, so only that one is saved.",
      "Labels, groups and people take one of 28 colours by name. Text on a fill that white cannot be read on, such as green, orange or sky, is a deep shade of the same colour.",
      "With several rows selected, a change to one of their cells changes all of them. The bar at the bottom copies, exports, moves and deletes them, and sets their status.",
      "Paste a list of lines into the last row of a group and every line becomes a row.",
      "On a phone the names stay in view while the table scrolls, a round button adds a row, and an item covers the page. Rows are moved from their menu there, not by dragging.",
      "It has a look of its own, light and dark, set at the top of the file. It loads Figtree and Poppins and changes nothing outside this screen.",
    ],
    props: [
      ["items", "RainbowItem[]", "[]", "The rows: id, name, group, order and values. updates and log fill the panel at the side."],
      ["groups", "RainbowGroup[]", "[]", "id, name, color and order for each group."],
      ["columns", "RainbowColumn[]", "[]", "id, name, kind and order. labels for a status, unit and summary for a number, help for the small i, width in pixels."],
      ["people", "RainbowPerson[]", "[]", "id, name, color and role. They are in the people cells, the person filter and the mentions."],
      ["me", "string", "", "The id of the person who is signed in."],
      ["board", "{ name: string; about?: string; starred?: boolean }", "", "The head of the page."],
      ["views", "RainbowView[]", "one table", "The tabs: id, name and kind, which is table, timeline, gantt, kanban or chart. Saved filters, people, sort and hidden columns go here too."],
      ["noun", "string", "\"item\"", "What one row is called, such as task or order."],
      ["start", "RainbowStart", "", "Where it opens: view, item, selected, cell, menu, search or adding."],
      ["now", "string", "the browser's clock", "The time now as ISO. Today, the deadlines and the ages follow from it."],
      ["loading", "boolean", "false", "Shows the board as grey shapes."],
      ["error", "string", "", "Why the board did not load."],
      ["onRetry", "() => void", "", "Shows Try again under the error."],
      ["onCreate", "(item: RainbowItem) => Created<RainbowItem>", "", "A new row, or a copy. Answer the saved item and its id is used."],
      ["onUpdate", "(id: string, changes: RainbowChanges) => Answer", "", "name, group, order or values. values has only the cells that changed."],
      ["onDelete", "(ids: string[]) => Answer", "", "One row or many."],
      ["onRestore", "(items: RainbowItem[]) => Restored<RainbowItem>", "", "Brings deleted rows back after an undo."],
      ["onGroupCreate", "(group: RainbowGroup) => Created<RainbowGroup>", "", "A new group."],
      ["onGroupUpdate", "(id: string, changes: Partial<RainbowGroup>) => Answer", "", "A name, a colour or a place."],
      ["onGroupDelete", "(id: string) => Answer", "", "Delete its rows with it."],
      ["onColumnCreate", "(column: RainbowColumn) => Created<RainbowColumn>", "", "Shows the plus after the last column."],
      ["onColumnUpdate", "(id: string, changes: Partial<RainbowColumn>) => Answer", "", "A name, a width, a place, a summary or the labels."],
      ["onColumnDelete", "(id: string) => Answer", "", "Delete what the rows hold in it too."],
      ["onViewsChange", "(views: RainbowView[]) => Answer", "", "All tabs after one was added, renamed, saved or deleted."],
      ["onBoardChange", "(changes: { name?: string; about?: string; starred?: boolean }) => Answer", "", "Makes the title, the description and the star change in place."],
      ["onPost", "(item: string, update: RainbowUpdate, to?: string) => Answer", "", "An update on an item. to is the update it replies to."],
      ["onPostChange", "(item: string, update: string, changes: { text?: string; likes?: string[] }) => Answer", "", "An edited text, or a like."],
      ["onPostDelete", "(item: string, update: string) => Answer", "", "Deletes your own update or reply."],
      ["onInvite", "() => void", "", "Shows the invite button."],
      ["onNavigate", "(href: string) => void", "", "Called for every link, for the router of your app. Without it they are plain links."],
      ["onSignOut", "() => void", "", "Shows Log out in the menu of the person."],
      ["appName, appKind", "string", "\"Plain\"", "The name at the top, and a lighter word after it."],
      ["logo", "ReactNode", "", "Your mark, before the name."],
      ["offer", "{ label: string; href: string }", "", "The outlined button after the name."],
      ["tools", "RainbowLink[]", "[]", "Icons at the end of the top bar. count puts a red number on one."],
      ["links", "RainbowLink[]", "[]", "The first links of the sidebar."],
      ["workspace", "{ name: string; color?: RainbowColor }", "", "The name over the list of boards."],
      ["boards", "RainbowLink[]", "[]", "The boards in the sidebar. current marks the open one."],
      ["onBoardCreate", "() => void", "", "Shows the plus beside the search of the sidebar."],
      ["actions", "RainbowLink[]", "[]", "Links at the end of the tabs."],
      ["className", "string", "", "Classes for the outer element."],
    ],
    height: 900,
    mode: "light",
    source: {
      name: "monday.com's boards",
      href: "https://monday.com/w/use-cases/ai-project-management-software",
      text: "The colours, the type, the corners and the times of the motion were read in December 2026 from the public design system of the product. The layout, the sizes and the menus were measured from captures of the app, because a board needs an account. The dark cells, the collapsed groups, the bar for selected rows, the list behind a chart and the phone layout are ours, and so are the words and the drawings.",
    },
  },
  {
    name: "charcoal-timeline-screen",
    title: "Charcoal timeline",
    category: "workspace",
    description: "A project on a timeline inside a charcoal frame: coloured bars you drag, stretch and link, milestones, four zooms, the same tasks as a list, a task pane with comments, and a status for every project. Studied from Asana.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { CharcoalTimelineScreen, type TimelinePerson, type TimelineProject, type TimelineSection, type TimelineTask } from "@/components/screens/charcoal-timeline-screen"

async function send(url: string, method: string, body: object = {}) {
  const response = await fetch(url, { method, body: JSON.stringify(body) })
  if (!response.ok) return { error: "The server did not answer." }
  return response.json()
}

type Data = { project: TimelineProject; projects: TimelineProject[]; sections: TimelineSection[]; tasks: TimelineTask[]; people: TimelinePerson[]; me: string }

export function ProjectPage({ project, projects, sections, tasks, people, me }: Data) {
  const router = useRouter()

  return (
    <CharcoalTimelineScreen
      key={project.id}
      appName="Acme"
      project={project}
      projects={projects}
      defaultSections={sections}
      defaultTasks={tasks}
      people={people}
      me={me}
      links={{ home: "/", tasks: "/tasks", inbox: "/inbox" }}
      onTaskCreate={(task, before) => send("/api/tasks", "POST", { task, before })}
      onTaskUpdate={(id, values) => send(\`/api/tasks/\${id}\`, "PATCH", values)}
      onTaskMove={(id, place) => send(\`/api/tasks/\${id}/place\`, "PUT", place)}
      onTaskDelete={(id) => send(\`/api/tasks/\${id}\`, "DELETE")}
      onSectionCreate={(section) => send("/api/sections", "POST", section)}
      onSectionUpdate={(id, values) => send(\`/api/sections/\${id}\`, "PATCH", values)}
      onStatusPost={(id, status) => send(\`/api/projects/\${id}/statuses\`, "POST", status)}
      onProjectOpen={(id) => router.push(\`/projects/\${id}\`)}
      onNavigate={(href) => router.push(href)}
    />
  )
}`,
    notes: [
      "One install has the timeline, the list, the overview, the page of all projects, the task pane, the filter, the options and the windows for a status, an invitation and a new task. They read the same tasks, so a date you change in the pane moves the bar behind it.",
      "Drag a bar to move it, an edge to change its length, and a dot to link it to another task. The row of weeks shows the new dates while you drag. Drag over empty days to add a task there. With a finger, hold a bar for a moment first.",
      "An arrow turns red when a task starts before the one it waits for ends. A link that would make two tasks wait for each other is refused, and a toast says so.",
      "Customize has three answers for when a task moves: leave the others, move what would clash, or keep every gap. Each task that moves comes to onTaskUpdate as its own call.",
      "Every change shows at once and is saved after. If your callback throws or answers { error }, the change goes back and a toast says why. Answer the saved task from onTaskCreate, and its id takes the place of the temporary one, in the links too.",
      "Undo brings a deleted task back through onTaskCreate, with its subtasks, and then saves what waited for it again through onTaskUpdate. If your server gives it a new id, the links follow.",
      "A control whose callback is missing is not drawn. Without onTaskUpdate no bar can be dragged, and with no callbacks at all the project is one to read.",
      "Days are strings such as 2026-09-25 and belong to no time zone. Times in comments are local, such as 2026-09-24T10:05. Pass today to draw the same day on your server and in the browser.",
      "Copy the link writes the address of the page with ?task= and the id. Read it on your page and pass it as defaultOpenId.",
      "Press ? for all the keys. The arrows walk between bars, Alt with an arrow moves one a day, and Shift and Alt change its end. Single letters are off while you type.",
      "A bar takes the colour of its section, its priority or its person. Section colours come from section.color, and one is picked when it is left out.",
      "It has a look of its own, set at the top of the file: colours for light and dark, corners and shadows. It uses the font of the system. Nothing outside this screen changes.",
    ],
    props: [
      ["project", "TimelineProject", "", "The open project: id, name, color, ownerId, start, due, starred, memberIds, description and statuses, the newest first."],
      ["projects", "TimelineProject[]", "[]", "Every project, for the sidebar, the search and the page of all projects. doneCount and taskCount fill the bar there."],
      ["defaultSections", "TimelineSection[]", "[]", "id, title and color for each section, in order."],
      ["defaultTasks", "TimelineTask[]", "[]", "Every task, in order. sectionId says where it is, parentId makes it a subtask, and after holds the ids it waits for. It can have start, due, done, milestone, assigneeId, priority, description, notes, memberIds and likes."],
      ["people", "TimelinePerson[]", "[]", "id, name, email and color for everybody on the project."],
      ["me", "string", "", "The id of the person who is signed in. Without it nobody can comment, like or follow a task."],
      ["today", "string", "the clock", "Today, such as 2026-09-25. It decides what is late and where the line stands."],
      ["weekStartsOn", "0 | 1", "0", "0 starts a week on Sunday, 1 on Monday."],
      ["onTaskCreate", "(task: TimelineTask, before: string | null) => Created<TimelineTask>", "", "Save a new task. before is the task it goes above, or null for the end. Answer the saved task."],
      ["onTaskUpdate", "(id: string, values: Partial<TimelineTask>) => SaveAnswer", "", "Save the values that changed: dates, words, a person, what it waits for, done or comments."],
      ["onTaskMove", "(id: string, place: TaskPlace) => SaveAnswer", "", "Save the new place in the list: sectionId, and the task it is above."],
      ["onTaskDelete", "(id: string) => SaveAnswer", "", "Delete a task. Its subtasks come as their own calls."],
      ["onTasksChange", "(tasks: TimelineTask[]) => void", "", "Every task, once a change is saved. On its own it turns on every change to tasks, for an app that saves the whole project."],
      ["onSectionCreate", "(section: TimelineSection) => Created<TimelineSection>", "", "Save a new section. Answer the saved section."],
      ["onSectionUpdate", "(id: string, values: Partial<TimelineSection>) => SaveAnswer", "", "Save the title or the colour of a section."],
      ["onSectionDelete", "(id: string) => SaveAnswer", "", "Delete a section with no tasks in it."],
      ["onSectionsChange", "(sections: TimelineSection[]) => void", "", "Every section, once a change is saved. On its own it turns on every change to sections."],
      ["onProjectUpdate", "(id: string, values: Partial<TimelineProject>) => SaveAnswer", "", "Save the name, the star, the colour or the description of a project."],
      ["onStatusPost", "(projectId: string, status: ProjectStatus) => SaveAnswer", "", "Post a status update. Without it nobody can set a status."],
      ["onProjectOpen", "(id: string) => void", "", "Another project was picked. Load it and pass its data."],
      ["onInvite", "(email: string) => SaveAnswer", "", "Send an invitation to the project."],
      ["onViewSave", "(settings: TimelineSettings) => SaveAnswer", "", "Keep the zoom, the colours, the filter and the sorting. Pass them back in defaultSettings."],
      ["onViewChange", "(view: CharcoalTimelineView) => void", "", "Called with overview, list, timeline or projects, to keep the address in step."],
      ["onNavigate", "(href: string) => void", "", "Go to a page with your router, in place of a full page load."],
      ["links", "Partial<Record<\"home\" | \"tasks\" | \"inbox\" | \"reports\" | \"goals\", string>>", "", "Where the links in the sidebar go. One that is left out is not drawn."],
      ["unread", "boolean", "false", "Puts a dot on the inbox."],
      ["accountHref", "string", "", "Where your picture at the top goes."],
      ["workspace", "string", "", "The name of the company, in the sidebar."],
      ["trial", "{ name: string; daysLeft: number; days: number; label: string; href: string }", "", "A card at the foot of the sidebar about a trial."],
      ["loading", "boolean", "false", "Shows grey bars while the project loads."],
      ["error", "string", "", "Why the project did not open. It takes the place of the timeline."],
      ["onRetry", "() => void", "", "Shows Try again under the error."],
      ["defaultView", "\"overview\" | \"list\" | \"timeline\" | \"projects\"", "\"timeline\"", "Where it starts."],
      ["defaultSettings", "Partial<TimelineSettings>", "", "What Save view kept: zoom, color, shift, critical, sort, filter and hidden columns."],
      ["defaultOpenId", "string | null", "null", "The task whose pane is open at the start, from the address."],
      ["defaultUnfolded", "string[]", "[]", "Tasks whose subtasks are in sight at the start."],
      ["defaultShow", "CharcoalTimelineShow", "", "What is open at the start: filter, undated, options, fields, create, status, keys, people or menu."],
      ["appName", "string", "\"Plain\"", "The name of your app."],
      ["logo", "ReactNode", "", "Your mark, before the name."],
      ["className", "string", "", "Classes for the outer element."],
    ],
    height: 900,
    mode: "light",
    source: {
      name: "Asana's project timeline",
      href: "https://asana.com/features/project-management/project-views",
      text: "The rules of the timeline, the zooms, the dependency lines, the tray for tasks with no date and the list of keys were read on Asana's public pages and help articles in December 2026, signed out. The app itself needs an account, so its layout, sizes and colours come from captures of the app. The sample project, the words, the motion, dark mode, the phone layout and most of the keys are ours.",
    },
  },
  {
    name: "pastel-calendar-screen",
    title: "Pastel calendar",
    category: "workspace",
    description: "A week of soft blocks with your todos beside it: drag to make, move and resize events, drop a todo on an hour, and write \"lunch fri 1pm\" in plain words. Studied from Amie.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { PastelCalendarScreen, type PastelCalendar, type PastelEvent, type PastelList, type PastelTodo } from "@/components/screens/pastel-calendar-screen"

async function save(method: string, url: string, body?: object) {
  const response = await fetch(url, { method, body: JSON.stringify(body) })
  if (!response.ok) return { error: "Nothing was changed. Try again." }
}

export function CalendarPage({ events, todos, lists, calendars }: { events: PastelEvent[]; todos: PastelTodo[]; lists: PastelList[]; calendars: PastelCalendar[] }) {
  const router = useRouter()

  return (
    <PastelCalendarScreen
      appName="Acme"
      me={{ id: "jo", name: "Jo Rivera", email: "jo@plain.dev" }}
      events={events}
      todos={todos}
      lists={lists}
      calendars={calendars}
      zone="New York"
      onCreateEvent={(event) => save("POST", "/api/events", event)}
      onUpdateEvent={(id, changes) => save("PATCH", \`/api/events/\${id}\`, changes)}
      onDeleteEvent={(id) => save("DELETE", \`/api/events/\${id}\`)}
      onCreateTodo={(todo) => save("POST", "/api/todos", todo)}
      onUpdateTodo={(id, changes) => save("PATCH", \`/api/todos/\${id}\`, changes)}
      onDeleteTodo={(id) => save("DELETE", \`/api/todos/\${id}\`)}
      onUpdateCalendar={(id, changes) => save("PATCH", \`/api/calendars/\${id}\`, changes)}
      onNavigate={(href) => router.push(href)}
    />
  )
}`,
    notes: [
      "Drag over empty hours to make an event, drag a block to move it, and pull its top or bottom edge to change its length. It snaps to 15 minutes and Escape lets go. On a phone, hold for a quarter of a second first, so a swipe still scrolls.",
      "Drag a todo onto an hour or a whole day and it is planned there. Drag it back to the column and it has no time again. A todo with a time is on the calendar with a small box.",
      "The bar at the bottom reads plain words: \"lunch with Ana fri 1pm at the harbour\", \"gym tomorrow 7-8am\", \"offsite dec 18 to 20\". It shows what it read as chips and draws the event on the week before you press Enter. It runs in the browser and calls no server. It knows English only.",
      "Every change shows at once and is saved after. When a callback throws or answers { error }, the block goes back and a message says why. Cmd Z takes back moves, edits and deletes.",
      "Times are what the clock says, such as \"2026-12-16T10:30\", in the zone you name in zone. Nothing is converted, so send times that are already in that zone.",
      "An event with repeat is one item. Moving one of its days adds that day to skip and makes a new event for it, and the message has a button to change all of them instead.",
      "Blocks that start close together share the width. One that starts later lies on the one under it, and the words of the lower one go around it. When two calendars have the same event, pass the others in also and their colours peek out behind it.",
      "answer \"declined\" strikes a block through, \"maybe\" makes it striped, and \"waiting\" gives it a mark. A calendar with readOnly can be opened and not changed.",
      "Share lists the free hours of the next five working days and copies them as text. It makes no booking page.",
      "Leave a callback out and its control is not drawn. onEventsChange and onTodosChange are enough on their own when you keep the whole list yourself.",
      "It has a look of its own, set at the top of the file: colours for light and dark, the 11 colours an event can have, and Inter. It changes nothing outside this screen.",
      "Press ? for all the keys. They wait while you type in a field.",
    ],
    props: [
      ["events", "PastelEvent[]", "[]", "id, title, start, end and calendar. Also tone, also, note, where, call, guests, answer, done, free, private, remind, repeat and skip."],
      ["todos", "PastelTodo[]", "[]", "id and title. Also note, list, start, minutes, due, done and steps."],
      ["lists", "PastelList[]", "[]", "id, name and tone. A todo without a list is in the inbox."],
      ["calendars", "PastelCalendar[]", "[]", "id, name and tone. Also group, hidden and readOnly."],
      ["people", "PastelPerson[]", "[]", "Who can be invited, and who the plain words know by name."],
      ["me", "PastelPerson", "", "Shows your menu at the bottom of the rail."],
      ["appName", "string", "\"Calendar\"", "In the heading of the page, and the first letter of it when there is no logo."],
      ["logo", "ReactNode", "", "24px, at the top of the rail."],
      ["zone", "string", "", "The name of the time zone the times are in."],
      ["zones", "PastelZone[]", "[]", "Other zones, with the minutes they are ahead. One can be shown beside the hours."],
      ["now", "string", "the browser's clock", "What the clock says, such as 2026-12-15T10:00."],
      ["defaultDate", "string", "today", "The day it opens on, an ISO date."],
      ["defaultMode", "\"week\" | \"day\" | \"month\" | \"agenda\"", "\"week\"", "What shows first. A week is three days on a phone."],
      ["defaultHour", "number", "8", "The hour at the top when it opens."],
      ["defaultMinutes", "number", "60", "How long a new event is."],
      ["defaultOpen", "string", "", "The id of an event that starts open."],
      ["defaultList", "string", "\"all\"", "The list that starts open: all, inbox, today or an id."],
      ["defaultSelected", "string[]", "[]", "Ids of todos that start chosen."],
      ["defaultTodo", "string", "", "The id of a todo that starts open."],
      ["defaultWindow", "PastelWindow", "", "What starts open: calendars, display, view, search, shortcuts, free-times or schedule."],
      ["defaultWords", "string", "", "What is in the bar at the bottom at the start."],
      ["weekStart", "0 | 1", "0", "0 for Sunday, 1 for Monday."],
      ["cardPlace", "\"beside\" | \"corner\"", "\"beside\"", "Where the card of an event opens: beside its block, or in the bottom corner as the product has it."],
      ["pages", "PastelPage[]", "[]", "label, href and icon for each page of your app in the rail."],
      ["currentHref", "string", "", "Which of the pages this is."],
      ["settingsHref", "string", "", "Adds Settings to your menu."],
      ["onCreateEvent", "(event: PastelEvent) => Created<PastelEvent>", "", "Save a new event. Answer the saved one, or its id, to use the id of your server."],
      ["onUpdateEvent", "(id: string, changes: Partial<PastelEvent>) => SaveAnswer", "", "Only what changed. A value of undefined clears it."],
      ["onDeleteEvent", "(id: string) => SaveAnswer", "", "Delete an event. The message has an undo, which creates it again."],
      ["onEventsChange", "(events: PastelEvent[]) => void", "", "Every event, once a change is saved."],
      ["onCreateTodo", "(todo: PastelTodo) => Created<PastelTodo>", "", "Save a new todo."],
      ["onUpdateTodo", "(id: string, changes: Partial<PastelTodo>) => SaveAnswer", "", "Done, planned, renamed or moved to another list."],
      ["onDeleteTodo", "(id: string) => SaveAnswer", "", "Delete a todo."],
      ["onTodosChange", "(todos: PastelTodo[]) => void", "", "Every todo, once a change is saved."],
      ["onUpdateCalendar", "(id: string, changes: Partial<PastelCalendar>) => SaveAnswer", "", "Hidden or shown. Without it the menu still hides calendars until the page is loaded again."],
      ["onCreateList", "(list: PastelList) => Created<PastelList>", "", "Save a new list. Without it there is no button for one."],
      ["onMeet", "() => void", "", "Start a call now. Without it there is no Meet button."],
      ["onSignOut", "() => void", "", "Adds Sign out to your menu."],
      ["onNavigate", "(href: string) => void", "", "Follow a link with your router. Without it links load the page."],
      ["onModeChange, onDateChange", "(mode: PastelMode) => void, (day: string) => void", "", "Called when they look at something else, to keep the address in step."],
      ["loading", "boolean", "false", "Shows grey blocks and rows."],
      ["error, onRetry", "string, () => void", "", "Why the calendar did not load, and the button that tries again."],
      ["className", "string", "", "Added to the outer element."],
    ],
    height: 900,
    mode: "light",
    source: {
      name: "Amie",
      href: "https://amie.so/calendar",
      text: "The font, some sizes and the motion were read from the styles of the public pages in December 2026. The layout, the sizes of the week and the colours were measured from captures of the app, because the app needs an account. The card beside its block, the plain words, the free times and the phone are ours.",
    },
  },
  {
    name: "paper-docs-screen",
    title: "Paper docs",
    category: "workspace",
    description: "A place to write together: a tree of pages, a page made of blocks you edit in place, comments in the margin, versions and a database inside a page. Studied from Notion.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { PaperDocsScreen, type DocPage, type Person, type Team } from "@/components/screens/paper-docs-screen"

async function send(method: string, url: string, body?: object) {
  const response = await fetch(url, { method, body: body && JSON.stringify(body) })
  if (!response.ok) return { error: "Your change was not saved. Try again." }
  return response.json()
}

export function DocsPage({ pages, people, teams, me }: { pages: DocPage[]; people: Person[]; teams: Team[]; me: Person }) {
  const router = useRouter()

  return (
    <PaperDocsScreen
      appName="Acme"
      workspace={{ name: "Acme" }}
      me={me}
      people={people}
      teams={teams}
      pages={pages}
      pageHref={(id) => "/docs/" + id}
      onPageChange={(id, change) => send("PATCH", "/api/pages/" + id, change)}
      onPageCreate={(page) => send("POST", "/api/pages", page)}
      onPageMove={(id, place) => send("PATCH", "/api/pages/" + id + "/place", place)}
      onPageDelete={(id) => send("DELETE", "/api/pages/" + id)}
      onInvite={(page, emails, role) => send("POST", "/api/pages/" + page + "/invite", { emails, role })}
      onNavigate={(href) => router.push(href)}
    />
  )
}`,
    notes: [
      "The editor is in this file and needs no package. A page is a list of blocks. Each block has an id, a type, a depth and its text as spans with marks, so you can save it as JSON as it is.",
      "The browser writes the letters and moves the caret. A line is drawn again only when it differs from the model, so accents, Japanese, Korean and Chinese typing work and the caret stays.",
      "Type / for the list of blocks. Signs work too: # for a heading, - for a list, [] for a to-do, > for a toggle, three backticks for code, and **bold**, *italic*, ~~struck~~ or `code` inside a line.",
      "Each page has one undo history, for its words, blocks, tables and databases. It stays when you open another page and come back.",
      "Words are saved 0.7 seconds after the last letter, through onPageChange with title and blocks. When that fails the words stay on the page, the top bar says so and offers to try again. Other changes go back to what they were.",
      "Paste takes plain text, Markdown and HTML. HTML is read into blocks and never put on the page, and a link is kept only when it starts with http, https, mailto, tel, / or #.",
      "A comment is a mark on the text with the id of its thread, so it moves with the words. From a window of 1400px the cards stand in the margin, and below that they open from the words.",
      "It is for one writer at a time in a page. Two people who type in the same page overwrite each other, unless your server merges the blocks. viewers only shows who is there.",
      "The screen keeps no versions itself. Save one on your server when you want to, and pass them in versions of the page. Restoring is a change you can undo.",
      "It has a look of its own, set at the top of the file: warm greys, one blue and nine colours for text, light and dark. It changes nothing outside this screen. The font is the one of the device, so there is nothing to load.",
    ],
    props: [
      ["pages", "DocPage[]", "[]", "Every page, in the order of the sidebar: id, title, icon, cover, blocks, parent, space, editedAt, and more that you may leave out."],
      ["people, me", "Person[], Person", "", "Who can be named, and who is signed in. A person is an id, a name, an email and a colour."],
      ["teams", "Team[]", "[]", "The sections between your favorites and your private pages."],
      ["workspace", "{ name: string; icon?: string }", "", "The name at the top of the sidebar."],
      ["appName, logo", "string, ReactNode", "\"Docs\"", "Your product, for screen readers, and a mark of 20px."],
      ["templates", "Template[]", "[]", "Blocks to start a new page from. They show at the foot of an empty page."],
      ["covers", "Cover[]", "[]", "Your own covers, besides the eight drawn ones in the file."],
      ["recent", "string[]", "[]", "The pages opened last, the newest first."],
      ["unread, onRead", "string[], (threads: string[]) => void", "", "The threads with something new, and what to do when they were read."],
      ["viewers", "string[]", "[]", "The people who have the open page open too."],
      ["onPageChange", "(id: string, change: Partial<DocPage>) => SaveAnswer", "", "Saves whatever changed: the words, the look, comments, access, favorite or trashed. Without it the pages can only be read."],
      ["onPageCreate", "(page: DocPage) => Created<DocPage>", "", "Saves a new page or a copy. Answer the saved page to use your own id. Without it there is no New page."],
      ["onPageMove", "(id: string, place: Place) => SaveAnswer", "", "Saves a new place: the space, the parent and the page it comes before. Without it pages can't be dragged or moved."],
      ["onPageDelete", "(id: string) => SaveAnswer", "", "Deletes a page in the trash for good. The screen asks first."],
      ["onPageOpen", "(id: string) => void", "", "Called with each page that is opened, to keep the address in step."],
      ["onInvite", "(page: string, emails: string[], role: Role) => SaveAnswer", "", "Sends the invitations. Without it the share panel has no field."],
      ["onNavigate", "(href: string) => void", "", "Gets each link in a page that does not lead to another page. Without it the browser follows it."],
      ["onSettings, onSignOut", "() => void", "", "Rows in the menu of the workspace. A row without its callback is not drawn."],
      ["pageHref", "(id: string) => string", "", "The address of a page, for the links people copy."],
      ["loading, error, onRetry", "boolean, string, () => void", "false", "The skeleton, and the message with Try again."],
      ["defaultPage, defaultView", "string, PaperDocsView", "the first of recent, \"page\"", "What it opens on: page, slash, format, block-menu, comments, share, page-menu, history, search, database, trash or inbox."],
      ["now", "string", "the browser's clock", "The time as an ISO date, for \"4m ago\"."],
    ],
    height: 900,
    mode: "light",
    source: {
      name: "Notion's page editor",
      href: "https://www.notion.com/product/docs",
      text: "The sizes, the type and the spacing of the text, lists, toggles, callouts and quotes were measured on public pages that open without an account, in December 2026. The sidebar, the menus, the comments, the history and the database follow captures of the app. The words, the drawings, the phone layout and some darker colours are ours.",
    },
  },
  {
    name: "record-crm-screen",
    title: "Record CRM",
    category: "workspace",
    description: "The records of a sales team: a table of companies you edit cell by cell, tinted columns, coloured tags, sorts, filters and saved views, a page for each company, a board of deals, tasks, notes, emails and quick actions. Studied from Attio.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { RecordCrmScreen, type CrmMember, type CrmRecord, type CrmView } from "@/components/screens/record-crm-screen"

async function save(method: string, url: string, body?: object) {
  const response = await fetch(url, { method, body: body && JSON.stringify(body) })
  if (!response.ok) return { error: "Check your connection." }
}

export function CrmPage({ companies, people, deals, views, members, me }: { companies: CrmRecord[]; people: CrmRecord[]; deals: CrmRecord[]; views: CrmView[]; members: CrmMember[]; me: CrmMember }) {
  const router = useRouter()

  return (
    <RecordCrmScreen
      appName="Acme"
      companies={companies}
      people={people}
      deals={deals}
      views={views}
      members={members}
      me={me}
      onCreate={(object, record) => save("POST", \`/api/\${object}\`, record)}
      onUpdate={(object, ids, change) => save("PATCH", \`/api/\${object}\`, { ids, change })}
      onDelete={(object, ids) => save("DELETE", \`/api/\${object}\`, { ids })}
      onViewSave={(view) => save("PUT", \`/api/views/\${view.id}\`, view)}
      onEmailSend={(email) => save("POST", "/api/emails", email)}
      onNoteSave={(note) => save("PUT", \`/api/notes/\${note.id}\`, note)}
      onTaskSave={(task) => save("PUT", \`/api/tasks/\${task.id}\`, task)}
      onNavigate={router.push}
    />
  )
}`,
    notes: [
      "One install has the table, the record page, the board, tasks, notes, emails and quick actions. All of them read the same records, so a change in a cell also shows on the page of that company.",
      "A record is an id, a name, createdAt and values, by the id of a field. Pass your own list of fields for each kind. CRM_FIELDS is the one it starts with, and it is exported so you can add to it.",
      "A field with source lookup gets the violet tint and a star in its header. When somebody changes the value by hand, that cell loses the tint and the record lists the field in byHand. A field with source mail stays tinted, and nobody can edit it if you set readOnly.",
      "Every change shows at once. If your callback throws or answers { error }, the old value comes back and a toast says why. Command and Z takes back the last change.",
      "Sorts, filters, widths and hidden columns are a draft of the view until somebody presses Save. Then onViewSave gets the whole view. Without onViewSave the draft lasts until the page is loaded again.",
      "The table sorts and filters the records you passed, in the browser. It draws every row, so load a very long list in parts.",
      "A control with no callback is not drawn. Leave onUpdate out and every cell is read only. Leave onEmailSend out and there is no compose window.",
      "In a cell, letters replace the value, Enter opens it and Tab keeps it and moves on. In a header, Option with an arrow moves the column and Shift with an arrow changes its width. The ? key lists them all.",
      "Emails and activity are lists you pass. This screen does not connect to a mailbox. onEmailSend gets the message, and your server sends it.",
      "The font is Inter, loaded by the screen's own file. The colours are set at the top of the file for light and dark, and nothing outside the screen changes.",
    ],
    props: [
      ["companies, people, deals", "CrmRecord[]", "[]", "id, name, createdAt and values by the id of a field, with byHand, star and order. A person or a deal points at its company by id."],
      ["fields", "Partial<Record<CrmObject, CrmField[]>>", "CRM_FIELDS", "The fields of each kind: id, name and type, with options, ordered, width, format, source, readOnly and icon."],
      ["marks", "Record<string, ReactNode>", "{}", "A logo for a company, by its id. Without one it gets its first letter."],
      ["members, me", "CrmMember[], CrmMember", "[], the first member", "The people who work here, and which of them is signed in: id and name, with email and color."],
      ["views", "CrmView[]", "one for each kind", "Saved views: name, object, layout (table or board), columns, sorts, filters, width and folded."],
      ["emails, notes, tasks, comments, events", "CrmEmail[], CrmNote[], CrmTask[], CrmComment[], CrmEvent[]", "[]", "What belongs to a record, by its id. A task can stand alone. Events are the lines of the activity."],
      ["onCreate", "(object: CrmObject, record: CrmRecord) => Created<CrmRecord>", "", "Save a new record. Answer the saved one and its id is used."],
      ["onUpdate", "(object: CrmObject, ids: string[], change: CrmChange) => Answer", "", "A change to one record or to many. change has only what is different."],
      ["onDelete, onRestore", "(object: CrmObject, ids: string[]) => Answer, (object: CrmObject, records: CrmRecord[]) => Restored<CrmRecord>", "", "Delete records, and put them back after Undo. Without onRestore there is no Undo for it."],
      ["onViewSave, onViewDelete", "(view: CrmView) => Created<CrmView>, (id: string) => Answer", "", "Save a view that is new, changed or renamed, and delete one."],
      ["onEmailSend", "(email: CrmEmail) => Created<CrmEmail>", "", "Send an email. If it fails, the window opens again with what was written."],
      ["onNoteSave, onNoteDelete", "(note: CrmNote) => Created<CrmNote>, (id: string) => Answer", "", "Save a note that is new or changed, and delete one."],
      ["onTaskSave, onTaskDelete", "(task: CrmTask) => Created<CrmTask>, (id: string) => Answer", "", "Save a task that is new, changed or done, and delete one."],
      ["onCommentAdd", "(comment: CrmComment) => Created<CrmComment>", "", "Add a comment to a record."],
      ["onImport", "(object: CrmObject) => void", "", "Open your own import. Without it there is no Import."],
      ["links", "CrmLink[]", "[]", "More pages of your app in the sidebar: label and href, with icon and count."],
      ["onNavigate", "(href: string) => void", "", "Gets the address of a link to your own pages, for your router."],
      ["defaultPlace", "CrmPlace", "the companies", "Where it opens: page, with view, record and tab."],
      ["defaultPanel", "CrmPanel", "", "A window or a menu that starts open: create, command, compose, views, column, filter or keys."],
      ["defaultSelected", "string[]", "[]", "The rows that start selected."],
      ["onPlaceChange", "(place: CrmPlace) => void", "", "Where they are now, to keep in the address."],
      ["currency", "string", "\"USD\"", "The currency of every money field."],
      ["now", "string", "the real time", "ISO. The time for Today and 2 hours ago."],
      ["appName, logo, footer", "string, ReactNode, ReactNode", "\"Plain\"", "The name and the mark over the sidebar, and what stands at its foot."],
      ["loading", "boolean", "false", "Shows the shape of the table while the first load runs."],
      ["error, onRetry", "string, () => void", "", "Why the records did not load, and what Try again does."],
      ["onSignOut", "() => void", "", "Without it the workspace menu has no Sign out."],
      ["className", "string", "", "On the outer element."],
    ],
    height: 900,
    mode: "light",
    source: {
      name: "Attio",
      href: "https://attio.com/help",
      text: "The public pages and the help pages were read live in December 2026, and so was the way a card lifts and lands, on the board in the home page. The app is behind an account, so its layout, sizes and colours follow captures of the app from two of its versions. The page of a record has its details on the right, where the newest version has them on the left. The dark colours, the times of the other motion, the shortcuts in a column header and the whole phone are ours.",
    },
  },
  {
    name: "plum-chat-screen",
    title: "Plum chat",
    category: "workspace",
    description: "A team chat in a deep plum frame: channels, direct messages, threads beside the conversation, a composer that formats while you type, activity, saved messages, search and calls. Studied from Slack.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { PlumChatScreen, type ChatChannel, type ChatMessage, type ChatPerson } from "@/components/screens/plum-chat-screen"

async function save(method: string, url: string, body?: object) {
  const response = await fetch(url, { method, body: body && JSON.stringify(body) })
  if (!response.ok) return { error: "Check your connection." }
}

export function ChatPage({ me, people, channels, messages, read }: { me: string; people: ChatPerson[]; channels: ChatChannel[]; messages: ChatMessage[]; read: Record<string, string> }) {
  const router = useRouter()

  return (
    <PlumChatScreen
      workspace="Acme"
      me={me}
      people={people}
      channels={channels}
      messages={messages}
      read={read}
      messageHref={(message) => \`/chat/\${message.channel}?message=\${message.id}\`}
      onSend={async ({ files, ...message }) => {
        const body = new FormData()
        body.set("message", JSON.stringify(message))
        files.forEach((file) => body.append("files", file))
        const response = await fetch("/api/messages", { method: "POST", body })
        return response.ok ? response.json() : { error: "Check your connection." }
      }}
      onEdit={(id, text) => save("PATCH", \`/api/messages/\${id}\`, { text })}
      onDelete={(id) => save("DELETE", \`/api/messages/\${id}\`)}
      onReact={(id, emoji, on) => save(on ? "PUT" : "DELETE", \`/api/messages/\${id}/reactions\`, { emoji })}
      onRead={(conversation, message) => save("PUT", \`/api/read/\${conversation}\`, { message })}
      onDraft={(conversation, text) => save("PUT", \`/api/drafts/\${conversation}\`, { text })}
      onNavigate={router.push}
    />
  )
}`,
    notes: [
      "One install brings the whole app: channels, direct messages, threads, activity, files, saved messages, drafts, search, the windows and the phone. It fills the height of the window.",
      "Pass messages again when one comes in, from a socket or a fetch. The list stays at its end if they were there. If they scrolled up it stays where it is and says how many are new.",
      "A message shows at once. If onSend fails it stays in the list with Try again and Delete. Keep the id you get as sentAs, and a message that also comes back over a socket never shows twice.",
      "Text is plain text with marks: **bold**, _italic_, a list, a quote, a code block, <@person> and <#channel>. It is never read as HTML, and only http, https, mailto, tel and your own paths become links. Clean it on your server too.",
      "A control with no callback is not drawn. Leave onJoinCall out and there are no calls. Leave onSave out and there is no bookmark.",
      "Calls are the card, the buttons and who is in it. The sound and the picture are yours to connect.",
      "The search looks through the messages you passed. For a long history, pass the ones you found on your server as well.",
      "The colours are set at the top of the file for light and dark. THEMES has six frames, and Preferences switches between them. Nothing outside the screen changes.",
      "The phone was drawn for this screen: one page at a time, bars at the foot, and a sheet when they hold a message. Enter starts a new line there.",
      "The shortcuts are listed in the app under Command and /. They stop while a window is open, and Command becomes Control away from a Mac.",
    ],
    props: [
      ["me", "string", "", "The id of who is signed in. They have to be in people."],
      ["people", "ChatPerson[]", "[]", "id and name, and if you have them title, email, phone, color, picture, presence, status and timeZone."],
      ["channels", "ChatChannel[]", "[]", "id, kind (channel, private or dm) and people, with name, topic, about, starred and notify. A direct message needs no name."],
      ["messages", "ChatMessage[]", "[]", "id, channel, from, at and text, with files, reactions, replyTo, alsoInChannel, edited, pinnedBy and kind."],
      ["read", "Record<string, string>", "{}", "The last message they have read in each conversation, by id. A thread goes by the id of its first message."],
      ["saved", "ChatSaved[]", "[]", "The messages they keep for later: id, remindAt and done."],
      ["drafts", "Record<string, string>", "{}", "What was typed and not sent, by conversation."],
      ["scheduled", "ChatScheduled[]", "[]", "What goes out later: id, channel, text and at."],
      ["typing", "Record<string, string[]>", "{}", "Who is typing where, by the id of the channel or of the first message of a thread."],
      ["calls", "ChatCall[]", "[]", "The calls that are on: channel, people and startedAt."],
      ["onSend", "(message: SendInfo) => Promise<ChatMessage | { error: string } | void>", "", "Send a message. Answer the saved one, and its id and time are used."],
      ["onEdit", "(id: string, text: string) => SaveAnswer", "", "Save a changed message. It goes back when this fails."],
      ["onDelete", "(id: string) => SaveAnswer", "", "Delete a message, after they said yes."],
      ["onReact", "(id: string, emoji: string, on: boolean) => SaveAnswer", "", "Add or take away their reaction."],
      ["onPin", "(id: string, on: boolean) => SaveAnswer", "", "Pin a message to its conversation, or take it off."],
      ["onSave", "(id: string, saved: { remindAt?: string; done?: boolean } | null) => SaveAnswer", "", "Keep a message for later. Null takes it off the list."],
      ["onRead", "(conversation: string, message: string | null) => SaveAnswer", "", "They have read up to this message. Null is nothing."],
      ["onDraft", "(conversation: string, text: string) => SaveAnswer", "", "What they typed, a moment after the last key."],
      ["onTyping", "(conversation: string) => void", "", "They are typing. At most every three seconds."],
      ["onSchedule, onUnschedule", "(message: Omit<ChatScheduled, \"id\">) => Promise<ChatScheduled | { error: string } | void>, (id: string) => SaveAnswer", "", "Send a message later, and take one off that list."],
      ["onCreateChannel", "(channel: ChatChannel) => Promise<ChatChannel | { error: string } | void>", "", "A new channel, or the first message to someone."],
      ["onUpdateChannel, onLeaveChannel", "(id: string, values: Partial<ChatChannel>) => SaveAnswer, (id: string) => SaveAnswer", "", "The name, topic, description, star, notifications and people of a channel, and leaving it."],
      ["onStatus, onPresence, onPause", "(status: ChatStatus) => SaveAnswer, (presence: \"active\" | \"away\") => SaveAnswer, (until: string | null) => SaveAnswer", "", "Their status, whether they are there, and no notifications until a time."],
      ["onJoinCall, onLeaveCall, onCallDevice", "(channel: string) => SaveAnswer, (channel: string) => SaveAnswer, (device: \"microphone\" | \"camera\", on: boolean) => void", "", "Start, join and leave a call, and its two switches."],
      ["onSettings", "(settings: PlumChatSettings) => SaveAnswer", "", "The theme of the frame, compact messages, and what Enter does."],
      ["onSignOut", "() => void", "", "Without it their menu has no Sign out."],
      ["defaultView", "PlumChatView", "\"home\"", "Where it opens: home, dms, activity, files, later, threads, drafts, search or new."],
      ["defaultChannel, defaultThread", "string", "the first conversation", "The conversation that is open, and the first message of the thread beside it."],
      ["defaultQuery", "string", "\"\"", "What is searched, when it opens on search."],
      ["defaultOpen", "PlumChatDialog", "", "A window that starts open: details, create, settings, shortcuts, search or status."],
      ["defaultSettings", "Partial<PlumChatSettings>", "plum, with faces, Enter sends", "What they picked last time."],
      ["now", "string", "the real time", "ISO. The time for Today and 2 hours ago."],
      ["timeZone", "string", "", "Needed when your times end in Z and the page is made on a server."],
      ["workspace", "string", "\"Acme\"", "The company, over the list."],
      ["appName, logo", "string, ReactNode", "\"Plain\"", "The name for a screen reader, and the mark in the rail."],
      ["messageHref", "(message: ChatMessage) => string", "", "The address of a message, for Copy link. Without it there is none."],
      ["onNavigate", "(href: string) => void", "", "Gets the address of a link to your own pages, for your router."],
      ["loading", "boolean", "false", "Shows the shape of the page while the first load runs."],
      ["error, onRetry", "string, () => void", "", "Why the messages did not load, and what Try again does."],
      ["className", "string", "", "On the outer element."],
    ],
    height: 900,
    mode: "light",
    source: {
      name: "Slack",
      href: "https://slack.com/help/articles/201374536-Slack-keyboard-shortcuts",
      text: "The shortcuts and the marks for writing were read live from its public help pages, in December 2026. The layout, the sizes and the colours in light and dark follow captures of the app, which is behind an account, and the way a new message comes in follows a film of it. The words, the emoji picker's search words, the five frames beside plum, the times of the other motion and the whole phone are ours.",
    },
  },
  {
    name: "orchid-mail-screen",
    title: "Orchid mail",
    category: "workspace",
    description: "A mailbox that runs on the keyboard: one line for each conversation, reminders that read plain words, a message you can still take back, and a drawing when the inbox is empty. Studied from Superhuman Mail.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { OrchidMailScreen, type MailLabel, type MailPerson, type MailThread } from "@/components/screens/orchid-mail-screen"

async function send(url: string, method: string, body: object) {
  const response = await fetch(url, { method, body: JSON.stringify(body) })
  if (!response.ok) return { error: "The server did not answer." }
  return response.json()
}

export function MailPage({ me, threads, people, labels }: { me: MailPerson; threads: MailThread[]; people: MailPerson[]; labels: MailLabel[] }) {
  const router = useRouter()

  return (
    <OrchidMailScreen
      appName="Acme"
      me={me}
      defaultThreads={threads}
      people={people}
      labels={labels}
      splits={[{ id: "important", name: "Important" }, { id: "other", name: "Other" }]}
      onUpdate={(ids, values) => send("/api/threads", "PATCH", { ids, values })}
      onSend={(mail) => send("/api/messages", "POST", mail)}
      onCreate={(thread) => send("/api/drafts", "POST", thread)}
      onNavigate={router.push}
    />
  )
}`,
    notes: [
      "Everything is a value of the conversation: done is a folder, a reminder is snoozedUntil, a draft is draft. So onUpdate(ids, values) is the one callback for all of it. A value that is taken away comes as null, an empty list or false.",
      "A change shows at once. If its save throws or answers { error }, the conversation goes back to where it was and a notice says why.",
      "onSend runs when the time to take a message back is over, five seconds unless the settings say otherwise, or when the page closes. If it fails, the words go back to the drafts and the notice opens them.",
      "Your server does what happens later: it sends a mail at its sendAt, and it brings back a conversation with snoozeIfNoReply when an answer comes. A reminder that is due shows up on its own, because the screen has a clock.",
      "Reminders and send later read words: tomorrow, sat 9 am, in 3 days, 2h, aug 7, end of month, someday. The reader is readWhen, at the end of the file, and it knows English only.",
      "Search reads from:, to:, subject:, has:attachment, in:, is:, before:, after:, older_than: and newer_than:, a phrase in quotes, and a minus in front of any of them. It looks through the conversations it was given, not on your server.",
      "Pass now and timeZone from your server, so it draws the same dates as the browser. Without them the first draw uses UTC and the time of the newest message, and corrects itself.",
      "summary, points and replies are texts you give each conversation. The screen writes none of them. Without them nothing is drawn.",
      "A control without its callback is not there: without onUpdate the list can only be read, without onSend there is nothing to write with, without onAttach there is no paperclip.",
      "The look, the light and dark colours and the colours of labels are at the top of the file. Instrument Sans and Fira Code come with it. The drawing at the end has four palettes, for morning, day, evening and night.",
    ],
    props: [
      ["me", "MailPerson", "", "Who is signed in: name and email. Messages from this address read as Me."],
      ["defaultThreads", "MailThread[]", "[]", "The conversations, each with its messages. New data replaces what shows."],
      ["people", "MailPerson[]", "[]", "Names for the addresses, and what the column at the end says about somebody."],
      ["labels", "MailLabel[]", "[]", "id, name and tone: yellow, lilac, mint, pink, blue, orange or grey."],
      ["splits", "{ id: string; name: string }[]", "[]", "The tabs of the inbox. A conversation goes to the one in its split, or to the last."],
      ["snippets", "MailSnippet[]", "[]", "Texts to put in a message. {name} becomes the first name of who it goes to."],
      ["now", "string", "the newest message, then the clock", "The time it is, ISO. It runs on from there."],
      ["timeZone", "string", "that of the browser", "Such as Asia/Manila."],
      ["loading, error, onRetry", "boolean, string, () => void", "", "For the first load."],
      ["onUpdate", "(ids: string[], values: Partial<MailThread>) => SaveAnswer", "", "Save new values of one or more conversations."],
      ["onSend", "(mail: OutgoingMail) => Created<MailThread>", "", "Send a message, or keep it until its sendAt. Answer the saved conversation, or its id."],
      ["onCreate", "(thread: MailThread) => Created<MailThread>", "", "Save a new conversation that is only a draft."],
      ["onCreateLabel", "(label: MailLabel) => Created<MailLabel>", "", "Without it no label can be made."],
      ["onAttach", "(file: File) => Promise<MailFile | { error: string }>", "", "Upload a file and answer it."],
      ["onChange", "(threads: MailThread[]) => void", "", "The whole list, once a change is saved."],
      ["onPlaceChange", "(place: MailPlace, split?: string) => void", "", "Called with the folder, label or tab that opens."],
      ["onOpenChange", "(id: string | null) => void", "", "Called with the conversation that opens, or null for the list."],
      ["defaultSettings", "Partial<MailSettings>", "", "next, opens, hints, tips and undoSend, in seconds."],
      ["onSettingsChange", "(settings: MailSettings) => void", "", "Save what they switched."],
      ["defaultPlace", "MailPlace", "\"inbox\"", "A folder, or label: and the id of a label."],
      ["defaultSplit", "string", "the first tab", "The tab it starts on."],
      ["defaultOpenId", "string | null", "null", "The conversation it starts on."],
      ["defaultSelected", "string[]", "[]", "Conversations that are selected at the start."],
      ["defaultSearch", "string", "", "Starts in the search, with these words."],
      ["defaultOpen", "OrchidMailOpen", "", "A window or panel to start with: command, remind, label, move, menu, shortcuts, settings, compose, reply or send-later."],
      ["onNavigate", "(href: string) => void", "", "Your router, for links that leave the screen."],
      ["calendarHref", "string", "", "Shows the button of your calendar."],
      ["onInvite", "() => void", "", "Shows a button to invite someone."],
      ["workspace", "string", "", "The name at the bottom of the column at the end."],
      ["appName, logo", "string, ReactNode", "\"Mail\"", "Your name, and your mark at the top of the narrow strip."],
      ["className", "string", "", "For the outer element. It is as tall as the window."],
    ],
    height: 900,
    mode: "light",
    source: {
      name: "Superhuman Mail",
      href: "https://superhuman.com/mail",
      text: "The layout, the sizes, the colours and the dark theme follow captures of the app, which is behind an account. The way a finished row slides out was read from the film on its public page, in December 2026. The words, the drawing, the view of several selected conversations and the phone are ours.",
    },
  },
  {
    name: "linen-support-screen",
    title: "Linen support",
    category: "workspace",
    description: "The help desk of a support team in four panels on linen: the inboxes, the list, the conversation you answer and what is known about it, with notes, macros, snooze and an assistant. Studied from Intercom.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import {
  LinenSupportScreen,
  type SupportConversation,
  type SupportCustomer,
  type SupportMacro,
  type SupportPerson,
  type SupportTeam,
} from "@/components/screens/linen-support-screen"

async function call(url: string, method: string, body?: object) {
  const response = await fetch(url, { method, body: body && JSON.stringify(body) })
  if (!response.ok) return { error: "The server did not answer." }
}

export function SupportPage({ me, conversations, customers, people, teams, macros }: {
  me: SupportPerson
  conversations: SupportConversation[]
  customers: SupportCustomer[]
  people: SupportPerson[]
  teams: SupportTeam[]
  macros: SupportMacro[]
}) {
  const router = useRouter()

  return (
    <LinenSupportScreen
      appName="Acme"
      me={me}
      defaultConversations={conversations}
      customers={customers}
      people={people}
      teams={teams}
      macros={macros}
      onUpdate={(ids, values, event) => call("/api/conversations", "PATCH", { ids, values, event })}
      onSend={(id, outgoing) => call(\`/api/conversations/\${id}/parts\`, "POST", outgoing)}
      onCreate={(conversation) => call("/api/conversations", "POST", conversation)}
      onUpdateCustomer={(id, values) => call(\`/api/customers/\${id}\`, "PATCH", values)}
      onAsk={async (question, { id }) => {
        const response = await fetch(\`/api/conversations/\${id}/ask\`, { method: "POST", body: JSON.stringify({ question }) })
        return response.ok ? response.json() : { error: "The assistant did not answer." }
      }}
      onNavigate={(href) => router.push(href)}
    />
  )
}`,
    notes: [
      "One install brings the inbox as a list or a table, search, a dashboard, a new conversation, the command and macro windows and the phone design.",
      "Every change shows at once in the list, the counts and the details. When a save throws or answers an error, it goes back and says why. An answer that was not sent is back in the write box.",
      "onSend gets the message and everything that changes with it in one call: closed, snoozed until when, tags, who has it. Save them together.",
      "Leave a callback out and its control is not drawn. Without onUpdate nobody can close, snooze, tag or assign. Without onAsk there is no Assistant tab.",
      "A macro fills in {first name} and {my name}, and can close, snooze, tag, assign, move to a team or mark a priority. Those show as chips over the send button, and each can be taken off before it is sent.",
      "Snoozing reads words: fri 2pm, in 3 days, next week, 9 jan. Bring the conversation back on your server when the time comes. The screen does not do it.",
      "replying says who is writing right now. Send it from your own live connection. New messages reach the screen through a new key or by loading again.",
      "An answer of the assistant is plain text with its sources, and can carry a draft. Nothing it writes goes to a customer until somebody presses send.",
      "Messages are plain text. Bold, italic, links, lists and names with an @ are drawn as elements, never as HTML, so what a customer writes cannot run.",
      "Keys work everywhere outside a field: R answers, N writes a note, Z snoozes, A assigns, J and K move, X ticks. The question mark lists all of them.",
      "It has a look of its own, set at the top of the file for light and dark, and the Inter font comes with it. It changes nothing outside this screen.",
    ],
    props: [
      ["me", "SupportPerson", "", "The teammate who is signed in: id, name, email, away."],
      ["defaultConversations", "SupportConversation[]", "[]", "The conversations to start with, each with its messages, notes and events in parts."],
      ["customers", "SupportCustomer[]", "[]", "Who wrote them, with the data, tags and notes for the details."],
      ["people", "SupportPerson[]", "[]", "Everyone on the team, you too. For assigning, mentions and the dashboard."],
      ["teams", "SupportTeam[]", "[]", "The team inboxes. sign is an emoji or a letter."],
      ["views", "SupportView[]", "[]", "Lists people saved: by channel, team, tag or priority."],
      ["macros", "SupportMacro[]", "[]", "Answers to use again, with what else they do. often puts one at the top."],
      ["tags", "string[]", "[]", "The tags to choose from. A new one can be written too."],
      ["attributes", "SupportAttribute[]", "[]", "The fields of a conversation, in order. One with options is a menu, one without is a text field."],
      ["replying", "Record<string, string>", "", "Who is writing an answer right now: the id of the conversation and of the teammate."],
      ["now", "string", "", "The time it is, as ISO. It runs on from there. Without it, the time of the newest message."],
      ["timeZone", "string", "", "Where the clock is, such as Europe/Lisbon. Without it, the zone of the reader's own computer."],
      ["loading", "boolean", "false", "Shows grey shapes in the panels."],
      ["error", "string", "", "Why the conversations could not be loaded."],
      ["onRetry", "() => void", "", "Adds Try again to the error."],
      ["onUpdate", "(ids: string[], values: Partial<SupportConversation>, event?: SupportPart) => SaveAnswer", "", "Save new values of one or more conversations. event is the line it adds to them."],
      ["onSend", "(id: string, outgoing: OutgoingPart) => SaveAnswer", "", "Send an answer or keep a note, with what else changes, in one go. Without it people can only read."],
      ["onCreate", "(conversation: SupportConversation) => Created<SupportConversation>", "", "Start a conversation. Answer the saved one, so it gets the id of your server."],
      ["onDeleteNote", "(id: string, partId: string) => SaveAnswer", "", "Take back a note you wrote."],
      ["onUpdateCustomer", "(id: string, values: Partial<SupportCustomer>) => SaveAnswer", "", "Save the tags of a customer and the notes on them."],
      ["onCreateView", "(view: SupportView) => Created<SupportView>", "", "Save a new view."],
      ["onAttach", "(file: File) => Promise<SupportFile | { error: string }>", "", "Upload a file and answer it. Without it there is no paperclip."],
      ["onAsk", "(question: string, conversation: SupportConversation) => Promise<SupportAnswer | { error: string }>", "", "Ask the assistant about the open conversation. Answer the text, its sources and maybe a draft."],
      ["onAwayChange", "(away: boolean) => SaveAnswer", "", "Adds Away to the menu under your face."],
      ["onChange", "(conversations: SupportConversation[]) => void", "", "Called with the whole list once a change is saved."],
      ["onOpenChange", "(id: string | null) => void", "", "Called when another conversation opens, to keep it in the address."],
      ["defaultPage", "\"inbox\" | \"search\" | \"dashboard\" | \"new\"", "\"inbox\"", "The page to start on."],
      ["defaultPlace", "SupportPlace", "\"all\"", "The inbox to start in: mine, mentions, created, all, unassigned, spam, or team:, person: and view: with an id."],
      ["defaultStatus", "\"open\" | \"snoozed\" | \"closed\"", "\"open\"", "The status the list starts with."],
      ["defaultLayout", "\"list\" | \"table\"", "\"list\"", "The list beside the conversation, or a table over the whole width."],
      ["defaultOpenId", "string | null", "", "The conversation to start with. Without it the first one opens on a wide window. Null opens none."],
      ["defaultSelected", "string[]", "[]", "Conversations that start ticked."],
      ["defaultSearch", "string", "\"\"", "The words the search starts with."],
      ["defaultTab", "\"details\" | \"assistant\"", "\"details\"", "The tab at the end."],
      ["defaultQuestion", "string", "", "A question the Assistant tab starts with."],
      ["defaultDraft", "string", "", "What is already written in the open conversation."],
      ["defaultOpen", "LinenSupportOpen", "", "A window or menu to start with: commands, macros, snooze, assign, tag, send-menu, note or shortcuts."],
      ["apps", "{ label: string; href?: string; icon: ReactNode; here?: boolean }[]", "[]", "The other parts of your app, in the bar at the start. here marks the inbox."],
      ["settingsHref", "string", "", "Adds the settings to that bar."],
      ["onNavigate", "(href: string) => void", "", "Go to a page with your router, in place of a full page load."],
      ["notice", "ReactNode", "", "A strip over the panels, for a trial or a warning."],
      ["appName", "string", "\"Support\"", "The name a screen reader hears for the bar and the logo."],
      ["logo", "ReactNode", "", "Your mark, 20px high."],
      ["className", "string", "", "Added to the outer element. Set a height here if it sits under a header of yours."],
    ],
    height: 900,
    mode: "light",
    source: {
      name: "Intercom",
      href: "https://www.intercom.com/helpdesk",
      text: "The panels, sizes, colours, type and order of things come from captures of the app, because the inbox needs an account. Its public help desk page and help articles were read live in December 2026 for the motion, the shortcuts and the dark colours. The assistant's words, the dashboard, the phone design and most of the motion are ours.",
    },
  },
  {
    name: "stone-files-screen",
    title: "Stone files",
    category: "workspace",
    description: "Browse the files of a team in tiles or a list. Pick, drag, rename, upload, share and restore them, and open one on a page of its own with comments. Studied from Dropbox.",
    usage: `"use client"

import { StoneFilesScreen, type StoneFilesItem, type StoneFilesPerson } from "@/components/screens/stone-files-screen"

async function send(url: string, method: string, body?: object) {
  const response = await fetch(url, { method, body: body && JSON.stringify(body) })
  if (!response.ok) return { error: "Try again." }
}

export function FilesPage({ files, people, me }: { files: StoneFilesItem[]; people: StoneFilesPerson[]; me: string }) {
  return (
    <StoneFilesScreen
      appName="Acme"
      workspace="Acme"
      items={files}
      people={people}
      me={me}
      storage={{ total: 2 * 1024 ** 4 }}
      linkTo={(file) => \`/f/\${file.id}\`}
      onCreate={(items) => send("/api/files", "POST", { items })}
      onUpdate={(ids, values) => send("/api/files", "PATCH", { ids, values })}
      onMove={(ids, folder) => send("/api/files/move", "POST", { ids, folder })}
      onDelete={(ids) => send("/api/files", "DELETE", { ids })}
      onRestore={(ids) => send("/api/files/restore", "POST", { ids })}
      onUpload={async (upload, { signal, progress }) => {
        const response = await fetch(\`/api/files/upload?name=\${encodeURIComponent(upload.name)}&folder=\${upload.parent ?? ""}\`, { method: "POST", body: upload.file, signal })
        if (!response.ok) return { error: "It was not saved." }
        progress(1)
        return response.json()
      }}
    />
  )
}`,
    notes: [
      "One flat list holds everything. A folder is an item with kind set to folder, and parent is the id of the folder an item is in. A deleted item stays in the list with deleted set, and the page for deleted files shows it.",
      "A control is only drawn when its callback is there. Pass only items and you get a browser that reads.",
      "Every change shows at once. If your callback throws or answers { error }, the files go back to how they were and a message says why. Rename, move, delete, star and tags have Undo.",
      "onUpload gets one file at a time, and three run together. Call progress with 0 to 1, and stop when signal says so. Answer with what your server knows, such as id, src and thumbnail. A file that failed stays in the tray with Retry.",
      "fetch can't tell how much of a file has been sent. Use XMLHttpRequest or the client of your storage if you want the bar to move.",
      "Pictures and videos come from thumbnail and src. renderPreview draws the rest, such as the pages of a document, and it wins over both. Without either one a file shows its icon.",
      "A new document, sheet or presentation reaches onCreate as an empty item. Make the real file on your server.",
      "Access goes down from a folder to what is in it, until an item has its own access. The screen only shows it. Check it on your server for each call.",
      "A password for a link goes to onUpdate once, inside link. Send back locked and never the password.",
      "Click, Shift and Cmd click, a drag box, the arrows and typing a name all pick files, as on a desktop. Move in the menu does what dragging does. On a phone, hold a file to pick it. Press ? for all the keys.",
      "It has a look of its own at the top of the file, light and dark, with two fonts from Fontsource. It changes nothing outside this screen.",
    ],
    props: [
      ["items", "StoneFilesItem[]", "[]", "Every folder and file, the deleted ones too."],
      ["people", "StoneFilesPerson[]", "[]", "id, name, email and image. Access, comments and activity name people by id."],
      ["me", "string", "", "The id of the person who is signed in. Without it nobody can write a comment."],
      ["workspace", "string", "\"\"", "The name of the team, above the sidebar."],
      ["suggested", "string[]", "[]", "Ids for the row of cards on the first page."],
      ["sections", "StoneFilesSection[]", "[]", "The groups under Quick access: id, name and the ids of their items. Starred files have their own group."],
      ["activity", "StoneFilesActivity[]", "[]", "What others did. unread puts a number on the bell."],
      ["comments", "StoneFilesComment[]", "[]", "time is the second of a video, and reply is the id of the comment it answers."],
      ["storage", "{ total: number; used?: number; href?: string }", "", "In bytes. Without used it adds up the sizes of the items."],
      ["steps", "{ label: string; done: boolean; href?: string }[]", "[]", "The Get started card. Leave it out and there is no card."],
      ["links", "StoneFilesNavLink[]", "[]", "More places in the sidebar that are pages of your app."],
      ["apps", "StoneFilesNavLink[]", "[]", "The same, under More in the rail."],
      ["defaultUploads", "StoneFilesUpload[]", "[]", "Uploads that start when the screen opens."],
      ["renderPreview", "(item: StoneFilesItem, at: { page?: number; time?: number }) => ReactNode", "", "Draws a file, small in a tile and large on its page. Answer null to use its picture or icon."],
      ["linkTo", "(item: StoneFilesItem) => string", "", "The address people get when they copy a link. Without it nothing copies one."],
      ["onItemsChange", "(items: StoneFilesItem[]) => void", "", "The whole list after each change."],
      ["onCreate", "(items: StoneFilesItem[]) => SaveAnswer | StoneFilesItem[]", "", "New folders, documents, web shortcuts and copies. Answer the saved items to use the ids of your server."],
      ["onUpdate", "(ids: string[], values: Partial<StoneFilesItem>) => SaveAnswer", "", "A new name, a star, tags, who has access, or the link."],
      ["onMove", "(ids: string[], folder: string | undefined) => SaveAnswer", "", "No folder means the first page."],
      ["onDelete, onRestore, onDeleteForever", "(ids: string[]) => SaveAnswer", "", "Into the deleted files, back from them, and gone for good."],
      ["onUpload", "(upload: StoneFilesUpload, by: { progress: (part: number) => void; signal: AbortSignal }) => Promise<Partial<StoneFilesItem> | { error: string } | void>", "", "Sends one file."],
      ["onDownload", "(ids: string[]) => void", "", "Start the download in your app."],
      ["onSectionsChange", "(sections: StoneFilesSection[]) => SaveAnswer", "", "All the groups under Quick access after a change."],
      ["onReadActivity", "(ids: string[]) => SaveAnswer", "", "The ones that were marked as read."],
      ["onComment, onUpdateComment, onDeleteComment", "(comment) => SaveAnswer, (id, values) => SaveAnswer, (ids) => SaveAnswer", "", "Write or answer, edit or resolve, and delete with its answers."],
      ["onInvite", "(people: string[], role: \"edit\" | \"view\", message: string) => SaveAnswer", "", "Asks people to join the team, by email address."],
      ["onInstallApp, onSignOut", "() => void", "", "The button for your desktop app, and signing out."],
      ["onNavigate", "(href: string) => void", "", "Use your own router for the links."],
      ["loading", "boolean", "false", "Shows grey shapes where the files will be."],
      ["error, onRetry", "string, () => void", "", "Why the files did not load, and the button that tries again."],
      ["defaultView", "\"files\" | \"shared\" | \"deleted\"", "\"files\"", "The page it starts on."],
      ["defaultFolder, defaultFile", "string", "", "The id of the folder or the file that starts open."],
      ["defaultLayout", "\"tiles\" | \"list\"", "tiles, a list on a phone", "How the files are shown at first."],
      ["defaultSelected", "string[]", "[]", "The files that start picked."],
      ["defaultQuery", "string", "\"\"", "Starts with a search."],
      ["defaultOpen", "StoneFilesOpen", "", "Starts with something open: new, activity, folder, share, settings, move, menu, info, comments, keys or people."],
      ["now", "string", "the clock", "The time now, as an ISO text."],
      ["appName, logo", "string, ReactNode", "\"Plain\"", "Your name, and your mark at the top of the rail."],
      ["className", "string", "", "On the outer element."],
    ],
    height: 900,
    mode: "light",
    source: {
      name: "Dropbox's files page",
      href: "https://www.dropbox.com",
      text: "The colours, the type sizes, the round corners and the times of the motion were read on the public pages, signed out, in December 2026. Its help pages gave part of the keys. The layout and the sizes come from captures of the app, because the files page needs an account. The files, the drawings, the words, the dark colours, the phone layout and the other keys are ours.",
    },
  },
  {
    name: "violet-analytics-screen",
    title: "Violet analytics",
    category: "workspace",
    description: "A report builder for product numbers: cards for the question, a chart and a table that answer it, funnels, retention, notes on a day, and boards you arrange. Studied from Mixpanel.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import {
  VioletAnalyticsScreen,
  type AnalyticsBoard,
  type AnalyticsReport,
  type PropertyInfo,
  type ReportAnswer,
} from "@/components/screens/violet-analytics-screen"

async function send(url: string, method: string, body?: object) {
  const response = await fetch(url, { method, body: JSON.stringify(body) })
  if (!response.ok) return { error: "That was not saved. Try again." }
}

async function ask(report: AnalyticsReport): Promise<ReportAnswer | { error: string }> {
  const response = await fetch("/api/query", { method: "POST", body: JSON.stringify(report) })
  if (!response.ok) return { error: "The numbers did not load." }
  return response.json()
}

export function AnalyticsPage({
  reports,
  boards,
  properties,
  now,
}: {
  reports: AnalyticsReport[]
  boards: AnalyticsBoard[]
  properties: PropertyInfo[]
  now: string
}) {
  const router = useRouter()

  return (
    <VioletAnalyticsScreen
      appName="Acme"
      project="Acme"
      now={now}
      properties={properties}
      defaultReports={reports}
      defaultBoards={boards}
      onQuery={ask}
      onCreateReport={(report) => send("/api/reports", "POST", report)}
      onUpdateReport={(id, report) => send(\`/api/reports/\${id}\`, "PUT", report)}
      onDeleteReport={(id) => send(\`/api/reports/\${id}\`, "DELETE")}
      onCreateBoard={(board) => send("/api/boards", "POST", board)}
      onUpdateBoard={(id, change) => send(\`/api/boards/\${id}\`, "PATCH", change)}
      onDeleteBoard={(id) => send(\`/api/boards/\${id}\`, "DELETE")}
      linkTo={(page) => ("id" in page ? \`/analytics/\${page.at}/\${page.id}\` : \`/analytics/\${page.at}\`)}
      onPageChange={(page) => router.replace("id" in page ? \`/analytics/\${page.at}/\${page.id}\` : \`/analytics/\${page.at}\`)}
      onNavigate={(href) => router.push(href)}
    />
  )
}`,
    notes: [
      "Pass events and it works out every chart, table and tooltip in the browser. That is quick for tens of thousands of events. For more, pass onQuery and answer on your server.",
      "onQuery gets the whole report and answers { kind, buckets, series } for insights, or groups for a funnel or retention. The types are in the file. Return { error } to show why it failed, with a button to try again. If you change the question while it waits, the old answer is dropped.",
      "The events, users and names pages read events and users, and so does See who on a point. With onQuery alone, pass the newest events for those pages.",
      "Times are read in the time of the project. A zone at the end is not read, so convert them first. Pass now from the server, or a page that is drawn there can differ from the browser.",
      "A change to a question is a draft until Save. Undo and redo step through it, and a draft stays while you look at another page. When a save fails, the draft stays and the reason shows.",
      "Metrics have letters. Add a formula such as A / B * 100 to work with them. It is read by a small parser in the file, never run as code.",
      "The eight colours of a chart stay apart for people who are colour blind, any two of them, in light and dark. They are --s1 to --s8 at the top of the file. Check them again when you change one. After eight, the colours come round again with a dashed line.",
      "A dotted end means that the hour, day, week or month is not over yet. It is left out of the average, and a comparison is cut to the same moment.",
      "There is one axis. Two metrics of a very different size read better as two reports, or with the log scale.",
      "The chart works with the keyboard: arrows move along it, Enter opens the menu of a point, Escape leaves it. Drag across a chart to zoom in on those days. Cards on a board move and resize from their menu too.",
      "It has a look of its own, set at the top of the file, light and dark. It changes nothing outside this screen. The fonts are DM Sans and Fira Code.",
    ],
    props: [
      ["events", "AnalyticsEvent[]", "[]", "id, name, time, user and props for each one, in any order."],
      ["users", "AnalyticsUser[]", "[]", "id, name, email and props. A filter or a breakdown reads these props too."],
      ["eventInfo", "EventInfo[]", "[]", "A description and a group for each event, shown in the picker."],
      ["properties", "PropertyInfo[]", "[]", "The keys in props, with a label, a description, text or number, and a sign such as $."],
      ["groups", "{ property: string; label: string }[]", "[]", "Properties you can count instead of people, such as the company."],
      ["onQuery", "(report: AnalyticsReport) => Promise<ReportAnswer | { error: string }>", "", "Answers a report on your server. Without it every number comes from events."],
      ["reports, defaultReports", "AnalyticsReport[]", "[]", "The saved reports. Pass reports when your app keeps the list, defaultReports when the screen does. boards and notes work the same way."],
      ["onReportsChange", "(reports: AnalyticsReport[]) => void", "", "The new list after each change."],
      ["onCreateReport", "(report: AnalyticsReport) => Created<AnalyticsReport>", "", "Save a new report. Answer the saved one to use the id of your server. Without it there is no Create report, and no Save as new."],
      ["onUpdateReport", "(id: string, report: AnalyticsReport) => SaveAnswer", "", "Save the changes to a report."],
      ["onDeleteReport", "(id: string) => SaveAnswer", "", "Delete it. The boards lose its card."],
      ["boards, defaultBoards", "AnalyticsBoard[]", "[]", "Boards with their cards. A card holds a report or a text, with a width of 12 columns and a height."],
      ["onBoardsChange", "(boards: AnalyticsBoard[]) => void", "", "The new list after each change."],
      ["onCreateBoard, onUpdateBoard, onDeleteBoard", "functions that save", "", "Update gets the id and only what changed. It runs when a card is added, moved, resized or taken off."],
      ["notes, defaultNotes", "AnalyticsNote[]", "[]", "Something that happened on a day. It shows under the chart."],
      ["onNotesChange", "(notes: AnalyticsNote[]) => void", "", "The new list after each change."],
      ["onCreateNote, onUpdateNote, onDeleteNote", "functions that save", "", "Without them the notes can only be read."],
      ["people, me", "AnalyticsPerson[], { id?: string; name: string; email?: string }", "", "Who made a report, and who is signed in."],
      ["project, projectNote", "string", "projectNote \"All project data\"", "The two lines at the top of the sidebar."],
      ["projects, onProjectChange", "{ id: string; name: string }[], (id: string) => void", "", "A list to change to another project."],
      ["now", "string", "the newest event", "The time in the project, ISO. Every range counts back from it."],
      ["defaultPage", "AnalyticsPage", "{ at: \"home\" }", "Where it starts: home, events, users, properties, reports, or a report or board with its id."],
      ["onPageChange", "(page: AnalyticsPage) => void", "", "Called with each new page, to keep the address in step."],
      ["linkTo", "(page: AnalyticsPage) => string", "", "The address of a page. Without it there is no button to copy a link."],
      ["defaultOpen", "VioletAnalyticsOpen", "", "Starts with something open, such as metric, dates, chart-menu or search."],
      ["upgradeHref, setupHref", "string", "", "The button for a bigger plan, and the page about sending events."],
      ["onNavigate", "(href: string) => void", "", "Opens a link with your router."],
      ["onSignOut", "() => void", "", "Shows Log out in the menu of the project."],
      ["loading, error, onRetry", "boolean, string, () => void", "", "Skeletons, or a message with a button to try again."],
      ["appName, logo", "string, ReactNode", "\"Plain\"", "The name and the mark at the top."],
      ["className", "string", "", "Added to the outer element."],
    ],
    height: 900,
    mode: "light",
    source: {
      name: "Mixpanel's report builder",
      href: "https://docs.mixpanel.com/docs/reports/insights",
      text: "The layout, the sizes and the spacing come from captures of the app and the pictures in its public help pages, read in December 2026. The app needs an account, so it was not seen live. The chart colours, the dark colours, the words and the motion are ours.",
    },
  },
  {
    name: "apricot-table-screen",
    title: "Apricot table",
    category: "workspace",
    description: "A base with table tabs, saved views and a dense grid: typed cells, ranges, copy and paste, fill, grouping, filters, an open record, and kanban and gallery views of the same data. Studied from Airtable.",
    usage: `"use client"

import { ApricotTableScreen, type BaseTable, type TablePerson } from "@/components/screens/apricot-table-screen"

async function send(method: string, url: string, body?: object) {
  const response = await fetch(url, { method, body: JSON.stringify(body) })
  if (!response.ok) return { error: "That was not saved. Try again." }
}

export function BasePage({ tables, people, me }: { tables: BaseTable[]; people: TablePerson[]; me: string }) {
  return (
    <ApricotTableScreen
      baseName="Winter collection"
      tables={tables}
      people={people}
      me={me}
      hrefFor={({ table, view, record }) => \`/base/\${table}/\${view}\${record ? \`/\${record}\` : ""}\`}
      onUpdateRecords={(table, patches) => send("PATCH", \`/api/tables/\${table}/records\`, patches)}
      onCreateRecords={(table, records, place) => send("POST", \`/api/tables/\${table}/records\`, { records, ...place })}
      onDeleteRecords={(table, ids) => send("DELETE", \`/api/tables/\${table}/records\`, ids)}
      onMoveRecords={(table, ids) => send("PUT", \`/api/tables/\${table}/order\`, ids)}
      onFieldsChange={(table, fields) => send("PUT", \`/api/tables/\${table}/fields\`, fields)}
      onViewsChange={(table, views) => send("PUT", \`/api/tables/\${table}/views\`, views)}
      onComment={(table, record, comment) => send("POST", \`/api/tables/\${table}/records/\${record}/comments\`, comment)}
    />
  )
}`,
    notes: [
      "One install has the grid, the kanban, the gallery and the open record, with their menus, empty states and waits. All of them read the same records, so an edit in one shows in the others.",
      "A table is a list of fields and a list of records. A select holds the id of its option, a date is yyyy-mm-dd, a person and a link hold lists of ids, and a percent of 40 is 40.",
      "Copy writes tab separated text and an HTML table, so cells go to a spreadsheet and come back. A paste reads each value for the type of its column, adds rows when there are more, and says how many values it left out.",
      "Undo and redo cover records, fields, views and tables while the page is open. An undo calls the same callbacks as an edit, so your server needs nothing extra.",
      "Saves go one after another in the order they were made. When one fails, the screen takes back that change and shows your message.",
      "Only the rows on screen are drawn. The demo has a table of 420 orders. Sorting, filtering and grouping run in the browser, so for many thousands of records send a part of the table.",
      "For a link that shows on both sides, set table on the field and back on the field it points at. A change to one side also sends the records on the other.",
      "Leave out a callback and its controls are gone. With no save callbacks at all you have a base people can read, filter and sort.",
      "Views change for this visit even without onViewsChange. Pass it to save them.",
      "It has a look of its own, set at the top of the file, light and dark. Change --tint, --tint-2 and --stripe for a base in another colour. The font is the one of the device, so there is nothing to load.",
      "Pictures in cells are drawn by renderFile. Without it a file shows its url as a picture, or the end of its name.",
    ],
    props: [
      ["tables", "BaseTable[]", "[]", "Every table, with its fields, records and views. The first field names the record."],
      ["people", "TablePerson[]", "[]", "Who a person field and a comment can name: id, name, email and color."],
      ["me", "string", "", "The id of the person who is signed in."],
      ["baseName, appName, homeHref", "string", "\"Untitled base\", \"Plain\", \"#\"", "The name of the base, the name of your app, and where the mark goes."],
      ["logo", "ReactNode", "", "Your mark, at the top of the rail."],
      ["sections", "(TableLink & { current?: boolean })[]", "", "The pages of the base in the middle of the top bar."],
      ["plan, launch", "TableLink", "", "The line about the plan, and the button beside Share."],
      ["accountLinks", "TableLink[]", "", "The links in the account menu."],
      ["notes", "TableNote[]", "", "What the bell lists. A note can open a record."],
      ["today", "string", "the day in the browser", "The day it is, as yyyy-mm-dd, for the filters on dates."],
      ["defaultTable, defaultView, defaultRecord", "string", "the first table and view", "Ids of what is open at the start."],
      ["defaultPanel", "ApricotTablePanel", "", "A panel that is open at the start, such as filter, group or addField."],
      ["defaultCells", "{ from: { record: string; field: string }; to?: { record: string; field: string } }", "", "The cells that are selected at the start."],
      ["loading, error, onRetry", "boolean, string, () => void", "", "Shows the skeleton, or your message with a button to try again."],
      ["onNavigate", "(href: string) => void", "", "Your router. Without it the links load the page."],
      ["hrefFor", "(at: { table: string; view: string; record?: string }) => string", "", "The address of a view or a record. Without it the copy link buttons are hidden."],
      ["renderFile", "(file: TableFile) => ReactNode", "", "Draws a file in a cell, on a card and in the record."],
      ["onUpdateRecords", "(table: string, patches: TablePatch[]) => SaveAnswer", "", "Saves values. A paste or a fill comes as one call. Without it nothing can be edited."],
      ["onCreateRecords", "(table: string, records: TableRecord[], place: TablePlace) => Answer<TableRecord[]>", "", "Saves new records. Answer them in the same order to use your own ids."],
      ["onDeleteRecords", "(table: string, ids: string[]) => SaveAnswer", "", "Deletes records."],
      ["onMoveRecords", "(table: string, ids: string[]) => SaveAnswer", "", "Every id of the table in its new order."],
      ["onFieldsChange", "(table: string, fields: TableField[]) => SaveAnswer", "", "Every field, after one was added, edited, copied or deleted."],
      ["onViewsChange", "(table: string, views: TableView[]) => SaveAnswer", "", "Every view, with its filters, sorts, groups, widths and hidden fields."],
      ["onCreateTable, onRenameTable, onDeleteTable", "(table: BaseTable | string, name?: string) => SaveAnswer", "", "Adding, renaming and deleting a table. Create gets the table, the other two get its id."],
      ["onRenameBase", "(name: string) => SaveAnswer", "", "Saves a new name for the base."],
      ["onComment", "(table: string, record: string, comment: TableComment) => Answer<TableComment>", "", "Saves a comment. It may answer the saved one."],
      ["onDeleteComment", "(table: string, record: string, comment: string) => SaveAnswer", "", "Deletes one of your own comments."],
      ["onAttach", "(files: File[]) => Answer<TableFile[]>", "", "Stores files and answers what to keep in the cell."],
      ["onInvite, onReadNotes, onSignOut", "(email: string) => SaveAnswer, () => SaveAnswer, () => void", "", "Inviting by email, marking the notes as read, and signing out."],
      ["className", "string", "", "Added to the outer element."],
    ],
    height: 900,
    mode: "light",
    source: {
      name: "Airtable's data view, its shared views and its product catalog template",
      href: "https://www.airtable.com/templates/product-catalog-and-orders/expZvMLT9L6c4yeBX",
      text: "The grid, its cells, its panels and its cards follow live shared views, read signed out in December 2026. The top bar, the table tabs, the sidebar and the open record are measured from captures of the app. The data, the words, the drawings, the dark colours and the phone layout are ours.",
    },
  },
  {
    name: "counter-orders-screen",
    title: "Counter orders",
    category: "workspace",
    description: "The orders of a shop: a list with saved views, filters and bulk actions, one order with fulfillment, refunds, edits and a timeline, and a new order with drafts. Studied from Shopify.",
    usage: `"use client"

import { CounterOrdersScreen, type Order, type OrderCustomer, type OrderProduct, type OrderStaff } from "@/components/screens/counter-orders-screen"

async function send(method: string, url: string, body?: object) {
  const response = await fetch(url, { method, body: JSON.stringify(body) })
  if (!response.ok) return { error: "That was not saved. Try again." }
}

export function OrdersPage({ orders, products, customers, staff, me }: { orders: Order[]; products: OrderProduct[]; customers: OrderCustomer[]; staff: OrderStaff[]; me: OrderStaff }) {
  return (
    <CounterOrdersScreen
      appName="Acme"
      defaultOrders={orders}
      products={products}
      customers={customers}
      staff={staff}
      me={me}
      currency="USD"
      tax={{ name: "Sales tax", rate: 8.875 }}
      shippingRates={[{ name: "Standard", price: 600 }]}
      carriers={[{ name: "Parcel Post", href: "https://parcelpost.example/track/{number}" }]}
      onUpdate={(order, action) => send("POST", \`/api/orders/\${order.id}/actions\`, action)}
      onCreate={(order) => send("POST", "/api/orders", order)}
      onDeleteDraft={(id) => send("DELETE", \`/api/drafts/\${id}\`)}
      onViewsChange={(views) => send("PUT", "/api/order-views", views)}
    />
  )
}`,
    notes: [
      "One install has the list, an order, the refund, the edit, the drafts and a new order, with their windows, empty states and waits. All of them read the same orders, so a refund also changes the list and the numbers above it.",
      "Every amount is a whole number in the smallest unit of the currency, so 1850 is $18.50. You never pass a total. orderSums works out the subtotal, the discount, the tax and the balance from the lines, payments and refunds, and you can import it for your own pages.",
      "onUpdate gets the whole order and an action that says what was done, such as fulfill, refund or tags. Save the action, and not the whole order, when more people work in one shop.",
      "The screen only records a refund, a payment, an invoice or a message to a customer. Your server has to move the money and send the email. Check the amounts there again.",
      "A change shows at once. When its save fails, the screen puts the order back and shows your message. In the demo that happens when you mark order #1044 as fulfilled.",
      "Notes, tags and a new order wait for Save in the black bar. Leaving with changes that are not saved asks first, on the refund and the edit too. Closing the tab asks in the words of the browser.",
      "Leave out a callback and its controls are gone. Without onUpdate, onCreate and onDeleteDraft people can read, search, print and export the orders.",
      "The dates are in the time of the shop and have no zone. Pass now in the same time, or the numbers for today count the wrong orders.",
      "Search, filters, sorting and pages run in the browser. For many thousands of orders, send the last few months.",
      "Restocking changes the counts in the product window until the page reloads. The action has the lines, so your server can keep the real count.",
      "Print makes a packing slip for each order, with no prices. Export makes a CSV file in the browser.",
      "It has a look of its own, set at the top of the file, light and dark. --bar is the black top bar, and --wait, --owed, --done and --new are the colours of the badges.",
    ],
    props: [
      ["defaultOrders", "Order[]", "[]", "The orders and the drafts to start with, when the screen keeps the list. A draft has draft set."],
      ["orders, onOrdersChange", "Order[], (orders: Order[]) => void", "", "For an app that keeps the list itself."],
      ["onUpdate", "(order: Order, action: OrderAction) => Promise<SaveAnswer> | SaveAnswer", "", "Save one change to an order. Answer { error } to take it back."],
      ["onCreate", "(order: Order) => Promise<Order | SaveAnswer> | Order | SaveAnswer", "", "Save a new order or a new draft. Answer the saved one to use its id and number."],
      ["onDeleteDraft", "(id: string) => Promise<SaveAnswer> | SaveAnswer", "", "Delete a draft."],
      ["onCreateLabel", "(order: Order) => void", "", "Shows Create shipping label. Open your own page for it."],
      ["products", "OrderProduct[]", "[]", "What can be added to an order: a title, an image and variants with a price and a stock."],
      ["customers", "OrderCustomer[]", "[]", "Who a new order can be for. The customers of the orders are added to them."],
      ["staff", "OrderStaff[]", "[]", "Who did what on the timeline, and who a comment can mention."],
      ["me", "OrderStaff", "{ id: \"me\", name: \"You\" }", "Who is signed in. People can change only their own comments."],
      ["views", "OrderView[]", "five views", "The tabs over the list. A view with fixed set can be copied, but not renamed or deleted."],
      ["onViewsChange", "(views: OrderView[]) => Promise<SaveAnswer> | SaveAnswer", "", "Save the views. Without it nobody can make one."],
      ["currency", "string", "\"USD\"", "The code of the currency."],
      ["weightUnit", "string", "\"lb\"", "The unit of the weights."],
      ["tax", "{ name: string; rate: number }", "", "The tax on a new order, in percent."],
      ["shippingRates", "{ name: string; price: number }[]", "[]", "The rates to pick from for shipping."],
      ["carriers", "{ name: string; href?: string }[]", "[]", "Who brings the parcels. {number} in href becomes the tracking number."],
      ["now", "string", "the time of the device", "Now, in the time of the shop, such as 2026-12-24T14:30:00. The clock goes on from there."],
      ["pageSize", "number", "25", "How many orders a page has."],
      ["defaultPlace", "OrdersPlace", "{ page: \"orders\" }", "Where it opens: orders, drafts, order, refund, edit or create, with a filter, a selection or a window."],
      ["onPlaceChange", "(place: OrdersPlace) => void", "", "Called on each move, to keep the address in step."],
      ["links, channels, footerLinks", "ShopLink[]", "", "The other pages in the sidebar: label, href, icon and count."],
      ["accountLinks", "ShopLink[]", "", "The links in the account menu."],
      ["onNavigate", "(href: string) => void", "", "Called for each link that leaves the screen. Give it your router."],
      ["helpHref", "string", "", "Shows the link under the list."],
      ["mapHref", "(address: OrderAddress) => string", "", "Shows View map under an address."],
      ["loading", "boolean", "false", "Shows the skeleton."],
      ["error, onRetry", "string, () => void", "", "Shows what went wrong instead of the page, with Try again."],
      ["appName, logo", "string, ReactNode", "\"Acme\"", "Your name and mark in the top bar."],
      ["className", "string", "", "On the outer element."],
    ],
    height: 900,
    mode: "light",
    source: {
      name: "Shopify's admin, the orders pages",
      href: "https://www.shopify.com",
      text: "The layout, the sizes and the light colours follow captures of the app, measured in December 2026. The admin needs an account, so nobody opened it. The times of most motion come from the public stylesheet of its design system. The dark colours, the phone layout, the keys on the list and on an order, the words, the drawings and the sample shop are ours.",
    },
  },
  {
    name: "meadow-home-screen",
    title: "Meadow home",
    category: "workspace",
    description: "The home of a small company in the middle of a pale green page: starred projects you drag into order, your schedule and what is yours to do. Projects open with their tools as cards, to-dos on a curve you can drag, messages and talks. Studied from Basecamp.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { MeadowHomeScreen, type HomeActivity, type HomeList, type HomePerson, type HomeProject, type HomeTodo } from "@/components/screens/meadow-home-screen"

async function save(method: string, url: string, body?: object) {
  const response = await fetch(url, { method, body: body && JSON.stringify(body) })
  if (!response.ok) return { error: "That was not saved. Try again." }
}

export function HomePage(props: { me: HomePerson; people: HomePerson[]; projects: HomeProject[]; lists: HomeList[]; todos: HomeTodo[]; activity: HomeActivity[]; now: string }) {
  const router = useRouter()

  return (
    <MeadowHomeScreen
      company="Acme"
      me={props.me}
      people={props.people}
      defaultProjects={props.projects}
      defaultLists={props.lists}
      defaultTodos={props.todos}
      activity={props.activity}
      now={props.now}
      timeZone="Europe/Lisbon"
      onCreateProject={(project) => save("POST", "/api/projects", project)}
      onUpdateProject={(id, values) => save("PATCH", \`/api/projects/\${id}\`, values)}
      onOrderProjects={(ids) => save("PUT", "/api/projects/order", ids)}
      onCreateTodo={(todo) => save("POST", "/api/todos", todo)}
      onUpdateTodo={(id, values) => save("PATCH", \`/api/todos/\${id}\`, values)}
      onOrderTodos={(listId, ids) => save("PUT", \`/api/lists/\${listId}/order\`, ids)}
      onComment={(comment) => save("POST", "/api/comments", comment)}
      toolHref={(project, tool) => \`/projects/\${project}/\${tool}\`}
      onNavigate={(href) => router.push(href)}
    />
  )
}`,
    notes: [
      "One install has the home page and the pages behind it: a project, its messages, one message, to-dos with the curve, one to-do, the chat, the schedule and all activity. Your own tasks, events, bookmarks, activity and notes open from the bar at the bottom.",
      "Everything is in one list of its kind, and points at its project or its list by id. Comments are one list too: on is the id of a message, a to-do, a question or a talk. The chat of a project uses the id of the project.",
      "Every change shows at once and is saved after. When a callback throws or answers { error }, the change goes back and the reason is shown. A create may answer the saved item, so your own id is used.",
      "Leave a callback out and its control is not drawn. Without any of them the screen only reads.",
      "Projects and to-dos are dragged with the mouse, with a finger after holding it for a moment, or with Alt and an arrow key. Escape puts back what you hold. The dots on the curve and the hand of the gauge take the arrow keys, Page Up, Page Down, Home and End.",
      "Hold Shift for a moment and the keys appear beside what they open. Shift with J searches, Cmd or Ctrl with J or K does too. The menu under your face lists them all.",
      "Files, the card board and the questions are cards on the project. They have no page here: toolHref says where they go. Messages take plain text with **bold**, lists and links, never HTML.",
      "now is the time on your server. It keeps the greeting, the days and the ages of things the same on the server and in the browser. Pass timeZone with it.",
      "The green, the paper and the colours of the cards are at the top of the file, light and dark. The drop under the buttons goes through five papers. It changes nothing outside this screen. The font is Public Sans, which is free.",
      "It is as tall as the window and scrolls inside. Below 1180px the activity goes under the projects and the news lies over the page. On a phone the bar at the bottom has icons.",
    ],
    props: [
      ["me", "HomePerson", "a person called You", "Who is signed in: id, name and role."],
      ["people", "HomePerson[]", "[]", "Everyone, you too. Their initials are drawn on a colour that stays the same for each id."],
      ["defaultProjects", "HomeProject[]", "[]", "id, name, about, client, hue, people, everyone, starred, visitedAt, starts, ends and tools."],
      ["defaultLists", "HomeList[]", "[]", "The to-do lists of all projects. onCurve puts one on the curve as a dot in its hue."],
      ["defaultTodos", "HomeTodo[]", "[]", "listId, title, people, due, notes, done, by, and next for the ones on top of your own tasks."],
      ["defaultMessages", "HomeMessage[]", "[]", "projectId, title, kind, by, at and text."],
      ["defaultComments", "HomeComment[]", "[]", "What people wrote, with on for the thing it is about. The chats and the talks are in here too."],
      ["defaultCheers", "HomeCheer[]", "[]", "A word or an emoji on a message or a comment, up to 16 letters."],
      ["defaultEvents", "HomeEvent[]", "[]", "projectId, title, day, from, to and people. Without from it lasts all day."],
      ["defaultCurves", "HomeCurve[]", "[]", "Every update of the curve: the place of each list from 0 to 100, who moved it and a note. The newest one counts."],
      ["defaultProgress", "HomeProgress[]", "[]", "Every update of how far along a project is: value, mood and a note. The newest one counts."],
      ["defaultNews", "HomeNews[]", "[]", "What is new for you, with the place it opens. read moves it down."],
      ["defaultTalks", "HomeTalk[]", "[]", "Direct talks: the other people, and how much is unread."],
      ["defaultBookmarks", "HomeBookmark[]", "[]", "The ids of messages, to-dos and projects."],
      ["defaultNotes", "string", "\"\"", "The text of My notes. It is saved a moment after you stop typing."],
      ["activity", "HomeActivity[]", "[]", "What happened, the newest first. What you do here goes on top until you pass a new list."],
      ["files, columns, questions", "HomeFile[], HomeColumn[], HomeQuestion[]", "[]", "What the cards for the files, the card board and the questions show."],
      ["now, timeZone", "string, string", "the newest activity, \"UTC\"", "The time it is, as ISO, and where the clock is."],
      ["loading", "boolean", "false", "Draws the page in grey blocks."],
      ["error, onRetry", "string, () => void", "", "Why it did not load, and what Try again does."],
      ["onCreateProject", "(project: HomeProject) => Created<HomeProject>", "", "Shows Make a new project."],
      ["onUpdateProject", "(id: string, values: Partial<HomeProject>) => SaveAnswer", "", "The star, the name, the dates, the people and the tools."],
      ["onOrderProjects", "(ids: string[]) => SaveAnswer", "", "The starred projects in their new order. Turns on dragging them."],
      ["onCreateList, onUpdateList", "(list: HomeList) => Created<HomeList>, (id: string, values: Partial<HomeList>) => SaveAnswer", "", "A new list, its colour, and whether it is on the curve."],
      ["onCreateTodo", "(todo: HomeTodo) => Created<HomeTodo>", "", "Shows Add a to-do."],
      ["onUpdateTodo", "(id: string, values: Partial<HomeTodo>) => SaveAnswer", "", "Ticked off, words, people, day, notes, another list, or up next."],
      ["onDeleteTodo", "(id: string) => SaveAnswer", "", "Undo after it makes the to-do again with onCreateTodo."],
      ["onOrderTodos", "(listId: string, ids: string[]) => SaveAnswer", "", "The open to-dos of one list in their new order."],
      ["onCreateMessage, onUpdateMessage", "(message: HomeMessage) => Created<HomeMessage>, (id: string, values: Partial<HomeMessage>) => SaveAnswer", "", "Post a message, and edit your own."],
      ["onComment, onUpdateComment, onDeleteComment", "(comment: HomeComment) => Created<HomeComment>, (id: string, text: string) => SaveAnswer, (id: string) => SaveAnswer", "", "Comments, chat and talks. You edit and delete only your own."],
      ["onCheer, onDeleteCheer", "(cheer: HomeCheer) => Created<HomeCheer>, (id: string) => SaveAnswer", "", "Shows the smile, and lets you take your own back."],
      ["onCreateEvent", "(event: HomeEvent) => Created<HomeEvent>", "", "Shows New event."],
      ["onMoveCurve", "(curve: HomeCurve) => Created<HomeCurve>", "", "Lets the dots be dragged. Called once, on Save this update."],
      ["onProgress", "(progress: HomeProgress) => Created<HomeProgress>", "", "Lets the hand of the gauge be moved."],
      ["onReadNews", "(ids: string[], read: boolean) => SaveAnswer", "", "One, or all of them with Mark all read."],
      ["onReadTalk, onCreateTalk", "(id: string) => SaveAnswer, (talk: HomeTalk) => Created<HomeTalk>", "", "A talk was opened, and a new one with somebody."],
      ["onBookmark", "(id: string, on: boolean) => SaveAnswer", "", "Shows Bookmark on messages, to-dos and projects."],
      ["onSaveNotes", "(text: string) => SaveAnswer", "", "Lets My notes be written in."],
      ["defaultTint, onTintChange", "HomeTint, (tint: HomeTint) => void", "\"green\"", "The paper of the page: green, blue, cream, pink or purple."],
      ["defaultPlace, onPlaceChange", "HomePlace, (place: HomePlace) => void", "the home page", "The page it starts on, with the id of the project, the message or the to-do, and each new one to keep the address in step."],
      ["defaultMine", "HomeMine", "", "Starts with one of your own things open: tasks, events, bookmarks, activity or notes."],
      ["defaultOpen, defaultSearch", "HomeOpen, string", "", "Starts with a window open: jump, news, progress or new-project. The second is typed in the jump box."],
      ["defaultDay", "string", "today", "The day picked in the calendar on the home page, yyyy-mm-dd."],
      ["toolHref", "(projectId: string, tool: HomeTool) => string", "", "Where the files, the card board and the questions go. Without it their titles are no links."],
      ["links", "{ label: string; href: string }[]", "[]", "In the menu under your face."],
      ["inviteHref", "string", "", "Shows Invite people."],
      ["onNavigate", "(href: string) => void", "", "Go to a page with your router, in place of a full page load."],
      ["company", "string", "the app name", "On top of the projects."],
      ["appName, logo", "string, ReactNode", "\"Plain\"", "Your name and mark at the top."],
      ["className", "string", "", "For the outer element. It is as tall as the window."],
    ],
    height: 900,
    mode: "light",
    source: {
      name: "Basecamp",
      href: "https://basecamp.com/features",
      text: "Version 5, new in 2026. The sizes, the colours and the pages come from captures of the app from June 2026. The jump box at the top, the keys on Shift and the sheets for your own things come from the pictures on its help pages, read in December 2026. The app itself is behind an account and was not used. The font, the dark theme, the phone, the times of the motion and all words are ours, and the coloured top is on project cards, where the product has it on folders.",
    },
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
