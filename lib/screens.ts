/*
 * Every screen, in one place, the way lib/blocks.ts holds the blocks. The
 * sidebar, the screens grid, the search, the screen pages, the markdown and
 * the MCP server all read from here, in this order.
 *
 * The file that ships is components/screens/<name>.tsx. Its live demo is in
 * components/docs/screen-demos/, and /view/<name> shows it on its own.
 */
import type { Prop } from "@/lib/catalog";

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
};

const NAVIGATE: Prop = ["onNavigate", "(href: string) => void", "", "Called on a link click, in place of the browser's own navigation."];
const SEARCH: Prop = ["onSearch", "() => void", "", "Shows the Search item in the sidebar and runs when it is pressed."];
const SHELL: Prop = ["shell", "ShellOptions", "", "The user, the workspaces, the nav, the counts and the rest of App shell, for a screen on its own. Not needed inside an AppFrame."];
const ONE_SHELL = "The sidebar comes from App shell. Put its AppFrame in your layout, with the user, the workspaces and your nav, and the screen draws only its page inside it. The App shell page shows how. On its own, the screen draws the sidebar too, and takes the same options as shell.";

export const SCREENS: Screen[] = [
  {
    name: "sign-in-screen",
    title: "Sign in",
    category: "auth",
    description: "The whole way in: a provider or an email and password, then the code from an email.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { SignInScreen } from "@/components/screens/sign-in-screen"

async function post(url: string, body: object, problem: string) {
  const response = await fetch(url, { method: "POST", body: JSON.stringify(body) })
  if (!response.ok) return problem
}

export function SignInPage() {
  const router = useRouter()

  return (
    <SignInScreen
      appName="Acme"
      onSignIn={(details) => post("/api/sign-in", details, "That email and password don't match.")}
      onVerify={(code, email) => post("/api/verify", { code, email }, "That code is wrong or too old.")}
      onResend={(email) => post("/api/send-code", { email }, "The code could not be sent. Try again.")}
      onDone={() => router.push("/overview")}
      onNavigate={(href) => router.push(href)}
    />
  )
}`,
    notes: [
      "Your server checks the password and the code, and starts the session. Do not start it before the code is right.",
      "Leave onVerify out to sign in without a code. Leave onProvider out to hide the provider buttons, or pass providers to change them.",
      "A provider goes straight to onDone, because it has its own second step.",
      "Use another email goes back to the form with the email still in it.",
      "The links in the bar and at the bottom go to pages you make: help, terms, privacy, sign up and forgotten password.",
      "The next step takes the focus, and its first field if it has one. Pass onNavigate so the links use your router.",
    ],
    props: [
      ["onSignIn", "(details: { email: string; password: string }) => Promise<string | void>", "", "Return nothing when it worked, or the message to show."],
      ["onVerify", "(code: string, email: string) => Promise<string | void>", "", "Check the code. Without it there is no code step."],
      ["onResend", "(email: string) => Promise<string | void>", "", "Send another code. Without it there is no button to ask for one."],
      ["onProvider", "(provider: Provider) => Promise<string | void>", "", "Called with the one that was pressed. Without it the buttons are hidden."],
      ["providers", "Provider[]", "[\"google\", \"github\"]", "Which buttons, in order: google, apple, microsoft, github, passkey and sso."],
      ["onDone", "() => void", "", "Signed in. Go to the app."],
      ["appName", "string", "", "The name in the bar and in the title."],
      ["logo", "ReactNode", "the first letter", "Your mark, beside the name."],
      ["homeHref, helpHref, termsHref, privacyHref, forgotHref, signUpHref", "string", "a path of that name", "Where the links go."],
      NAVIGATE,
    ],
    height: 800,
  },
  {
    name: "email-sign-in-screen",
    title: "Email first sign in",
    category: "auth",
    description: "The email, then the code from it. No password and no card, with the other ways in below.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { EmailSignInScreen } from "@/components/screens/email-sign-in-screen"

async function post(url: string, body: object, problem: string) {
  const response = await fetch(url, { method: "POST", body: JSON.stringify(body) })
  if (!response.ok) return problem
}

export function SignInPage() {
  const router = useRouter()

  return (
    <EmailSignInScreen
      appName="Acme"
      onSend={(email) => post("/api/send-code", { email }, "The code could not be sent. Try again.")}
      onVerify={(code, email) => post("/api/verify", { code, email }, "That code is wrong or too old.")}
      onProvider={(provider) => post("/api/sign-in/provider", { provider }, "That did not work. Try again.")}
      onDone={() => router.push("/overview")}
      onNavigate={(href) => router.push(href)}
    />
  )
}`,
    notes: [
      "onSend also runs when they ask for another code, so it only has to send one.",
      "Your server checks the code and starts the session. Limit how many tries one code gets.",
      "Say the same thing for an email you don't know. Send it a sign up link if you want new people to come in here too.",
      "Pass providers to change the buttons. Three or four is plenty.",
      "To send a link and not a code, put Check your email in place of Verify code.",
      "The next step takes the focus, and its first field if it has one. Pass onNavigate so the links use your router.",
    ],
    props: [
      ["onSend", "(email: string) => Promise<string | void>", "", "Send the code. Return nothing when it worked, or the message to show."],
      ["onVerify", "(code: string, email: string) => Promise<string | void>", "", "Check the code. Return nothing when it worked, or the message to show."],
      ["onProvider", "(provider: Provider) => Promise<string | void>", "", "Called with the one that was pressed. Without it the buttons are hidden."],
      ["providers", "Provider[]", "[\"google\", \"apple\", \"microsoft\", \"sso\"]", "Which buttons, in order: google, apple, microsoft, github, passkey and sso."],
      ["onDone", "() => void", "", "Signed in. Go to the app."],
      ["appName", "string", "", "The name in the bar and in the title."],
      ["logo", "ReactNode", "the first letter", "Your mark, beside the name."],
      ["homeHref, helpHref, termsHref, privacyHref, signUpHref", "string", "a path of that name", "Where the links go."],
      NAVIGATE,
    ],
    height: 800,
  },
  {
    name: "split-sign-in-screen",
    title: "Split sign in",
    category: "auth",
    description: "The form on the left and what is new in your app on the right.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { SplitSignInScreen, type News } from "@/components/screens/split-sign-in-screen"

async function post(url: string, body: object, problem: string) {
  const response = await fetch(url, { method: "POST", body: JSON.stringify(body) })
  if (!response.ok) return problem
}

export function SignInPage({ releases }: { releases: News[] }) {
  const router = useRouter()

  return (
    <SplitSignInScreen
      appName="Acme"
      news={releases}
      onSignIn={(details) => post("/api/sign-in", details, "That email and password don't match.")}
      onProvider={(provider) => post("/api/sign-in/provider", { provider }, "That did not work. Try again.")}
      onDone={() => router.push("/overview")}
      onNavigate={(href) => router.push(href)}
    />
  )
}`,
    notes: [
      "Good for an app people come back to every week. For a first visit, use a plain page.",
      "The right half hides below 1024px, so keep nothing there that people need to sign in.",
      "Three releases fit well. Write what someone can do now, not the name of the feature.",
      "Pass aside for something else, such as a photo or a status note.",
    ],
    props: [
      ["onSignIn", "(details: { email: string; password: string }) => Promise<string | void>", "", "Return nothing when it worked, or the message to show."],
      ["onProvider", "(provider: Provider) => Promise<string | void>", "", "Called with the one that was pressed. Without it the buttons are hidden."],
      ["providers", "Provider[]", "[\"google\", \"microsoft\"]", "Which buttons, in order: google, apple, microsoft, github, passkey and sso."],
      ["onDone", "() => void", "", "Signed in. Go to the app."],
      ["news", "News[]", "[]", "What the right half lists: title, text and date, already worded. With no news and no aside there is no right half."],
      ["aside", "ReactNode", "", "Takes the place of the news."],
      ["appName", "string", "", "The name in the bar and in the title."],
      ["logo", "ReactNode", "the first letter", "Your mark, beside the name."],
      ["homeHref, helpHref, termsHref, privacyHref, forgotHref, signUpHref", "string", "a path of that name", "Where the links go."],
      NAVIGATE,
    ],
    height: 800,
  },
  {
    name: "sign-up-screen",
    title: "Sign up",
    category: "auth",
    description: "A new account with a provider or a password, then the code that proves the email.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { SignUpScreen } from "@/components/screens/sign-up-screen"

async function post(url: string, body: object, problem: string) {
  const response = await fetch(url, { method: "POST", body: JSON.stringify(body) })
  if (!response.ok) return problem
}

export function SignUpPage() {
  const router = useRouter()

  return (
    <SignUpScreen
      appName="Acme"
      onSignUp={(account) => post("/api/sign-up", account, "The account was not made. Try again.")}
      onVerify={(code, email) => post("/api/verify", { code, email }, "That code is wrong or too old.")}
      onResend={(email) => post("/api/send-code", { email }, "The code could not be sent. Try again.")}
      onDone={() => router.push("/welcome")}
      onNavigate={(href) => router.push(href)}
    />
  )
}`,
    notes: [
      "Send people to the Onboarding screen from onDone.",
      "Going back from the code keeps the name and the email, and asks for the password again.",
      "Going back and changing the email calls onSignUp again. Let your server replace an account whose email was never proved.",
      "Leave onVerify out to let people in at once and confirm the email later.",
      "Pass defaultEmail when they come from an invite.",
      "The next step takes the focus, and its first field if it has one. Pass onNavigate so the links use your router.",
    ],
    props: [
      ["onSignUp", "(account: NewAccount) => Promise<string | SignUpProblem | void>", "", "Called with name, email and password. Return a message, or { field, message } to show it under a field."],
      ["onVerify", "(code: string, email: string) => Promise<string | void>", "", "Check the code. Without it there is no code step."],
      ["onResend", "(email: string) => Promise<string | void>", "", "Send another code. Without it there is no button to ask for one."],
      ["onProvider", "(provider: Provider) => Promise<string | void>", "", "Called with the one that was pressed. Without it the buttons are hidden."],
      ["providers", "Provider[]", "[\"google\", \"github\"]", "Which buttons, in order: google, apple, microsoft, github, passkey and sso."],
      ["onDone", "() => void", "", "The account is ready. Go to onboarding."],
      ["defaultEmail", "string", "", "Fills in the email."],
      ["appName", "string", "", "The name in the bar and in the title."],
      ["logo", "ReactNode", "the first letter", "Your mark, beside the name."],
      ["homeHref, helpHref, termsHref, privacyHref, signInHref", "string", "a path of that name", "Where the links go."],
      NAVIGATE,
    ],
    height: 880,
  },
  {
    name: "forgot-password-screen",
    title: "Forgot password",
    category: "auth",
    description: "The email, then a note that the link is on its way.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { ForgotPasswordScreen } from "@/components/screens/forgot-password-screen"

async function post(url: string, body: object, problem: string) {
  const response = await fetch(url, { method: "POST", body: JSON.stringify(body) })
  if (!response.ok) return problem
}

export function ForgotPasswordPage() {
  const router = useRouter()

  return (
    <ForgotPasswordScreen
      appName="Acme"
      onSend={(email) => post("/api/forgot-password", { email }, "The email could not be sent. Try again.")}
      onNavigate={(href) => router.push(href)}
    />
  )
}`,
    notes: [
      "Answer the same way for an email with no account. The note says a link was sent either way.",
      "The page the link opens, where they set the new password, is yours to make.",
      "The text says the link works for an hour. Change it in the file if yours is shorter.",
      "onSend also runs when they ask for another link.",
      "The next step takes the focus, and its first field if it has one. Pass onNavigate so the links use your router.",
    ],
    props: [
      ["onSend", "(email: string) => Promise<string | void>", "", "Send the link. Return nothing when it was sent, or the message to show."],
      ["defaultEmail", "string", "", "Fills in the email, when they typed it on the sign in page."],
      ["appName", "string", "", "The name in the bar."],
      ["logo", "ReactNode", "the first letter", "Your mark, beside the name."],
      ["homeHref, helpHref, termsHref, privacyHref, signInHref", "string", "a path of that name", "Where the links go."],
      NAVIGATE,
    ],
    height: 720,
  },
  {
    name: "check-email-screen",
    title: "Check your email",
    category: "auth",
    description: "Where people wait for a link, with a button that opens their inbox.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { CheckEmailScreen } from "@/components/screens/check-email-screen"

async function post(url: string, body: object, problem: string) {
  const response = await fetch(url, { method: "POST", body: JSON.stringify(body) })
  if (!response.ok) return problem
}

export function LinkSentPage({ email }: { email: string }) {
  const router = useRouter()

  return (
    <CheckEmailScreen
      appName="Acme"
      email={email}
      expires="It works for 15 minutes."
      onResend={() => post("/api/send-link", { email }, "The email could not be sent. Try again.")}
      onChangeEmail={() => router.push("/sign-in")}
      onNavigate={(href) => router.push(href)}
    />
  )
}`,
    notes: [
      "Use it after a sign in link, or to confirm an address. what and expires change the sentence.",
      "The button that opens the inbox shows for Gmail, Outlook, Yahoo and iCloud addresses only.",
      "The link may open in another browser. Let it sign them in there, and do not count on this tab.",
    ],
    props: [
      ["onResend", "() => Promise<string | void>", "", "Send another. Return nothing when it was sent, or the message to show. Without it there is no button."],
      ["email", "string", "", "Where the link went."],
      ["onChangeEmail", "() => void", "", "Shows the Use another email button."],
      ["what", "string", "\"a link to sign in\"", "What was sent, as it reads after \"We sent\"."],
      ["expires", "string", "", "How long the link works, as a sentence: \"It works for 15 minutes.\""],
      ["wait", "number", "30", "Seconds before another can be sent."],
      ["appName", "string", "", "The name in the bar."],
      ["logo", "ReactNode", "the first letter", "Your mark, beside the name."],
      ["homeHref, helpHref, termsHref, privacyHref", "string", "a path of that name", "Where the links go."],
      NAVIGATE,
    ],
    height: 720,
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
      onTaskChange={async (id, done) => {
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
      ["onTaskChange", "(id: string, done: boolean) => Promise<{ error: string } | void> | void", "", "Save that a task is done, or not."],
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
