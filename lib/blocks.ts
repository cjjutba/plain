/*
 * Every block, in one place, the way lib/catalog.ts holds the components.
 * The sidebar, the blocks grid, the search, the block pages, the markdown
 * and the MCP server all read from here.
 *
 * The file that ships is components/blocks/<name>.tsx. Its live demo is in
 * components/docs/block-demos/, and /view/<name> shows it on its own.
 */
import type { Prop } from "@/lib/catalog";

export type BlockCategory = "layout" | "auth" | "settings" | "onboarding" | "data" | "ai";

export const BLOCK_CATEGORIES: { id: BlockCategory; label: string; text: string }[] = [
  { id: "layout", label: "Layout", text: "The frame the rest of an app sits in." },
  { id: "auth", label: "Auth", text: "Signing in, signing up and getting back in." },
  { id: "settings", label: "Settings", text: "Cards for a settings page." },
  { id: "onboarding", label: "Onboarding", text: "The first minutes in a new workspace." },
  { id: "data", label: "Data", text: "Lists people search, filter and act on." },
  { id: "ai", label: "AI", text: "Talking to an assistant." },
];

export type Block = {
  /** Registry name, file name and URL slug. */
  name: string;
  title: string;
  category: BlockCategory;
  description: string;
  usage: string;
  /** What it does and what is left to you. */
  notes: string[];
  props: Prop[];
  /** Height of the preview, in pixels. */
  height: number;
  /** Width the card on the blocks page draws it at before scaling it down. */
  thumb: number;
};

export const BLOCKS: Block[] = [
  {
    name: "app-shell",
    title: "App shell",
    category: "layout",
    description: "The frame of an app: a sidebar that collapses to a rail, a bar with the page title, and the page. Four layouts, a sheet on phones, and a part for your layout file that stays while the pages change.",
    usage: `// components/frame.tsx
"use client"

import { usePathname, useRouter } from "next/navigation"

import { AppFrame, type ShellUser } from "@/components/blocks/app-shell"
import { toast } from "@/components/ui/toast"

type FrameProps = { user: ShellUser; workspaces: string[]; unread: number; children: React.ReactNode }

export function Frame({ user, workspaces, unread, children }: FrameProps) {
  const router = useRouter()

  return (
    <AppFrame
      layout="inset"
      current={usePathname()}
      user={user}
      workspaces={workspaces}
      counts={{ "/inbox": unread }}
      onNavigate={(href) => router.push(href)}
      onAccount={() => router.push("/settings")}
      onSignOut={async () => {
        const response = await fetch("/api/sign-out", { method: "POST" }).catch(() => null)
        if (response?.ok) router.push("/sign-in")
        else toast.error("You are still signed in. Try again.")
      }}
    >
      {children}
    </AppFrame>
  )
}

// app/(app)/layout.tsx
import { Frame } from "@/components/frame"
import { getSession } from "@/lib/session"

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, workspaces, unread } = await getSession()

  return (
    <Frame user={user} workspaces={workspaces} unread={unread}>
      {children}
    </Frame>
  )
}

// app/(app)/projects/page.tsx
import { AppShell } from "@/components/blocks/app-shell"
import { Button } from "@/components/ui/button"

export default function ProjectsPage() {
  return (
    <AppShell title="Projects" actions={<Button>New project</Button>}>
      Your page
    </AppShell>
  )
}`,
    notes: [
      "AppFrame is the sidebar. Put it in a layout and it stays while the pages change, with its width, its scroll and the focus. AppShell is a page: the bar with the title, and the content.",
      "Inside an AppFrame, an AppShell draws only its page and leaves out what it says about the sidebar. Without a frame around it, it draws both, so one page can use it alone. The screens work the same way.",
      "A layout file runs on the server and cannot pass functions or icons, so keep a small client component like Frame between the two. Define your own nav there.",
      "Nobody is signed in until you pass user, and what has no callback is not drawn: no switcher without onWorkspaceChange, no Sign out without onSignOut.",
      "current is a path. The item it belongs to is marked, so /projects/12 marks Projects. The longest match wins, so /settings/members marks Members and not Settings. A slash at the end does not matter, and an item with a query is marked on that same address.",
      "It fills the window, and only the page area scrolls. A Skip to content link comes first for the keyboard.",
      "Without onNavigate the items are plain links. With it, a click calls your router, and a new tab click still works.",
      "To remember the rail between visits, save the value from onCollapsedChange and pass it back as defaultCollapsed.",
      "On the rail, the workspace avatar turns into the expand button on hover or focus. To switch workspace, expand it first.",
      "The rail shows labels in tooltips, so the app needs a TooltipProvider at the root.",
    ],
    props: [
      ["title", "ReactNode", "", "AppShell only. The name of the page, in the bar. Pass an empty string when the page draws its own heading."],
      ["actions", "ReactNode", "", "AppShell only. Buttons at the end of the bar."],
      ["flush", "boolean", "false", "AppShell only. Takes the padding off the page area and stops it scrolling, for a page with its own panes."],
      ["current", "string", "", "The path of the page. The item it belongs to is marked."],
      ["user", "ShellUser", "", "Who is signed in: name, and optionally email and image. Without it the account row is not there."],
      ["workspaces", "string[]", "[]", "The names to switch between. With one it is just the name."],
      ["workspace", "string", "the first one", "The open workspace. Leave it out to let the shell keep it."],
      ["onWorkspaceChange", "(workspace: string) => void", "", "Called with the one that was picked. Without it there is no menu to switch."],
      ["nav", "NavGroup[]", "APP_NAV", "Groups with a label and items: title, href, icon and an optional count. To begin with, the pages of the kit's screens."],
      ["counts", "Record<string, number>", "", "Live numbers for the items, by href. They replace the ones in nav, and 0 hides one."],
      ["onAccount", "() => void", "", "Shows Account settings in the account menu."],
      ["onSignOut", "() => void", "", "Shows Sign out in the account menu."],
      ["onNavigate", "(href: string) => void", "", "Called on a nav click, in place of the browser's own navigation."],
      ["onSearch", "() => void", "", "Shows the Search item and runs when it is pressed. Open your command menu here, and bind ⌘K or Ctrl K to it."],
      ["layout", '"flat" | "inset" | "floating" | "island"', '"flat"', "Flat splits with a hairline. Inset puts the page on a rounded panel. Floating makes the sidebar a card. Island sets it in a grey panel."],
      ["defaultCollapsed", "boolean", "false", "Start as the icon rail."],
      ["onCollapsedChange", "(collapsed: boolean) => void", "", "Called when the sidebar collapses or opens."],
    ],
    height: 680,
    thumb: 1100,
  },
  {
    name: "page-header",
    title: "Page header",
    category: "layout",
    description: "The top of a page: a title, a status, the main action and a row of views. The other actions move into a menu on phones.",
    usage: `"use client"

import { usePathname, useRouter } from "next/navigation"
import { PlusIcon } from "@/components/icons/plus"
import { ShareIcon } from "@/components/icons/share"
import { PageHeader } from "@/components/blocks/page-header"

export function ProjectHeader() {
  const router = useRouter()

  return (
    <PageHeader
      title="Website redesign"
      back={{ label: "Projects", href: "/projects" }}
      action={{ label: "New issue", icon: <PlusIcon />, onSelect: () => router.push("/projects/website/new") }}
      actions={[{ label: "Share", icon: <ShareIcon />, onSelect: () => navigator.clipboard.writeText(location.href) }]}
      tabs={[
        { label: "Issues", href: "/projects/website", count: 12 },
        { label: "Files", href: "/projects/website/files" },
      ]}
      current={usePathname()}
      onNavigate={(href) => router.push(href)}
    />
  )
}`,
    notes: [
      "The views are links, so each one has its own URL and opens in a new tab.",
      "Below 768px only the main action stays in sight. The rest go into the menu.",
      "An action marked destructive is always in the menu, in red.",
      "A long title wraps. A long row of views scrolls sideways.",
      "Inside App shell, which has its own page title, leave the shell's title short or empty so the page has one heading.",
    ],
    props: [
      ["title", "ReactNode", "", "The name of the page. It is the h1."],
      ["description", "ReactNode", "", "One line under the title."],
      ["status", "ReactNode", "", "A Badge beside the title."],
      ["back", "{ label: string; href: string }", "", "A link to the page one level up."],
      ["action", "HeaderAction", "", "The one main action: label, icon and onSelect."],
      ["actions", "HeaderAction[]", "[]", "The other actions. Set destructive on a delete."],
      ["tabs", "HeaderTab[]", "[]", "The views: label, href and an optional count."],
      ["current", "string", "", "The href of the open view."],
      ["onNavigate", "(href: string) => void", "", "Called on a link click, in place of the browser's own navigation."],
    ],
    height: 420,
    thumb: 1000,
  },
  {
    name: "detail-panel",
    title: "Detail panel",
    category: "layout",
    description: "One item from a list, open beside it. It sits next to the rows on a wide screen and is a sheet on a narrow one.",
    usage: `"use client"

import { useState } from "react"

import { DetailPanel, type Detail } from "@/components/blocks/detail-panel"

export function Issues({ issues }: { issues: Detail[] }) {
  const [openId, setOpenId] = useState<string | null>(null)
  const at = issues.findIndex((issue) => issue.id === openId)

  return (
    <div className="flex min-h-dvh">
      <ul className="min-w-0 flex-1">
        {issues.map((issue) => (
          <li key={issue.id}>
            <button type="button" onClick={() => setOpenId(issue.id)}>
              {issue.title}
            </button>
          </li>
        ))}
      </ul>
      <DetailPanel
        item={issues[at] ?? null}
        onClose={() => setOpenId(null)}
        onPrevious={at > 0 ? () => setOpenId(issues[at - 1].id) : undefined}
        onNext={at < issues.length - 1 ? () => setOpenId(issues[at + 1].id) : undefined}
        onChange={async (itemId, fieldId, value) => {
          const response = await fetch(\`/api/issues/\${itemId}\`, { method: "PATCH", body: JSON.stringify({ [fieldId]: value }) })
          if (!response.ok) throw new Error("Not saved")
          /* Update your own list here, so the item has the new value. */
        }}
      />
    </div>
  )
}`,
    notes: [
      "Put it last in a flex row, after the list. Below 1024px it turns into a sheet on its own.",
      "On a wide screen the list stays live, so people can click from row to row with the panel open.",
      "A field with options is a select. Without options, or without onChange, it is plain text.",
      "You own the items. Save the change in onChange and pass the new item back. If onChange throws or answers { error }, the field goes back and a toast says so, which needs a Toaster at the root.",
      "A value picked while another is being saved is sent after it.",
      "Escape closes it while the focus is inside, unless it is in a box with text. Files or history go in children, and so does the Comments block.",
      "DetailFields, from the same file, is the fields without the panel. Use it on the page of one item.",
    ],
    props: [
      ["item", "Detail | null", "", "The open item: id, title, text, fields and an optional href, which adds a button to its own page. Null closes the panel."],
      ["onClose", "() => void", "", "Called by the close button and Escape."],
      ["onChange", "(itemId: string, fieldId: string, value: string) => Promise<{ error: string } | void> | void", "", "Save what was picked. Throw or answer { error } if it was not saved. Without it no field is a select."],
      ["onPrevious", "() => void", "", "Open the item before. Leave it out on the first one."],
      ["onNext", "() => void", "", "Open the item after. Leave it out on the last one."],
      ["onNavigate", "(href: string) => void", "", "Called when the item's page is opened, in place of the browser's own navigation."],
      ["children", "ReactNode", "", "Shown under the fields."],
    ],
    height: 620,
    thumb: 1100,
  },
  {
    name: "notification-panel",
    title: "Notification panel",
    category: "layout",
    description: "A bell with a dot, and the list behind it: all or unread, with one button to mark everything as read.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { NotificationPanel, type Notice } from "@/components/blocks/notification-panel"

export function Bell({ items }: { items: Notice[] }) {
  const router = useRouter()

  return (
    <NotificationPanel
      items={items}
      onNavigate={(href) => router.push(href)}
      onRead={async (ids) => {
        const response = await fetch("/api/notifications/read", { method: "POST", body: JSON.stringify({ ids }) })
        if (!response.ok) throw new Error("Not saved")
      }}
      onSettings={() => router.push("/settings/notifications")}
    />
  )
}`,
    notes: [
      "Put it in the top bar of the app. In App shell it goes in the actions on the right.",
      "Opening the list marks nothing as read. Opening an item does, and so does Mark all read.",
      "The dot clears at once. If onRead throws or answers { error }, those items turn unread again and the list says so.",
      "The time is text you write, like 2h or Yesterday, in the reader's own time zone.",
      "New items show up when you pass a new list. It does not poll or connect to anything.",
    ],
    props: [
      ["items", "Notice[]", "[]", "id, who, did, what, text, time, href, avatar and read. Newest first."],
      ["onRead", "(ids: string[]) => Promise<void | ActionError> | void | ActionError", "", "Save the ids that are now read. Without it there is no Mark all read."],
      ["onNavigate", "(href: string) => void", "", "Go to the item's page with your router. Without it the link loads the page."],
      ["onSettings", "() => void", "", "Shows the settings button. The list closes when it is pressed."],
      ["defaultOpen", "boolean", "false", "Start with the list open."],
    ],
    height: 620,
    thumb: 760,
  },
  {
    name: "sign-in",
    title: "Sign in",
    category: "auth",
    description: "Sign in with a provider or an email and password, with errors in place and a button to show the password.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { SignIn } from "@/components/blocks/sign-in"

export function SignInPage() {
  const router = useRouter()

  return (
    <SignIn
      appName="Acme"
      onSignIn={async (details) => {
        const response = await fetch("/api/sign-in", { method: "POST", body: JSON.stringify(details) })
        if (!response.ok) return "That email and password don't match."
        router.push("/")
      }}
      onNavigate={(href) => router.push(href)}
      className="mx-auto w-full max-w-sm"
    />
  )
}`,
    notes: [
      "It is only the form. Your server checks the password and starts the session.",
      "Return a message from onSignIn to show it under the password. A thrown error shows a general one.",
      "Use one message for a wrong email and a wrong password, so nobody can test which emails have an account.",
      "Leave onProvider out to hide the Google and GitHub buttons, or pass providers for Apple, Microsoft, a passkey or SSO.",
      "The fields have the names and autocomplete values password managers look for.",
      "After it worked the form stays locked for ten seconds, so nobody sends it twice while the next page loads. A callback may also answer { error }, as a server action does.",
    ],
    props: [
      ["onSignIn", "(details: { email: string; password: string }) => Promise<string | void>", "", "Return nothing when it worked, or the message to show."],
      ["onProvider", "(provider: Provider) => Promise<string | void>", "", "Called with the one that was pressed. Without it the buttons are hidden."],
      ["providers", "Provider[]", "[\"google\", \"github\"]", "Which buttons, in order: google, apple, microsoft, github, passkey and sso."],
      ["providerLayout", "\"stack\" | \"row\"", "\"stack\"", "Whole sentences under each other, or short names side by side."],
      ["defaultEmail", "string", "", "Fills in the email, for someone who comes back to this step."],
      ["appName", "string", "", "The name in the title."],
      ["logo", "ReactNode", "", "Your logo, above the title."],
      ["forgotHref", "string", "\"/forgot-password\"", "Where the forgotten password link goes."],
      ["signUpHref", "string", "\"/sign-up\"", "Where the create an account link goes."],
      ["bare", "boolean", "false", "No card around it, for a page that is only this."],
      ["onNavigate", "(href: string) => void", "", "Go to a page with your router, in place of a full page load."],
    ],
    height: 660,
    thumb: 1080,
  },
  {
    name: "verify-code",
    title: "Verify code",
    category: "auth",
    description: "The code from an email, six digits unless you say otherwise. The last digit checks it, and a new code can be sent after a countdown.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { VerifyCode } from "@/components/blocks/verify-code"

export function VerifyPage({ email }: { email: string }) {
  const router = useRouter()

  return (
    <VerifyCode
      autoFocus
      email={email}
      onVerify={async (code) => {
        const response = await fetch("/api/verify", { method: "POST", body: JSON.stringify({ email, code }) })
        if (!response.ok) return "That code is wrong or too old."
        router.push("/")
      }}
      onResend={async () => {
        const response = await fetch("/api/send-code", { method: "POST", body: JSON.stringify({ email }) })
        if (!response.ok) return "The code could not be sent. Try again."
      }}
      className="mx-auto w-full max-w-sm"
    />
  )
}`,
    notes: [
      "Pasting fills every box, also when the code has a space or a dash in it.",
      "Phones offer the code from a text message, through autocomplete one-time-code.",
      "A wrong code clears the boxes, shows your message and puts the cursor back in the first one.",
      "The countdown is only a courtesy. Limit tries and sends on your server.",
      "After a new code is sent, a line says so. The countdown runs on the clock, so it is right when people come back from their inbox.",
    ],
    props: [
      ["onVerify", "(code: string) => Promise<string | void>", "", "Called on the last digit. Return nothing when it worked, or the message to show."],
      ["onResend", "() => Promise<string | void>", "", "Send another code. The countdown starts over after it. Without it there is no button."],
      ["email", "string", "", "Where the code went."],
      ["length", "number", "6", "How many digits it has. More than four show in two groups."],
      ["onChangeEmail", "() => void", "", "Shows the Use another email button."],
      ["wait", "number", "30", "Seconds before another code can be sent."],
      ["autoFocus", "boolean", "false", "Start in the first box."],
      ["bare", "boolean", "false", "No card around it, for a page that is only this."],
    ],
    height: 460,
    thumb: 720,
  },
  {
    name: "provider-buttons",
    title: "Provider buttons",
    category: "auth",
    description: "Google, Apple, Microsoft, GitHub, a passkey or SSO, stacked or side by side, each with its own wait and error.",
    usage: `"use client"

import { ProviderButtons, type Provider } from "@/components/blocks/provider-buttons"

export function OtherWaysIn({ signIn }: { signIn: (provider: Provider) => Promise<{ error: string } | void> }) {
  return (
    <ProviderButtons
      providers={["google", "microsoft", "sso"]}
      onProvider={signIn}
    />
  )
}`,
    notes: [
      "Pick the two or three your customers use. Companies look for Microsoft and SSO, developers for GitHub, and everyone for Google.",
      "The button that was pressed spins and the others wait. A message shows under them when it fails, and they stay locked for ten seconds after it worked, while the next page loads.",
      "In a row the buttons say only the name. A screen reader still hears the whole sentence.",
      "OrDivider, in the same file, is the line between these and a form.",
      "The logos belong to their owners and keep their own colours. Check each brand's rules for a sign in button before you ship.",
    ],
    props: [
      ["onProvider", "(provider: Provider) => Promise<string | void>", "", "Return nothing when it worked, or the message to show."],
      ["providers", "Provider[]", "[\"google\", \"github\"]", "Which buttons, in order: google, apple, microsoft, github, passkey and sso."],
      ["layout", "\"stack\" | \"row\"", "\"stack\"", "Whole sentences under each other, or short names side by side."],
      ["disabled", "boolean", "false", "Set it while the form beside them is busy."],
      ["onPendingChange", "(pending: boolean) => void", "", "Called with true when one starts, and with false when they can be pressed again, so the form can wait."],
    ],
    height: 360,
    thumb: 560,
  },
  {
    name: "email-sign-in",
    title: "Email first sign in",
    category: "auth",
    description: "Sign in without a password: the email first, then the other ways in.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { EmailSignIn } from "@/components/blocks/email-sign-in"

export function SignInPage() {
  const router = useRouter()

  return (
    <EmailSignIn
      autoFocus
      appName="Acme"
      onSend={async (email) => {
        const response = await fetch("/api/send-code", { method: "POST", body: JSON.stringify({ email }) })
        if (!response.ok) return "The code could not be sent. Try again."
        router.push("/sign-in/code")
      }}
      onNavigate={(href) => router.push(href)}
      className="mx-auto w-full max-w-sm"
    />
  )
}`,
    notes: [
      "It only asks for the email. What comes next is up to you: Verify code for a code, Check your email for a link.",
      "If your server knows the company uses SSO, send them there from onSend.",
      "Say the same thing for an email you don't know, so nobody can test which ones have an account.",
      "Change description if you send a link and not a code.",
      "After it worked the form stays locked for ten seconds, so nobody sends it twice while the next page loads. A callback may also answer { error }, as a server action does.",
    ],
    props: [
      ["onSend", "(email: string) => Promise<string | void>", "", "Return nothing when it worked, or the message to show."],
      ["onProvider", "(provider: Provider) => Promise<string | void>", "", "Called with the one that was pressed. Without it the buttons are hidden."],
      ["providers", "Provider[]", "[\"google\", \"apple\", \"microsoft\", \"sso\"]", "Which buttons, in order: google, apple, microsoft, github, passkey and sso."],
      ["providerLayout", "\"stack\" | \"row\"", "\"stack\"", "Whole sentences under each other, or short names side by side."],
      ["defaultEmail", "string", "", "Fills in the email, for someone who comes back to this step."],
      ["title, description", "string", "", "The words at the top. Without a title it says Sign in, with the name if there is one."],
      ["appName", "string", "", "The name in the title."],
      ["logo", "ReactNode", "", "Your logo, above the title."],
      ["signUpHref", "string", "\"/sign-up\"", "Where the create an account link goes."],
      ["autoFocus", "boolean", "false", "Start in the email."],
      ["bare", "boolean", "false", "No card around it, for a page that is only this."],
      ["onNavigate", "(href: string) => void", "", "Go to a page with your router, in place of a full page load."],
    ],
    height: 660,
    thumb: 1080,
  },
  {
    name: "sign-up",
    title: "Sign up",
    category: "auth",
    description: "A new account with a provider or a name, an email and one password, with each error under its own field.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { SignUp } from "@/components/blocks/sign-up"

export function SignUpPage() {
  const router = useRouter()

  return (
    <SignUp
      appName="Acme"
      onSignUp={async (account) => {
        const response = await fetch("/api/sign-up", { method: "POST", body: JSON.stringify(account) })
        if (response.status === 422) return { field: "password", message: "That password is in a known leak. Pick another." }
        if (!response.ok) return "The account was not made. Try again."
        router.push("/welcome")
      }}
      onNavigate={(href) => router.push(href)}
      className="mx-auto w-full max-w-sm"
    />
  )
}`,
    notes: [
      "Return { field, message } to show a problem under the email or the password. A plain message shows above the button.",
      "There is one password box. The eye shows what was typed, so a second box is not needed.",
      "The only rule is 8 characters, set in MIN_PASSWORD at the top of the file. Check it on your server too.",
      "Telling someone their email already has an account also tells a stranger. If that matters to you, let them through and send that email a sign in link.",
      "Agreeing to the terms is a line and not a checkbox. Ask a lawyer if the places you sell in need a box.",
      "After it worked the form stays locked for ten seconds, so nobody sends it twice while the next page loads. A callback may also answer { error }, as a server action does.",
    ],
    props: [
      ["onSignUp", "(account: NewAccount) => Promise<string | SignUpProblem | void>", "", "Called with name, email and password. Return nothing when it worked."],
      ["onProvider", "(provider: Provider) => Promise<string | void>", "", "Called with the one that was pressed. Without it the buttons are hidden."],
      ["providers", "Provider[]", "[\"google\", \"github\"]", "Which buttons, in order: google, apple, microsoft, github, passkey and sso."],
      ["providerLayout", "\"stack\" | \"row\"", "\"row\"", "Whole sentences under each other, or short names side by side."],
      ["defaultValues", "{ name?: string; email?: string }", "", "Fills in the form, for an invite or someone who comes back."],
      ["description", "string", "", "The line under the title. Say what is free."],
      ["appName", "string", "", "The name in the title."],
      ["logo", "ReactNode", "", "Your logo, above the title."],
      ["signInHref, termsHref, privacyHref", "string", "a path of that name", "Where the links go."],
      ["bare", "boolean", "false", "No card around it, for a page that is only this."],
      ["onNavigate", "(href: string) => void", "", "Go to a page with your router, in place of a full page load."],
    ],
    height: 820,
    thumb: 1240,
  },
  {
    name: "forgot-password",
    title: "Forgot password",
    category: "auth",
    description: "Asks for the email and sends a link, with the same answer whether or not there is an account.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { ForgotPassword } from "@/components/blocks/forgot-password"

export function ForgotPasswordPage() {
  const router = useRouter()

  return (
    <ForgotPassword
      autoFocus
      onSend={async (email) => {
        const response = await fetch("/api/forgot-password", { method: "POST", body: JSON.stringify({ email }) })
        if (!response.ok) return "The email could not be sent. Try again."
        router.push("/forgot-password/sent")
      }}
      onNavigate={(href) => router.push(href)}
      className="mx-auto w-full max-w-sm"
    />
  )
}`,
    notes: [
      "Answer the same way for an email with no account. Otherwise this form tells strangers who your customers are.",
      "Show Check your email after it.",
      "The page the link opens, where they set the new password, is yours to make.",
      "Limit how often one email can be sent to, on your server.",
      "After it worked the form stays locked for ten seconds, so nobody sends it twice while the next page loads. A callback may also answer { error }, as a server action does.",
    ],
    props: [
      ["onSend", "(email: string) => Promise<string | void>", "", "Return nothing when it was sent, or the message to show."],
      ["defaultEmail", "string", "", "Fills in the email, when they typed it on the sign in page."],
      ["signInHref", "string", "\"/sign-in\"", "Where the way back goes."],
      ["autoFocus", "boolean", "false", "Start in the email."],
      ["bare", "boolean", "false", "No card around it, for a page that is only this."],
      ["onNavigate", "(href: string) => void", "", "Go to a page with your router, in place of a full page load."],
    ],
    height: 440,
    thumb: 720,
  },
  {
    name: "check-email",
    title: "Check your email",
    category: "auth",
    description: "Says where the link went, opens that inbox when it can, and sends another after a countdown.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { CheckEmail } from "@/components/blocks/check-email"

export function LinkSentPage({ email }: { email: string }) {
  const router = useRouter()

  return (
    <CheckEmail
      email={email}
      expires="It works for 15 minutes."
      onResend={async () => {
        const response = await fetch("/api/send-link", { method: "POST", body: JSON.stringify({ email }) })
        if (!response.ok) return "The email could not be sent. Try again."
      }}
      onChangeEmail={() => router.push("/sign-in")}
      className="mx-auto w-full max-w-sm"
    />
  )
}`,
    notes: [
      "The button that opens the inbox shows for Gmail, Outlook, Yahoo and iCloud addresses. A company address does not say where its mail is, so it gets none. The list is INBOXES at the top of the file.",
      "what and expires fit it to a new password or a confirmed address.",
      "The countdown is only a courtesy. Limit sends on your server.",
      "For a code people type in, use Verify code.",
    ],
    props: [
      ["onResend", "() => Promise<string | void>", "", "Send another. The countdown starts over after it. Without it there is no button."],
      ["email", "string", "", "Where the link went."],
      ["what", "string", "\"a link to sign in\"", "What was sent, as it reads after \"We sent\"."],
      ["expires", "string", "", "How long the link works, as a sentence: \"It works for 15 minutes.\""],
      ["onChangeEmail", "() => void", "", "Shows the Use another email button."],
      ["wait", "number", "30", "Seconds before another can be sent."],
      ["bare", "boolean", "false", "No card around it, for a page that is only this."],
    ],
    height: 440,
    thumb: 720,
  },
  {
    name: "auth-layout",
    title: "Auth layout",
    category: "auth",
    description: "The page around a sign in form: your name, the form in the middle, the small print, and an optional second half.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { AuthLayout, AuthLink } from "@/components/blocks/auth-layout"

export function SignInFrame({ children }: { children: React.ReactNode }) {
  const router = useRouter()

  return (
    <AuthLayout
      title="Sign in to Acme"
      heading={false}
      appName="Acme"
      action={<AuthLink href="/help">Help</AuthLink>}
      onNavigate={(href) => router.push(href)}
    >
      {children}
    </AuthLayout>
  )
}`,
    notes: [
      "Put any of the account blocks in it. They are cards by default and sit on the grey background.",
      "For a page with no card, pass bare to the block and className=\"bg-page\" here.",
      "aside fills the right half from 1024px up and hides below it, so keep nothing there that people need.",
      "title names the step. Change it with the step: the next one fades in and takes the focus, unless a field in it took it first.",
      "The title is the h1 of the page, which only screen readers get. The account blocks draw their own h1, so pass heading={false} with them.",
    ],
    props: [
      ["title", "string", "", "The name of the step."],
      ["children", "ReactNode", "", "The form."],
      ["heading", "boolean", "true", "The title is the h1 of the page, for screen readers. Pass false for a form that draws its own."],
      ["action", "ReactNode", "", "What sits top right. AuthLink is a quiet link for it."],
      ["aside", "ReactNode", "", "The other half of the page."],
      ["appName", "string", "", "The name at the top. Without it and a logo there is no link home."],
      ["logo", "ReactNode", "the first letter", "Your mark, beside the name."],
      ["homeHref, termsHref, privacyHref", "string", "a path of that name", "Where the links go."],
      ["onNavigate", "(href: string) => void", "", "Go to a page with your router, in place of a full page load."],
    ],
    height: 760,
    thumb: 1280,
  },
  {
    name: "settings-group",
    title: "Settings group",
    category: "settings",
    description: "A card of settings where each row saves on its own. A save that fails puts the row back and says so.",
    usage: `"use client"

import { SettingsGroup, type Setting } from "@/components/blocks/settings-group"

const settings: Setting[] = [
  { id: "name", type: "text", label: "Workspace name", value: "Acme", required: true },
  { id: "digest", type: "switch", label: "Weekly digest", hint: "A summary by email every Monday.", value: true },
]

export function WorkspaceSettings() {
  return (
    <SettingsGroup
      title="Workspace"
      defaultSettings={settings}
      onSave={async (id, value) => {
        const response = await fetch("/api/settings", { method: "PATCH", body: JSON.stringify({ [id]: value }) })
        if (!response.ok) throw new Error("Not saved")
      }}
    />
  )
}`,
    notes: [
      "A row is a switch, a select or a text field, set by its type.",
      "A switch and a select save at once. Text saves on Enter or when you leave the field, and Escape puts the old text back.",
      "If onSave throws or answers { error }, the row goes back to its last saved value and says so under its label.",
      "One row saves one change at a time. A change made while another one saves goes out right after it.",
      "A row follows a new value you pass in defaultSettings, as soon as it is not saving. With no settings there is no card, so nothing wrong shows while they load.",
      "A required text can't be saved empty.",
    ],
    props: [
      ["defaultSettings", "Setting[]", "[]", "New data in it shows. id, type, label, value, and optionally hint. A select also takes options."],
      ["onSave", "(id: string, value: string | boolean) => Promise<void> | void", "", "Called with one row's new value. Throw if it was not saved. Without it the rows can only be read."],
      ["title", "ReactNode", "\"Settings\"", "The title of the card."],
      ["description", "ReactNode", "\"Changes save as you make them.\"", "One line under the title."],
    ],
    height: 560,
    thumb: 760,
  },
  {
    name: "team-members",
    title: "Team members",
    category: "settings",
    description: "Who is in a workspace, with search, roles, invites and a confirm step before anyone is removed.",
    usage: `"use client"

import { TeamMembers, type Member } from "@/components/blocks/team-members"

async function send(method: string, path: string, body?: object) {
  const response = await fetch("/api/members" + path, { method, body: JSON.stringify(body) })
  if (!response.ok) throw new Error("Not saved")
  return response
}

export function Members({ members }: { members?: Member[] }) {
  return (
    <TeamMembers
      defaultMembers={members}
      onInvite={async ({ email, role }) => (await send("POST", "", { email, role })).json()}
      onRoleChange={async (id, role) => {
        await send("PATCH", \`/\${id}\`, { role })
      }}
      onRemove={async (id) => {
        await send("DELETE", \`/\${id}\`)
      }}
      onResend={async (id) => {
        await send("POST", \`/\${id}/invite\`)
      }}
    />
  )
}`,
    notes: [
      "It keeps the list itself, and new data in defaultMembers takes its place. To keep the list in your app, pass members and change it from onChange.",
      "Every callback is awaited. If one throws or answers { error }, that change goes back and the block says so. A person leaves the list only once onRemove is through.",
      "Leave a callback out and its control is not there. With none of them it is a plain list, for someone who may only look.",
      "A member with no name is an open invite. It shows an Invited mark and can be sent again or cancelled.",
      "The last owner can't be removed or given another role. Check the same rule on your server.",
      "An address that is already on the list shows an error in the invite dialog.",
    ],
    props: [
      ["defaultMembers", "Member[]", "[]", "id, email, role, and a name once they have joined."],
      ["members", "Member[]", "", "The same list, when your app keeps it."],
      ["onChange", "(members: Member[]) => void", "", "Called with the whole list after a change is saved."],
      ["onInvite", "(member: Member) => Promise<{ id: string } | void>", "", "Send the invite. Answer the saved member and its id is used from then on. Without an answer the id stays the email, unless the person is in your list by then."],
      ["onRoleChange", "(id: string, role: Role) => Promise<void> | void", "", "Save a new role."],
      ["onRemove", "(id: string) => Promise<void> | void", "", "Remove a member or cancel an invite. The dialog waits for it."],
      ["onResend", "(id: string) => Promise<void> | void", "", "Send an invite again."],
    ],
    height: 600,
    thumb: 760,
  },
  {
    name: "billing",
    title: "Billing and usage",
    category: "settings",
    description: "The plan, how much of it is used, the card on file and past invoices.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { Billing, type Invoice, type PaymentCard, type Plan, type Usage } from "@/components/blocks/billing"

type Props = { plan?: Plan | null; usage?: Usage[]; card?: PaymentCard | null; invoices?: Invoice[] }

export function BillingPage({ plan, usage, card, invoices }: Props) {
  const router = useRouter()

  return (
    <Billing
      plan={plan}
      usage={usage}
      card={card}
      invoices={invoices}
      onChangePlan={() => router.push("/plans")}
      onUpdateCard={() => window.open("/api/billing/portal", "_self")}
    />
  )
}`,
    notes: [
      "Amounts are in the smallest unit of the currency, the way payment providers send them: 4800 is $48 in USD and ¥4,800 in JPY.",
      "A meter turns amber at 80% of the limit and red at the limit.",
      "It never takes a card number. Open your payment provider's own page from onUpdateCard.",
      "A part you leave out is not drawn, so nothing wrong shows while it loads. Pass plan={null} or card={null} when there is none, and an empty invoices list before the first one.",
      "An invoice status the list does not know, such as past_due, shows in grey in its own words. The names are STATUS at the top of the file.",
    ],
    props: [
      ["plan", "Plan | null", "", "name, price, per (month or year), and renews or ends, an ISO date."],
      ["usage", "Usage[]", "[]", "label, used, and an optional limit and unit. Leave limit out when there is none."],
      ["card", "{ brand; last4; expires } | null", "", "The card on file, or null."],
      ["invoices", "Invoice[]", "", "id, date, amount, status (paid, due, open, failed, uncollectible, void or draft) and href, the file to download."],
      ["currency", "string", "\"USD\"", "A three letter currency code."],
      ["onChangePlan", "() => void", "", "Called by Change plan. Without it there is no button."],
      ["onUpdateCard", "() => void", "", "Called by Update card or Add card. Without it there is no button."],
    ],
    height: 760,
    thumb: 860,
  },
  {
    name: "plan-picker",
    title: "Plan picker",
    category: "settings",
    description: "The plans side by side, by month or by year, with a summary of what changes before anything does.",
    usage: `"use client"

import { PlanPicker, type PlanOption } from "@/components/blocks/plan-picker"

type Choice = { id: string; per: "month" | "year" }
type Props = { plans: PlanOption[]; current?: Choice; planned?: Choice; seats: number; renews?: string }

export function Plans({ plans, current, planned, seats, renews }: Props) {
  return (
    <PlanPicker
      plans={plans}
      defaultCurrent={current}
      defaultPlanned={planned}
      seats={seats}
      renews={renews}
      onChange={async (plan, per) => {
        const response = await fetch("/api/billing/plan", { method: "POST", body: JSON.stringify({ plan, per }) })
        if (!response.ok) return "The card was declined. Update it and try again."
      }}
      onCancelPlanned={async () => {
        const response = await fetch("/api/billing/plan/planned", { method: "DELETE" })
        if (!response.ok) return "The change was not called off. Try again."
      }}
    />
  )
}`,
    notes: [
      "Pass the plans cheapest first. That order decides what is an upgrade.",
      "Prices are in the smallest unit of the currency, such as cents, for one person, by month and by year. The saving on the switch is worked out from them.",
      "An upgrade starts at once and a smaller plan waits for the next invoice. If your billing does it another way, change WHEN at the top of the file, because people read it before they confirm.",
      "Pass defaultPlanned with the smaller plan that is on its way, or a reload forgets it. Keep, on the plan they have, calls it off.",
      "Leave renews out when nothing renews, as on a free plan, and no date is promised.",
      "The plan after the one they have gets the ink button. The rest are outlined.",
      "It never takes a card. Send people to your payment provider when onChange needs one.",
      "It confirms in a toast, so the app needs a Toaster at the root.",
    ],
    props: [
      ["plans", "PlanOption[]", "", "Cheapest first: id, name, text, price ({ month, year }) and features."],
      ["defaultCurrent", "{ id: string; per: \"month\" | \"year\" } | null", "", "The plan the workspace is on, and how it pays. Leave it out when it has none."],
      ["defaultPlanned", "{ id: string; per: \"month\" | \"year\" } | null", "", "The smaller plan that starts at the next invoice."],
      ["seats", "number", "1", "How many people it pays for. Every total is times this."],
      ["renews", "string", "", "The date of the next invoice, an ISO date."],
      ["currency", "string", "\"USD\"", "A three letter currency code."],
      ["onChange", "(plan: string, per: \"month\" | \"year\") => Promise<string | void>", "", "Change the plan. Return nothing when it worked, or the message to show. Without it the plans can only be read."],
      ["onCancelPlanned", "() => Promise<string | void>", "", "Call off the planned move. Without it, onChange is called with the plan they have."],
    ],
    height: 700,
    thumb: 1040,
  },
  {
    name: "api-keys",
    title: "API keys",
    category: "settings",
    description: "Make, copy and revoke API keys. The whole key shows once, right after it is made.",
    usage: `"use client"

import { ApiKeys, type ApiKey } from "@/components/blocks/api-keys"

export function KeysPage({ keys }: { keys?: ApiKey[] }) {
  return (
    <ApiKeys
      defaultKeys={keys}
      onCreate={async (name) => {
        const response = await fetch("/api/keys", { method: "POST", body: JSON.stringify({ name }) })
        if (!response.ok) throw new Error("Not created")
        return response.json()
      }}
      onRevoke={async (id) => {
        const response = await fetch(\`/api/keys/\${id}\`, { method: "DELETE" })
        if (!response.ok) throw new Error("Not revoked")
      }}
    />
  )
}`,
    notes: [
      "Make the key on your server and store only a hash of it. The list needs the last four characters and nothing more.",
      "The dialog with the new key closes only from its button, not from Escape or a click outside.",
      "Revoking asks first, and the dialog waits. If onRevoke throws or answers { error }, the key stays and the dialog says that it still works.",
      "New data in defaultKeys takes the place of the list, as soon as nothing is being saved.",
    ],
    props: [
      ["onCreate", "(name: string) => Promise<{ key: ApiKey; secret: string }>", "", "Make the key and return it with the whole secret, which shows once. Without it nobody can make one."],
      ["onRevoke", "(id: string) => Promise<void> | void", "", "Called after someone confirms. Throw if it failed. Without it nobody can revoke one."],
      ["defaultKeys", "ApiKey[]", "[]", "id, name, last4, created and lastUsed, both ISO dates."],
      ["description", "ReactNode", "\"Treat a key like a password. Keep it out of your code.\"", "One line under the title. Say what a key may do."],
    ],
    height: 480,
    thumb: 760,
  },
  {
    name: "danger-zone",
    title: "Danger zone",
    category: "settings",
    description: "The actions people should not press by accident. Each one asks first, and the worst ones ask for a name.",
    usage: `"use client"

import { DangerZone, type DangerAction } from "@/components/blocks/danger-zone"

const actions: DangerAction[] = [
  {
    id: "delete",
    title: "Delete the workspace",
    text: "Deletes every project and file for all members. This can't be undone.",
    button: "Delete workspace",
    question: "Delete Acme?",
    confirm: "acme",
  },
]

export function WorkspaceDanger() {
  return (
    <DangerZone
      actions={actions}
      onConfirm={async (id) => {
        const response = await fetch(\`/api/workspace/\${id}\`, { method: "POST" })
        if (!response.ok) throw new Error("Not done")
      }}
    />
  )
}`,
    notes: [
      "Put it last on the settings page. With no actions there is no card.",
      "Set confirm on what can't be undone. People type that word before the button works, and the first button turns red.",
      "The dialog stays open while onConfirm runs. If it throws or answers { error }, the dialog stays and says that it did not work.",
      "The dialog only slows people down. Check the permission on your server.",
    ],
    props: [
      ["onConfirm", "(id: string) => Promise<void> | void", "", "Called after someone confirms. Throw if it failed."],
      ["actions", "DangerAction[]", "[]", "id, title, text, button, question, and confirm for the word to type."],
    ],
    height: 440,
    thumb: 760,
  },
  {
    name: "create-workspace",
    title: "Create workspace",
    category: "onboarding",
    description: "The first step after sign up: a name, an address that checks itself, and people to invite.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { CreateWorkspace } from "@/components/blocks/create-workspace"

export function NewWorkspacePage() {
  const router = useRouter()

  return (
    <CreateWorkspace
      domain="acme.app/"
      onCheck={async (slug) => {
        const response = await fetch(\`/api/workspaces/free?slug=\${slug}\`)
        if (!response.ok) throw new Error("Not checked")
        return (await response.json()).free
      }}
      onCreate={async (workspace) => {
        const response = await fetch("/api/workspaces", { method: "POST", body: JSON.stringify(workspace) })
        if (!response.ok) return "That address was just taken. Try another."
        router.push(\`/\${workspace.slug}\`)
      }}
      className="mx-auto w-full max-w-md"
    />
  )
}`,
    notes: [
      "The address follows the name until someone edits it. After that it is theirs.",
      "onCheck runs once typing stops for a third of a second. An answer for an older address is ignored. If it throws, a line says the address could not be checked and offers to try again, and the form still works.",
      "Check the address again on your server when it is created. Two people can pick the same one.",
      "It takes up to ten invites. Change MAX_INVITES at the top of the file. Your server sends the emails.",
      "After it worked the form stays locked for ten seconds, so nobody sends it twice while the next page loads. A callback may also answer { error }, as a server action does.",
    ],
    props: [
      ["onCreate", "(workspace: NewWorkspace) => Promise<string | void>", "", "Called with name, slug and invites. Return nothing when it worked, or the message to show."],
      ["onCheck", "(slug: string) => Promise<boolean>", "", "Return true if the address is free. Without it there is no check."],
      ["domain", "string", "", "Shown before the address, such as \"acme.app/\"."],
    ],
    height: 600,
    thumb: 900,
  },
  {
    name: "setup-checklist",
    title: "Setup checklist",
    category: "onboarding",
    description: "The first things to do in a new workspace. Finishing a step opens the next one.",
    usage: `"use client"

import { useRouter } from "next/navigation"

import { SetupChecklist, type SetupStep } from "@/components/blocks/setup-checklist"

const PAGES: Record<string, string> = { invite: "/settings/members", import: "/import" }

async function save(path: string) {
  const response = await fetch("/api/setup/" + path, { method: "POST" })
  if (!response.ok) throw new Error("Not saved")
}

/* Your server knows which steps are done: { id: "invite", title: "Invite your team", done: members.length > 1, ... } */
export function GettingStarted({ steps }: { steps?: SetupStep[] }) {
  const router = useRouter()

  return (
    <SetupChecklist
      defaultSteps={steps}
      onAction={(id) => router.push(PAGES[id])}
      onSkip={(id) => save(id)}
      onDismiss={() => save("dismiss")}
    />
  )
}`,
    notes: [
      "A button that only opens a page finishes nothing. The step is done when your data says so, through done in defaultSteps.",
      "If the step is done on the spot, such as in a dialog, answer true from onAction and it is ticked right away.",
      "Mark as done is for people who did the step somewhere else.",
      "Every callback is awaited. If one throws or answers { error }, the step stays open and says why.",
      "New data in defaultSteps shows as soon as nothing is being saved. With no steps there is no card.",
      "Save onDismiss too and stop rendering the card, or it comes back on the next visit.",
    ],
    props: [
      ["defaultSteps", "SetupStep[]", "[]", "id, title, text, action (the words on the button) and done."],
      ["onAction", "(id: string) => unknown", "", "Do the step, or open the page for it. Answer true only when it is done. Any other answer leaves the step open, and { error } says why."],
      ["onSkip", "(id: string) => Promise<void> | void", "", "Save that someone marked a step as done. Without it there is no Mark as done."],
      ["onDismiss", "() => Promise<void> | void", "", "Save that the card was closed. Without it there is no close button."],
    ],
    height: 480,
    thumb: 720,
  },
  {
    name: "issue-table",
    title: "Issue table",
    category: "data",
    description: "A list with search, a status switch, an assignee filter and actions on the rows you tick, with undo.",
    usage: `"use client"

import { IssueTable, type Issue } from "@/components/blocks/issue-table"

async function save(url: string, method: string, body: object) {
  const response = await fetch(url, { method, body: JSON.stringify(body) })
  if (!response.ok) throw new Error("Not saved")
}

export function Issues({ issues }: { issues: Issue[] }) {
  return (
    <IssueTable
      defaultIssues={issues}
      onUpdate={(id, values) => save(\`/api/issues/\${id}\`, "PATCH", values)}
      onDelete={(ids) => save("/api/issues", "DELETE", { ids })}
      onRestore={(deleted) => save("/api/issues/restore", "POST", { ids: deleted.map((issue) => issue.id) })}
    />
  )
}`,
    notes: [
      "To list something other than issues, change the Issue type, STATUS and COLUMNS at the top of the file. The Issue list and Board screens read Issue and STATUS from it, so change those with it.",
      "Each status shows how many rows match the other filters.",
      "Ticked rows stay ticked when the filters change. The bar says how many are out of view, because the actions still reach them.",
      "Mark as done and Delete show at once and offer Undo in a toast, so the app needs a Toaster at the root. What was not saved goes back, and only that.",
      "Without onRestore a delete can't be undone, so Delete asks first. Without onUpdate and onDelete there is nothing to tick.",
      "To save the whole list yourself, pass only onChange. It turns every action on.",
      "It keeps every row in memory, like Data table. Past a few thousand rows, filter and page on the server.",
    ],
    props: [
      ["defaultIssues", "Issue[]", "[]", "New data in it shows. id, title, status, assignee and updated, an ISO date, and optionally text."],
      ["issues", "Issue[]", "", "The list, when your state holds it. Update it in the callbacks."],
      ["onUpdate", "(id: string, values: Partial<Issue>) => Promise<{ error: string } | void> | void", "", "Save new values. Called once for each ticked issue, and again by Undo. Throw or answer { error } if it was not saved."],
      ["onDelete", "(ids: string[]) => Promise<{ error: string } | void> | void", "", "Delete these. If it fails they come back."],
      ["onRestore", "(issues: Issue[]) => Promise<Issue[] | void> | void", "", "Bring back what was just deleted, for Undo. Answer the saved issues if they get new ids. Issues that keep their id may come in any order. If all of them get new ids, answer in the order they were sent."],
      ["onOpen", "(id: string, order: string[]) => void", "", "Makes each title a button. order is every matching id as sorted, for a next and a previous."],
      ["openId", "string", "", "The issue that is open. Its row stays highlighted."],
      ["onChange", "(issues: Issue[]) => void", "", "Called with the whole list once an action or an undo is saved."],
      ["pageSize", "number", "8", "Rows per page."],
    ],
    height: 680,
    thumb: 1000,
  },
  {
    name: "activity-feed",
    title: "Activity feed",
    category: "data",
    description: "What happened and who did it, newest first, under a heading for each day.",
    usage: `"use client"

import { useState } from "react"

import { ActivityFeed, type Activity } from "@/components/blocks/activity-feed"

export function ProjectActivity({ first, next }: { first: Activity[]; next: string | null }) {
  const [items, setItems] = useState(first)
  const [cursor, setCursor] = useState(next)

  async function loadMore() {
    const response = await fetch(\`/api/activity?before=\${cursor}\`)
    if (!response.ok) throw new Error("Not loaded")
    const page: { items: Activity[]; next: string | null } = await response.json()
    setItems((all) => [...all, ...page.items])
    setCursor(page.next)
  }

  return <ActivityFeed items={items} onLoadMore={cursor ? loadMore : undefined} timeZone="Europe/Amsterdam" />
}`,
    notes: [
      "Pass items newest first. They are grouped by day in that order.",
      "Set timeZone to the reader's own. The server and the browser then agree on which day an event falls on.",
      "The kinds are comment, done, file and member. Any other kind shows with a plain dot, under All. To give it an icon and a place in the switch, add it to Kind and KINDS.",
      "The switch only filters what is loaded. Filter on the server if the feed is long.",
      "If onLoadMore throws or answers { error }, the feed says so under the button, and the button tries again.",
    ],
    props: [
      ["items", "Activity[]", "[]", "id, kind, who, did, what, href, text and at, an ISO time."],
      ["onLoadMore", "() => Promise<void | ActionError>", "", "Shows the Show older button. Fetch the next page and add it to items. Leave it out when there is no more."],
      ["onNavigate", "(href: string) => void", "", "Go to a page with your router, in place of a full page load."],
      ["timeZone", "string", "\"UTC\"", "A time zone name, like Europe/Amsterdam."],
    ],
    height: 760,
    thumb: 820,
  },
  {
    name: "comments",
    title: "Comments",
    category: "data",
    description: "What people said about something, with the changes in between, and a box to add to it.",
    usage: `"use client"

import { Comments, type CommentEntry } from "@/components/blocks/comments"

export function IssueComments({ issue, items, me }: { issue: string; items: CommentEntry[]; me: string }) {
  return (
    <Comments
      defaultItems={items}
      me={me}
      onSend={async (text) => {
        const response = await fetch(\`/api/issues/\${issue}/comments\`, { method: "POST", body: JSON.stringify({ text }) })
        if (!response.ok) throw new Error("Not sent")
        /* The saved comment, so the list has your id. */
        return response.json()
      }}
    />
  )
}`,
    notes: [
      "An entry with text is a comment. An entry with did is one line of history, such as \"moved it to In progress\".",
      "If onSend throws, the text stays in the box and a message says so. If it answers { error }, the message is yours.",
      "Leave onSend out for people who may only read. The box is then not drawn.",
      "Enter starts a new line. Command Enter or Control Enter sends.",
      "Use items to keep the list yourself, for example when others can write at the same time. Then add the new one in onSend.",
      "Give it the id of the thing it is about as key, so a half written comment does not follow people to the next one.",
      "Text is shown as it was written, not as markdown or HTML.",
    ],
    props: [
      ["defaultItems", "CommentEntry[]", "[]", "New data in it shows. Oldest first: id, who, time, and text or did. avatar is optional."],
      ["items", "CommentEntry[]", "", "The list, when you keep it yourself."],
      ["onSend", "(text: string) => Promise<Partial<CommentEntry> | { error: string } | void> | void", "", "Save the comment, and answer the saved one or a part of it. Without it there is no box."],
      ["me", "string", "\"You\"", "The name of the person who is signed in."],
      ["title", "string", "\"Comments\"", "The heading. The number of comments is beside it."],
      ["count", "number", "", "The number beside the title, in place of the number of comments."],
      ["placeholder", "string", "\"Write a comment\"", "In the box, and its label for screen readers."],
      ["button", "string", "\"Comment\"", "What the button says."],
    ],
    height: 480,
    thumb: 720,
  },
  {
    name: "board",
    title: "Board",
    category: "data",
    description: "A kanban board. Drag the cards between columns with a mouse or a finger, or move them from the keyboard.",
    usage: `"use client"

import { Board, type BoardCard, type BoardColumn } from "@/components/blocks/board"

export function SprintBoard({ columns, cards }: { columns: BoardColumn[]; cards: BoardCard[] }) {
  return (
    <Board
      columns={columns}
      defaultCards={cards}
      onMove={async (id, column, before) => {
        const response = await fetch(\`/api/cards/\${id}\`, { method: "PATCH", body: JSON.stringify({ column, before }) })
        if (!response.ok) throw new Error("Not saved")
      }}
      onAdd={async (column, title) => {
        const response = await fetch("/api/cards", { method: "POST", body: JSON.stringify({ column, title }) })
        if (!response.ok) throw new Error("Not saved")
        /* The saved card, with the id your server gave it. */
        return response.json()
      }}
      onOpen={(id) => console.log("open", id)}
      className="h-dvh p-4"
    />
  )
}`,
    notes: [
      "The cards are one list, and its order is the order on the board. onMove tells you the column and the card below, so you can save one position and not the whole list.",
      "If onMove throws or answers { error }, that card goes back and a message says so, which needs a Toaster at the root. Other moves stay, and an old failure never undoes a newer move.",
      "A new card shows right away. The card onAdd answers takes its place, so later moves use your id. Without onAdd there is no plus.",
      "Without onMove the cards stay where they are. To save the whole list yourself, pass only onChange. It turns moving and adding on.",
      "On a touch screen, hold a card for a moment to pick it up. A swipe still scrolls. Escape drops it where it was.",
      "From the keyboard, Alt and an arrow key moves the card that has the focus. The menu on each card has the same moves, and a screen reader hears where it went.",
      "A limit only changes the colour of the count. The board still takes the card.",
      "To keep the cards yourself, pass cards and update them in onMove. moveCard, from the same file, does the reordering. If the save fails, put your list back before you throw.",
      "Give it a height and the columns scroll on their own. Without one, it grows with the cards, and the page scrolls while you drag.",
      "Every card is in the page. For hundreds of cards in a column, load the older ones on demand.",
    ],
    props: [
      ["columns", "BoardColumn[]", "[]", "id, title and optionally limit, left to right."],
      ["defaultCards", "BoardCard[]", "[]", "New data in it shows. id, column and title, and optionally code, who, dueLabel (already worded, like Dec 23) and tag. key keeps the focus on a card whose id changes."],
      ["cards", "BoardCard[]", "", "The cards, when you keep them yourself."],
      ["onMove", "(id: string, column: string, before: string | null) => Promise<{ error: string } | void> | void", "", "Save a move. before is the card it now sits above, or null at the end. Throw or answer { error } if it was not saved."],
      ["onAdd", "(column: string, title: string) => Promise<Partial<BoardCard> | { error: string } | void> | void", "", "Save a new card, and answer the saved one or its id. With cards and no onChange, add it to your list too."],
      ["onChange", "(cards: BoardCard[]) => void", "", "Called with every card once a move or a new card is saved. With cards, pass your setter here and the board needs nothing else from you."],
      ["onOpen", "(id: string) => void", "", "Called when a card is clicked."],
      ["openId", "string | null", "", "The card that is open somewhere else, to mark it."],
    ],
    height: 620,
    thumb: 1180,
  },
  {
    name: "event-calendar",
    title: "Event calendar",
    category: "data",
    description: "Events by month, by week or as a list. Drag one to another day or time.",
    usage: `"use client"

import { EventCalendar, type CalendarEvent } from "@/components/blocks/event-calendar"

export function TeamCalendar({ events, today }: { events: CalendarEvent[]; today: string }) {
  return (
    <EventCalendar
      defaultEvents={events}
      defaultDate={today}
      onMove={async (id, span) => {
        const response = await fetch(\`/api/events/\${id}\`, { method: "PATCH", body: JSON.stringify(span) })
        if (!response.ok) throw new Error("Not saved")
      }}
      onOpen={(id) => console.log("open", id)}
      onPick={(span) => console.log("new event", span)}
      className="h-dvh p-4"
    />
  )
}`,
    notes: [
      "To pick a date in a form, use the Calendar or Date picker component. This block shows what happens on the days.",
      "A time with a Z or an offset, such as 2026-12-22T09:30:00Z, is a moment. It shows in timeZone, or where the reader is, and onMove gives the new times back in UTC.",
      "A time without one, 2026-12-22T09:30, is half past nine on the wall everywhere, and comes back the same way. onPick gives times like this too.",
      "Pass timeZone if you know it. The server does not know where the reader is, so without it the times with a Z change once the page loads.",
      "An event with a time it can't read is left out, and the console says which one while you develop.",
      "A day on its own, 2026-12-24, is an all day event. Its end is the last day, not the day after.",
      "Drag an event to another day, or in the week to another time, in steps of 15 minutes. Pull its lower edge to change when it ends. On a touch screen, hold it first.",
      "Dragging needs a pointer. Put the times in the form you open from onOpen, so people can change them from a keyboard too.",
      "With onPick there is a button that adds an event on the chosen day, for the keyboard and for phones. Set addButton to false when your page has one.",
      "Save the new event in the form you open from onPick, and pass it in with the others. New data in defaultEvents shows.",
      "If onMove throws or answers { error }, the event goes back and a toast says so, which needs a Toaster at the root. Without onMove and onChange nothing can be dragged.",
      "The arrow keys move between days, Page Up and Page Down between months.",
      "Under 576px of its own width, the month shows dots with the chosen day under it, and the week shows one day at a time.",
      "Repeating events are left to you. Pass one event for each time it happens.",
      "The red line and the mark on today appear after the page loads, because the server does not know the reader's clock.",
    ],
    props: [
      ["defaultEvents", "CalendarEvent[]", "[]", "New data in it shows. id, title, start and end, and optionally kind and where."],
      ["events", "CalendarEvent[]", "", "The events, when you keep them yourself. Update them in onMove."],
      ["kinds", "EventKind[]", "KINDS", "Meetings, due dates, releases and time off, until you pass your own: id, label and tone: ink, warn, ok or outline. They colour the events and fill the filter."],
      ["timeZone", "string", "", "Where the clock is, such as Asia/Manila. Without it, where the reader is."],
      ["defaultDate", "string", "", "The day to start on, an ISO date. Without it, today, once the page has loaded."],
      ["defaultView", '"month" | "week" | "list"', '"month"', "The view to start with."],
      ["weekStart", "0 | 1", "1", "0 for Sunday, 1 for Monday."],
      ["onOpen", "(id: string) => void", "", "Called when an event is clicked."],
      ["openId", "string | null", "", "The event that is open somewhere else, to mark it."],
      ["onPick", "(span: { start: string; end: string }) => void", "", "An empty day or hour was clicked. Open your form with these times."],
      ["addButton", "boolean", "true", "With onPick, a button that adds an event on the chosen day."],
      ["onMove", "(id: string, span: { start: string; end: string }) => Promise<{ error: string } | void> | void", "", "Save new times. Throw or answer { error } if they were not saved, and the event goes back."],
      ["onChange", "(events: CalendarEvent[]) => void", "", "Called with every event once a move is saved. On its own it is enough to move them."],
      ["onViewChange", "(view: CalendarView) => void", "", "Called when someone switches the view."],
      ["onDateChange", "(date: string) => void", "", "Called when the chosen day changes."],
    ],
    height: 800,
    thumb: 1180,
  },
  {
    name: "analytics",
    title: "Analytics",
    category: "data",
    description: "Totals, a line chart and breakdowns for the last 7, 30 or 90 days, next to the days before.",
    usage: `"use client"

import { Analytics, type Day, type Metric } from "@/components/blocks/analytics"

const metrics: Metric[] = [
  { id: "visitors", label: "Visitors" },
  { id: "revenue", label: "Revenue", format: "money" },
  { id: "refunds", label: "Refunds", format: "money", good: "down" },
]

export function Overview({ days }: { days: Day[] }) {
  return <Analytics metrics={metrics} days={days} currency="EUR" />
}`,
    notes: [
      "The chart is SVG written in the file. There is no chart library to install.",
      "Pass one entry a day, oldest first. A metric a day leaves out counts as zero. Pass 180 days to compare the longest range with the one before.",
      "With no days or no metrics it says there are no numbers yet, so a new workspace needs nothing special.",
      "The totals add the days up. A rate or an average does not add up, so leave those out or change total.",
      "For something that happens a few times a month, set running on the metric. The line then adds up over the range, in place of a spike a day.",
      "Point at the chart to read a day, or focus it and use the arrow keys. Show table lists the same numbers.",
      "Money is in the smallest unit of the currency, the way payment providers send it: cents for USD, whole yen for JPY.",
      "The breakdowns do not follow the range by themselves, so load new ones in onRangeChange.",
    ],
    props: [
      ["title", "ReactNode", "\"Analytics\"", "The heading."],
      ["metrics", "Metric[]", "[]", "id, label, format (number or money), good, the direction that is good news, and running, which draws the total so far."],
      ["days", "Day[]", "[]", "A date and a value for each metric id. Oldest first."],
      ["breakdowns", "Breakdown[]", "[]", "A title, rows of label and value, and format (number or money)."],
      ["defaultRange", "number", "30", "7, 30 or 90."],
      ["currency", "string", "\"USD\"", "A three letter currency code."],
      ["onRangeChange", "(days: number) => void", "", "Called when the range changes."],
    ],
    height: 860,
    thumb: 1040,
  },
  {
    name: "chat-composer",
    title: "Chat composer",
    category: "ai",
    description: "Where someone writes to an assistant: text, files, a model and a few prompts to start from.",
    usage: `"use client"

import { useState } from "react"

import { ChatComposer, type Model } from "@/components/blocks/chat-composer"

const models: Model[] = [
  { id: "fast", name: "Fast", hint: "Short answers, right away" },
  { id: "deep", name: "Deep", hint: "Takes longer on hard problems" },
]

export function NewChat({ onMade }: { onMade: (id: string) => void }) {
  const [busy, setBusy] = useState(false)

  return (
    <ChatComposer
      busy={busy}
      models={models}
      prompts={["Summarise this week", "Draft a release note"]}
      onSend={async ({ text, files, model }) => {
        const form = new FormData()
        form.append("text", text)
        form.append("model", model)
        for (const file of files) form.append("files", file)

        setBusy(true)
        try {
          const response = await fetch("/api/chats", { method: "POST", body: form })
          if (!response.ok) throw new Error("Not sent")
          onMade((await response.json()).id)
        } finally {
          setBusy(false)
        }
      }}
    />
  )
}`,
    notes: [
      "The box clears at once. If onSend throws or answers { error }, the text and the files come back with a message, above anything typed in the meantime.",
      "Resolve onSend once the message is on your server. A reply that fails after that belongs in the error of Chat thread.",
      "Files can be picked, pasted or dropped. A message takes up to five, 10 MB each. Change MAX_FILES and MAX_SIZE, and check both on your server.",
      "While busy is set, send turns into stop once you pass onStop. People can type the next message, but it waits.",
      "The prompts fill the box and do not send. They hide once there is text, so pass none when the chat has started.",
      "It is the box only. Chat thread shows the messages above it.",
    ],
    props: [
      ["onSend", "(message: Message) => Promise<void | ActionError> | void | ActionError", "", "Send it: text, files and the model id. If it fails, the message goes back in the box."],
      ["onStop", "() => void", "", "Called by the stop button."],
      ["busy", "boolean", "false", "A reply is on its way."],
      ["models", "Model[]", "[]", "id, name and hint. Without any there is no menu."],
      ["defaultModel", "string", "the first one", "The model id to start with."],
      ["prompts", "string[]", "[]", "Shown while the box is empty."],
      ["placeholder", "string", "\"Ask anything\"", "The text in the empty box."],
    ],
    height: 420,
    thumb: 820,
  },
  {
    name: "chat-thread",
    title: "Chat thread",
    category: "ai",
    description: "A conversation with an assistant. It follows new text while you are at the bottom, and stays put once you scroll up.",
    usage: `"use client"

import { useState } from "react"

import { ChatComposer } from "@/components/blocks/chat-composer"
import { ChatThread, type ChatMessage } from "@/components/blocks/chat-thread"
import { newId } from "@/lib/block-utils"

export function Chat() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState("")

  /* Asks for the reply to the last message of the person. */
  async function reply(all: ChatMessage[]) {
    setMessages(all)
    setBusy(true)
    setError("")
    try {
      const history = all.map(({ role, text }) => ({ role, text }))
      const response = await fetch("/api/chat", { method: "POST", body: JSON.stringify({ messages: history }) })
      if (!response.ok) throw new Error("No reply")
      const { text } = await response.json()
      setMessages([...all, { id: newId("reply"), role: "assistant", text }])
    } catch {
      setError("The reply did not come through.")
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="h-dvh">
      <ChatThread
        messages={messages}
        busy={busy}
        error={error}
        onRetry={() => reply(messages.at(-1)?.role === "assistant" ? messages.slice(0, -1) : messages)}
      >
        <ChatComposer
          busy={busy}
          onSend={({ text, files }) => {
            reply([...messages, { id: newId("message"), role: "user", text, files }])
          }}
        />
      </ChatThread>
    </div>
  )
}`,
    notes: [
      "Give it a height, or a flex parent that has one. The messages scroll and the composer stays.",
      "To stream a reply, add an assistant message and keep replacing its text while busy is set.",
      "When a reply fails, set error to what the reader should know. It shows at the end, with Try again beside it.",
      "Try again asks for the last reply again. It also shows under your own message when nothing came after it, so onRetry has to work for both.",
      "Replies are plain text with line breaks. Pass renderText to use your markdown renderer.",
      "Agent steps, an Approval card or a file go in a message's before, above its text. The files of the composer go in files, and a message can be files alone.",
      "The usage sends the text only. Upload the files too if your assistant reads them.",
    ],
    props: [
      ["messages", "ChatMessage[]", "[]", "id, role (user or assistant), text, files and before. Oldest first."],
      ["busy", "boolean", "false", "A reply is on its way."],
      ["error", "ReactNode", "", "Why the last reply did not come, for the reader."],
      ["onRetry", "() => void", "", "Ask for the last reply again. Without it there is no button."],
      ["renderText", "(text: string) => ReactNode", "", "Turns a reply into markup."],
      ["empty", "ReactNode", "\"Ask something to start.\"", "Shown before the first message."],
      ["children", "ReactNode", "", "The composer."],
    ],
    height: 720,
    thumb: 900,
  },
  {
    name: "agent-steps",
    title: "Agent steps",
    category: "ai",
    description: "What an agent did on the way to its answer. Open while it works, one line once it is done.",
    usage: `"use client"

import { AgentSteps, type AgentStep } from "@/components/blocks/agent-steps"

export function Work({ steps, seconds }: { steps: AgentStep[]; seconds?: number }) {
  return <AgentSteps steps={steps} seconds={seconds} />
}`,
    notes: [
      "Pass the steps again each time one changes. While one is running or waiting, the list is open and the header names the current step.",
      "When every step is done or failed, the list folds. If someone opened or closed it, it stays the way they left it.",
      "A step with output opens to show it.",
      "Write titles in the past tense once a step is done: Searched invoices, not Searching.",
    ],
    props: [
      ["steps", "AgentStep[]", "[]", "id, title, state (waiting, running, done or failed), note and output. With none it draws nothing."],
      ["seconds", "number | null", "", "How long it took. Shown once it is done."],
    ],
    height: 420,
    thumb: 620,
  },
  {
    name: "approval-card",
    title: "Approval card",
    category: "ai",
    description: "An agent stops and asks before it does something. The answer stays in the thread as one line.",
    usage: `"use client"

import { ApprovalCard } from "@/components/blocks/approval-card"

export function AskToRun({ callId, command }: { callId: string; command: string }) {
  return (
    <ApprovalCard
      title="Run this command?"
      description="It changes files in your project."
      command={command}
      allowLabel="Run"
      denyLabel="Don't run"
      alwaysLabel="Always allow this command"
      onDecide={async (decision, always) => {
        const response = await fetch(\`/api/calls/\${callId}\`, { method: "POST", body: JSON.stringify({ decision, always }) })
        if (!response.ok) throw new Error("Not saved")
      }}
    />
  )
}`,
    notes: [
      "Show everything the action will do: the real recipient, the whole command. People can only approve what they see.",
      "A command over 12 lines or 900 characters starts folded and says how much is left. It has to be opened before it can be allowed. Saying no always works.",
      "Characters that do not show, such as a zero width space or one that turns the text around, are drawn as their code, with a line that says so.",
      "Name the button after the action, like Send email, not OK.",
      "Check the response in onDecide. If it throws or answers { error }, the card stays open and says so. If it returns, the card says Allowed.",
      "Hold the action on your server until the answer arrives. The card alone stops nothing.",
      "Pass decision to show an answer that was saved earlier.",
    ],
    props: [
      ["title", "string", "", "The question, about this one action."],
      ["onDecide", "(decision: Decision, always: boolean) => Promise<void | ActionError> | void | ActionError", "", "Save the answer: allowed or denied, and if the checkbox was ticked. Without it there are no buttons."],
      ["description", "ReactNode", "", "What happens if they say yes."],
      ["details", "{ label: string; value: ReactNode }[]", "[]", "What it will act on. Hidden characters are only marked in values that are text."],
      ["command", "string", "", "The exact command or query, in mono."],
      ["allowLabel", "string", "\"Allow\"", "The words on the main button."],
      ["denyLabel", "string", "\"Don't allow\"", "The words on the other button."],
      ["alwaysLabel", "string", "", "Shows a checkbox that skips the question next time."],
      ["destructive", "boolean", "false", "Makes the main button red."],
      ["decision", "Decision", "", "An answer saved earlier: allowed or denied."],
    ],
    height: 420,
    thumb: 720,
  },
];

export const BLOCK_COUNT = BLOCKS.length;

export function findBlock(name: string) {
  return BLOCKS.find((b) => b.name === name);
}

export function blocksIn(id: BlockCategory) {
  return BLOCKS.filter((b) => b.category === id);
}
