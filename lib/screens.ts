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
      ["onLogIn", "(details: { email: string; password: string }) => Promise<string | void>", "", "Return nothing when it worked, or the message to show."],
      ["onSignUp", "(details: { email: string; password: string }) => Promise<string | void>", "", "Make the account and email the code."],
      ["onSendCode", "(email: string, reason: CodeReason) => Promise<string | void>", "", "Email a code. The reason is log-in, sign-up or reset."],
      ["onCheckCode", "(code: string, email: string, reason: CodeReason) => Promise<string | void>", "", "Check the code."],
      ["onNewPassword", "(password: string, email: string) => Promise<string | void>", "", "Save the new password, after the code for a reset."],
      ["onProfile", "(profile: { name: string; birthday: string }) => Promise<string | void>", "", "Save the name and the birthday. Without it there is no profile step."],
      ["onProvider", "(provider: Provider) => Promise<string | void>", "", "Called with the one that was pressed. Without it the buttons are hidden."],
      ["providers", "Provider[]", "[\"google\", \"apple\", \"microsoft\"]", "Which buttons, in order: google, apple, microsoft, github, gitlab, bitbucket, chatgpt, passkey, sso and email."],
      ["onDone", "() => void", "", "Signed in. Go to the app."],
      ["defaultStep", "PillAuthStep", "\"log-in\"", "Where it starts: log-in, password, sign-up, create-password, code, profile, reset, new-password or changed."],
      ["defaultEmail", "string", "", "Fills in the email. Pass it when it starts after the first step."],
      ["defaultReason", "CodeReason", "", "What the code is for, when it starts on the code."],
      ["onStepChange", "(step: PillAuthStep) => void", "", "Called with each new step, to keep the address in step or to count them."],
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
      ["onSignIn", "(details: { email: string; password: string }) => Promise<string | void>", "", "Return nothing when it worked, or the message to show."],
      ["onSignUp", "(details: { email: string; password: string }) => Promise<string | void>", "", "Make the account and email a link that confirms the address."],
      ["onSendLink", "(email: string, reason: LinkReason) => Promise<string | void>", "", "Email a link. The reason is sign-up or reset. It also runs when they ask for it again."],
      ["onNewPassword", "(password: string) => Promise<string | void>", "", "Save the new password."],
      ["onSso", "(email: string) => Promise<string | void>", "", "Send them to their company's own sign in page. Without it there is no SSO."],
      ["onProvider", "(provider: Provider) => Promise<string | void>", "", "Called with the one that was pressed. Without it the buttons are hidden."],
      ["providers", "Provider[]", "[\"github\", \"google\", \"sso\"]", "Which buttons, in order. With three or more they sit three in a row, and two in a row on sign up when only two are left."],
      ["moreProviders", "Provider[]", "[\"gitlab\", \"bitbucket\"]", "The ones behind More options. Pass an empty list to leave that out."],
      ["onDone", "() => void", "", "Signed in. Go to the app."],
      ["defaultStep", "GridAuthStep", "\"sign-in\"", "Where it starts: sign-in, sso, sign-up, reset, sent, new-password or changed."],
      ["defaultEmail", "string", "", "Fills in the email."],
      ["defaultReason", "LinkReason", "\"reset\"", "What the link is for, when it starts on sent."],
      ["onStepChange", "(step: GridAuthStep) => void", "", "Called with each new step, to keep the address in step or to count them."],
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
      ["onLogIn", "(details: { email: string; password: string }) => Promise<string | void>", "", "Return nothing when it worked, or the message to show."],
      ["onSignUp", "(details: { email: string; password: string; choices: string[] }) => Promise<string | void>", "", "Make the account and email a link that confirms the address."],
      ["onSendLink", "(email: string, reason: LinkReason) => Promise<string | void>", "", "Email a link. The reason is sign-up or reset. It also runs when they ask for it again."],
      ["onNewPassword", "(password: string) => Promise<string | void>", "", "Save the new password."],
      ["onSso", "(email: string) => Promise<string | void>", "", "Send them to their company's own login page. Without it there is no SSO."],
      ["onProvider", "(provider: Provider) => Promise<string | void>", "", "Called with the one that was pressed. Without it the buttons are hidden, and a sign up starts on the form."],
      ["providers", "Provider[]", "[\"google\", \"microsoft\"]", "Which buttons, in order."],
      ["onDone", "() => void", "", "Logged in. Go to the app."],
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
      ["onLogIn", "(details: { email: string; password: string; remember: boolean }) => Promise<string | { twoStep: true } | void>", "", "Return nothing when it worked, the message to show, or { twoStep: true } to ask for a code."],
      ["onCode", "(details: { code: string; method: CodeMethod }) => Promise<string | void>", "", "Check the second step. The method is app, text or backup."],
      ["onSendCode", "() => Promise<string | void>", "", "Text a code. Without it there is no text message way."],
      ["onSignUp", "(account: NewAccount) => Promise<string | void>", "", "email, name, password, country and updates. Make the account and email a link that confirms the address."],
      ["onSendLink", "(email: string, reason: LinkReason, backupEmail?: string) => Promise<string | void>", "", "Email a link. The reason is verify or reset. It also runs when they ask for it again."],
      ["onNewPassword", "(password: string) => Promise<string | void>", "", "Save the new password."],
      ["onSso", "(email: string) => Promise<string | void>", "", "Send them to their company's own login page. Without it there is no SSO."],
      ["onProvider", "(provider: Provider) => Promise<string | void>", "", "Google or the passkey. Without it they are hidden."],
      ["onDone", "() => void", "", "Signed in. Go to the app."],
      ["providers", "Provider[]", "[\"google\", \"passkey\", \"sso\"]", "Which buttons, in order."],
      ["countries", "string[]", "eight samples", "The country menu on the sign up."],
      ["benefits", "Benefit[]", "three samples", "title and text beside the sign up form on a wide window."],
      ["mailHref", "string", "", "Shows Open your mail after a sign up."],
      ["defaultStep", "WaveAuthStep", "\"log-in\"", "Where it starts: log-in, sso, code, another-way, text-code, backup-code, sign-up, verify, verified, reset, sent, new-password or changed."],
      ["defaultEmail", "string", "", "Fills in the email. Pass it when it starts on verify, verified, sent or new-password."],
      ["onStepChange", "(step: WaveAuthStep) => void", "", "Called with each new step."],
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
      ["onLogIn", "(details: { email: string; password: string; region?: string }) => Promise<string | { twoStep: true } | void>", "", "Return nothing when it worked, the message to show, or { twoStep: true } to ask for a code."],
      ["onSignUp", "(details: { email: string; password: string; region?: string }) => Promise<string | void>", "", "Make the account and email a link that confirms the address."],
      ["onSendLink", "(email: string, reason: LinkReason) => Promise<string | void>", "", "Email a link. The reason is verify or reset. It also runs when they ask for it again."],
      ["onNewPassword", "(password: string) => Promise<string | void>", "", "Save the new password."],
      ["onCode", "(code: string) => Promise<string | void>", "", "Check the six digits from their authenticator app."],
      ["onSso", "(email: string) => Promise<string | void>", "", "Send them to their company's own login page. Without it there is no SSO."],
      ["onProvider", "(provider: Provider) => Promise<string | void>", "", "Called with the logo that was pressed, or passkey. Without it the logos and the passkey are hidden."],
      ["onDone", "() => void", "", "Logged in. Go to the app."],
      ["providers", "Provider[]", "[\"google\", \"github\", \"gitlab\", \"sso\", \"passkey\"]", "Which buttons, in order. The passkey is left off the sign up."],
      ["regions", "Region[]", "US and EU", "value, label, flag and points for each place data is kept. Pass an empty list to leave the menu out."],
      ["region, onRegionChange", "string, (region: string) => void", "", "The region that is picked, and what to do with a new one."],
      ["comments", "Partial<Record<SkyAuthStep, [string, string]>>", "our own", "Your two lines for any step."],
      ["defaultStep", "SkyAuthStep", "\"log-in\"", "Where it starts: log-in, password, two-step, sso, sign-up, sign-up-password, verify, reset, reset-sent, new-password, changed or done."],
      ["defaultEmail", "string", "", "Fills in the email. Pass it when it starts on a step after the email."],
      ["onStepChange", "(step: SkyAuthStep) => void", "", "Called with each new step, to keep the address in step or to count them."],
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
      ["onLogIn", "(details: { email: string; password: string }) => Promise<string | void>", "", "Return nothing when it worked, or the message to show."],
      ["onSignUp", "(details: { email: string; password: string }) => Promise<string | void>", "", "Make the account."],
      ["onProfile", "(profile: { name: string; age: number; interests: string[] }) => Promise<string | void>", "", "Save the answers to the three questions."],
      ["onSendLink", "(email: string) => Promise<string | void>", "", "Email a reset link. It also runs when they ask for it again."],
      ["onNewPassword", "(password: string) => Promise<string | void>", "", "Save the new password."],
      ["onDone", "() => void", "", "Logged in, or signed up. Go to the app."],
      ["images", "GalleryImage[]", "eight drawings", "src or art, alt, width and height for each picture."],
      ["captions", "string[]", "a line for each set", "Under the pictures, in order. Empty when you pass your own images."],
      ["interests", "InterestGroup[]", "four groups", "title and options for each group in the last question."],
      ["minInterests", "number", "3", "How many they pick before they can go on."],
      ["minAge", "number", "13", "The youngest age that can sign up."],
      ["defaultStep", "GalleryAuthStep", "\"log-in\"", "Where it starts: log-in, sign-up, create-password, name, age, interests, done, reset, sent, new-password or changed."],
      ["defaultEmail", "string", "", "Fills in the email. Pass it when it starts on create-password, sent or new-password."],
      ["onStepChange", "(step: GalleryAuthStep) => void", "", "Called with each new step, to keep the address in step or to count them."],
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
      ["onLogIn", "(details: { email: string; password: string }) => Promise<string | void>", "", "Return nothing when it worked, or the message to show."],
      ["onSignUp", "(details: { email: string; password: string }) => Promise<string | void>", "", "Make the account and email a code."],
      ["onSendCode", "(email: string, reason: CodeReason) => Promise<string | void>", "", "Email a code. The reason is log-in, sign-up or reset. It also runs when they ask for it again."],
      ["onCode", "(details: { email: string; code: string; reason: CodeReason }) => Promise<string | void>", "", "Check the code."],
      ["onNewPassword", "(details: { password: string; signOutOthers: boolean }) => Promise<string | void>", "", "Save the new password."],
      ["onPasskey", "() => Promise<string | void>", "", "Ask the browser for a passkey. Without it there is no passkey."],
      ["onProvider", "(provider: Provider) => Promise<string | void>", "", "Called with the one that was pressed. Without it the buttons are hidden."],
      ["providers", "Provider[]", "[\"microsoft\", \"gitlab\", \"github\", \"google\"]", "Which buttons, in order."],
      ["onDone", "() => void", "", "Signed in. Go to the app."],
      ["highlights", "Highlight[]", "three samples", "icon, title, label and detail for each one beside the sign up."],
      ["defaultStep", "CircuitAuthStep", "\"log-in\"", "Where it starts: log-in, password, methods, code, passkey, sign-up, verify, forgot, reset-code, new-password or changed."],
      ["defaultEmail", "string", "", "Fills in the email. Pass it when it starts on a step after the email."],
      ["onStepChange", "(step: CircuitAuthStep) => void", "", "Called with each new step, to keep the address in step or to count them."],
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
      ["onLogIn", "(details: { email: string; password: string }) => Promise<string | void>", "", "Return nothing when it worked, or the message to show."],
      ["onSignUp", "(details: { email: string; password: string }) => Promise<string | void>", "", "Make the account and email a code that confirms the address."],
      ["onVerify", "(code: string) => Promise<string | void>", "", "Check the code from that email."],
      ["onResendCode", "(email: string) => Promise<string | void>", "", "Email a new code."],
      ["onSendLink", "(email: string) => Promise<string | void>", "", "Email a link to set a new password."],
      ["onNewPassword", "(password: string) => Promise<string | void>", "", "Save the new password."],
      ["onSso", "(email: string) => Promise<string | void>", "", "Send them to their company's own sign in page. Leave out to hide SSO."],
      ["onProvider", "(provider: Provider) => Promise<string | void>", "", "Leave out to hide the provider buttons."],
      ["onDone", "() => void", "", "Signed in. Go to the app."],
      ["appName", "string", '"Plain"', "Your name, on the sign up button and the last step."],
      ["logo", "React.ReactNode", "", "Your mark, above the title. Size it in em: it is 48px, and 32px on a phone."],
      ["providers", "Provider[]", '["github", "gitlab", "chatgpt", "google"]', "The buttons under the form, in order. SSO is added after them."],
      ["defaultStep", "LatticeAuthStep", '"log-in"', "Where it starts."],
      ["defaultEmail", "string", '""', "Fills the email in."],
      ["onStepChange", "(step: LatticeAuthStep) => void", "", "Called with each new step."],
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
      ["onEmail", "(email) => Promise<string | void>", "", "Runs before the password step."],
      ["onPassword", "({ email, password }) => Promise<string | void | { verify }>", "", "Checks the email and password. Required."],
      ["onSendCode", '(email, "email" | "sms") => Promise<string | void>', "", "Sends a second step code. Required."],
      ["onSecondStep", "(code, method) => Promise<string | void>", "", "Checks the second step code. Required."],
      ["onSignUp", "(details) => Promise<string | void>", "", "Keeps the name, email and country and emails a code. Required."],
      ["onVerify", "(email, code) => Promise<string | void>", "", "Checks the code for a new email. Required."],
      ["onSetPassword", "(password) => Promise<string | void>", "", "Saves the first password. Required."],
      ["onProfile", "(profile) => Promise<string | void>", "", "Saves the set up answers. Required."],
      ["onSendReset", "(email) => Promise<string | void>", "", "Emails a reset code. Required."],
      ["onCheckReset", "(email, code) => Promise<string | void>", "", "Checks the reset code. Required."],
      ["onNewPassword", "(password) => Promise<string | void | { verify }>", "", "Saves the new password. Required."],
      ["onProvider", "(provider) => Promise<string | void>", "", "Starts a provider sign in. Leave out to hide the buttons."],
      ["onDone", "() => void", "", "Signed in."],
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
      ["onLogIn", "(details: { email: string; password: string }) => Promise<string | { next } | void>", "", "Check the email and password. next is two-factor, passkey or verify-device."],
      ["onCode", "(code: string, trust: boolean) => Promise<string | { next } | void>", "", "The six digits from their app, and the box to trust this device."],
      ["onBackupCode", "(code: string) => Promise<string | { next } | void>", "", "One of the codes they saved."],
      ["onPasskey", "() => Promise<string | void>", "", "Ask the browser for a passkey and check it. Without it passkeys are hidden."],
      ["onCheckLink", "(reason: \"device\" | \"email\", trust: boolean) => Promise<string | void>", "", "They say they opened the link."],
      ["onSendLink", "(email: string, reason: LilacAuthLink) => Promise<string | void>", "", "Email a link. The reason is device, email or reset."],
      ["onNewPassword", "(password: string) => Promise<string | void>", "", "Save the new password."],
      ["onSignUp", "(details: { firstName, lastName, email, password }) => Promise<string | void>", "", "Make the account and email a link that confirms the address."],
      ["onWorkspace", "(details: { company: string; handle: string }) => Promise<string | void>", "", "The company's name and the short name of its workspace."],
      ["onSetUpCode", "(code: string) => Promise<string | void>", "", "Turn two step sign in on with the first code."],
      ["onAddPasskey", "() => Promise<string | void>", "", "Make a passkey. Without it that step is skipped."],
      ["onDone", "() => void", "", "Logged in, or done signing up. Go to the app."],
      ["defaultStep", "LilacAuthStep", "\"log-in\"", "Where it starts: log-in, two-factor, backup-code, passkey, verify-device, reset, reset-sent, new-password, password-changed, sign-up, sign-up-password, verify-email, email-verified, company, handle, set-up-code, backup-codes, add-passkey or done."],
      ["defaultEmail", "string", "", "Fills in the email."],
      ["minPassword", "number", "10", "The shortest password a new account takes."],
      ["setupKey", "string", "", "The secret to type into an authenticator app."],
      ["qr", "ReactNode", "", "The QR code of that secret."],
      ["backupCodes", "string[]", "[]", "The single use codes to save."],
      ["onStepChange", "(step: LilacAuthStep) => void", "", "Called with each new step."],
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
      ["onCreate", "(workspace: NewWorkspace) => Promise<string | void>", "", "Called with name, slug and invites. Return nothing when it worked, or the message to show."],
      ["onCheck", "(slug: string) => Promise<boolean>", "", "Return true if the address is free. Leave it out to skip the check."],
      ["onUse", "(use: string) => Promise<string | void>", "", "Called with the id of the answer. Not called when the step is skipped."],
      ["onImport", "(file: File) => Promise<string | void>", "", "Called with the file. Return nothing when it worked, or the message to show."],
      ["onDone", "() => void", "", "All set, or skipped. Go to the app."],
      ["defaultStep", "number", "0", "The step to start on, from 0. With no step left there, onDone is called and nothing is drawn."],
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
    name: "focus-issues-screen",
    title: "Focus issues",
    category: "workspace",
    description: "Being built. Studied from Linear.",
    usage: "",
    notes: [],
    props: [],
    height: 900,
    mode: "light",
  },
  {
    name: "thread-issue-screen",
    title: "Thread issue",
    category: "workspace",
    description: "Being built. Studied from GitHub.",
    usage: "",
    notes: [],
    props: [],
    height: 900,
    mode: "light",
  },
  {
    name: "wallpaper-board-screen",
    title: "Wallpaper board",
    category: "workspace",
    description: "Being built. Studied from Trello.",
    usage: "",
    notes: [],
    props: [],
    height: 900,
    mode: "light",
  },
  {
    name: "rainbow-projects-screen",
    title: "Rainbow projects",
    category: "workspace",
    description: "Being built. Studied from monday.com.",
    usage: "",
    notes: [],
    props: [],
    height: 900,
    mode: "light",
  },
  {
    name: "charcoal-timeline-screen",
    title: "Charcoal timeline",
    category: "workspace",
    description: "Being built. Studied from Asana.",
    usage: "",
    notes: [],
    props: [],
    height: 900,
    mode: "light",
  },
  {
    name: "pastel-calendar-screen",
    title: "Pastel calendar",
    category: "workspace",
    description: "Being built. Studied from Amie.",
    usage: "",
    notes: [],
    props: [],
    height: 900,
    mode: "light",
  },
  {
    name: "paper-docs-screen",
    title: "Paper docs",
    category: "workspace",
    description: "Being built. Studied from Notion.",
    usage: "",
    notes: [],
    props: [],
    height: 900,
    mode: "light",
  },
  {
    name: "record-crm-screen",
    title: "Record crm",
    category: "workspace",
    description: "Being built. Studied from Attio.",
    usage: "",
    notes: [],
    props: [],
    height: 900,
    mode: "light",
  },
  {
    name: "plum-chat-screen",
    title: "Plum chat",
    category: "workspace",
    description: "Being built. Studied from Slack.",
    usage: "",
    notes: [],
    props: [],
    height: 900,
    mode: "light",
  },
  {
    name: "orchid-mail-screen",
    title: "Orchid mail",
    category: "workspace",
    description: "Being built. Studied from Superhuman Mail.",
    usage: "",
    notes: [],
    props: [],
    height: 900,
    mode: "light",
  },
  {
    name: "linen-support-screen",
    title: "Linen support",
    category: "workspace",
    description: "Being built. Studied from Intercom.",
    usage: "",
    notes: [],
    props: [],
    height: 900,
    mode: "light",
  },
  {
    name: "stone-files-screen",
    title: "Stone files",
    category: "workspace",
    description: "Being built. Studied from Dropbox.",
    usage: "",
    notes: [],
    props: [],
    height: 900,
    mode: "light",
  },
  {
    name: "violet-analytics-screen",
    title: "Violet analytics",
    category: "workspace",
    description: "Being built. Studied from Mixpanel.",
    usage: "",
    notes: [],
    props: [],
    height: 900,
    mode: "light",
  },
  {
    name: "apricot-table-screen",
    title: "Apricot table",
    category: "workspace",
    description: "Being built. Studied from Airtable.",
    usage: "",
    notes: [],
    props: [],
    height: 900,
    mode: "light",
  },
  {
    name: "counter-orders-screen",
    title: "Counter orders",
    category: "workspace",
    description: "Being built. Studied from Shopify.",
    usage: "",
    notes: [],
    props: [],
    height: 900,
    mode: "light",
  },
  {
    name: "meadow-home-screen",
    title: "Meadow home",
    category: "workspace",
    description: "Being built. Studied from Basecamp.",
    usage: "",
    notes: [],
    props: [],
    height: 900,
    mode: "light",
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
