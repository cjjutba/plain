import type { Metadata } from "next";

import { DocPage, docMeta } from "@/components/docs/doc";
import { A, List } from "@/components/docs/page";
import { Snippet } from "@/components/docs/snippet";
import { Code } from "@/components/site/frame";
import { REGISTRY_ADD, RUNNERS, TOKEN_IMPORT, TOKEN_PATHS } from "@/lib/install";

export const metadata: Metadata = docMeta("/docs/first-page");

/* create-next-app makes an npm project, so the whole guide stays with npm. */
const SHADCN = `${RUNNERS.npm} shadcn@latest`;

/* The CLI writes styles/plain.css beside package.json, also in an app with a src folder. */
const SRC_TOKENS = TOKEN_PATHS.find(([stylesheet]) => stylesheet === "src/app/globals.css")![1];

const SESSION = `import { cookies } from "next/headers"

/* A test account, so you can try the login. Replace this file with your sign in service. */
const testing = process.env.NODE_ENV === "development"

export async function startSession(email: string, password: string) {
  if (!testing || email !== "you@example.com" || password !== "correct horse") return false
  const store = await cookies()
  store.set("test-login", "yes", { httpOnly: true, sameSite: "lax" })
  return true
}

export async function hasSession() {
  const store = await cookies()
  return testing && store.has("test-login")
}

export async function endSession() {
  const store = await cookies()
  store.delete("test-login")
}`;

const ACTIONS = `"use server"

import { redirect } from "next/navigation"

import { endSession, startSession } from "@/lib/session"

export async function logIn({ email, password }: { email: string; password: string }) {
  if (!(await startSession(email, password))) return { error: "Incorrect email address or password" }
}

export async function logOut() {
  await endSession()
  redirect("/login")
}`;

const LOGIN = `"use client"

import { useRouter } from "next/navigation"

import { PillAuthScreen } from "@/components/screens/pill-auth-screen"

import { logIn } from "./actions"

const notYet = async () => ({ error: "This step is not connected yet." })

export default function LoginPage() {
  const router = useRouter()

  return (
    <PillAuthScreen
      appName="Your product"
      onLogIn={logIn}
      onSignUp={notYet}
      onSendCode={notYet}
      onCheckCode={notYet}
      onNewPassword={notYet}
      onDone={() => router.push("/overview")}
    />
  )
}`;

const OVERVIEW = `import { redirect } from "next/navigation"
import { Suspense } from "react"

import { logOut } from "@/app/login/actions"
import { Button } from "@/components/ui/button"
import { hasSession } from "@/lib/session"

async function Overview() {
  if (!(await hasSession())) redirect("/login")

  return (
    <main className="mx-auto grid w-full max-w-xl justify-items-start gap-4 p-8">
      <h1 className="text-2xl font-semibold">You are in</h1>
      <p className="text-ink-2">This is the first page of your product.</p>
      <form action={logOut}>
        <Button type="submit" variant="secondary">Log out</Button>
      </form>
    </main>
  )
}

export default function OverviewPage() {
  return (
    <Suspense>
      <Overview />
    </Suspense>
  )
}`;

export default function Page() {
  return (
    <DocPage
      href="/docs/first-page"
      sections={[
        {
          id: "app",
          title: "1. Make an app",
          body: (
            <>
              <p>
                You need <A href="https://nodejs.org">Node.js</A>. If you already have a Next.js app, start at step 2. The files here go
                beside <Code>package.json</Code>. In an app with a <Code>src</Code> folder, put them inside it.
              </p>
              <Snippet name="terminal" lang="bash" code={`npx create-next-app@latest my-app --yes\ncd my-app`} />
            </>
          ),
        },
        {
          id: "plain",
          title: "2. Add shadcn and Plain",
          body: (
            <>
              <p>
                Run every command inside your app. The first one sets up shadcn, so skip it if you have a <Code>components.json</Code>. The second tells
                shadcn where Plain is.
              </p>
              <Snippet name="terminal" lang="bash" code={`${SHADCN} init -b radix -p nova\n${SHADCN} ${REGISTRY_ADD}`} />
            </>
          ),
        },
        {
          id: "login",
          title: "3. Add the login",
          body: (
            <>
              <p>
                This brings the screen and every part it uses. If it asks to replace <Code>button.tsx</Code>, say yes.
              </p>
              <Snippet name="terminal" lang="bash" code={`${SHADCN} add @plain/pill-auth-screen`} />
              <p>
                Then import the colours and sizes, below the other imports. Leave the rest of the file as it is.
              </p>
              <Snippet name="app/globals.css" lang="css" code={TOKEN_IMPORT} />
              <p>
                With a <Code>src</Code> folder, the last line is <Code>@import &quot;{SRC_TOKENS}&quot;</Code>.
              </p>
            </>
          ),
        },
        {
          id: "account",
          title: "4. Make a test account",
          body: (
            <>
              <p>
                Plain draws the login. Who may come in is decided by your server. This file lets one test account in, only on your computer.
              </p>
              <Snippet name="lib/session.ts" code={SESSION} />
            </>
          ),
        },
        {
          id: "connect",
          title: "5. Connect the login",
          body: (
            <>
              <p>
                The screen calls one function for each step. An answer with an <Code>error</Code> shows under the field.
              </p>
              <Snippet name="app/login/actions.ts" code={ACTIONS} />
              <Snippet name="app/login/page.tsx" code={LOGIN} />
            </>
          ),
        },
        {
          id: "inside",
          title: "6. Add the page behind it",
          body: (
            <>
              <p>It sends anyone who is not logged in back to the login.</p>
              <Snippet name="app/overview/page.tsx" code={OVERVIEW} />
            </>
          ),
        },
        {
          id: "try",
          title: "7. Try it",
          body: (
            <>
              <Snippet name="terminal" lang="bash" code="npm run dev" />
              <p>
                Open <Code>localhost:3000/overview</Code>. You land on the login. Enter <Code>you@example.com</Code> and{" "}
                <Code>correct horse</Code>, and you are in. Any other password shows the error.
              </p>
            </>
          ),
        },
        {
          id: "live",
          title: "Before real people use it",
          body: (
            <List
              items={[
                <>
                  Replace <Code>lib/session.ts</Code> with a sign in service or your own server. Until then nobody can log in to the live app.
                </>,
                <>
                  Connect sign up, codes and new passwords, where the page says <Code>notYet</Code>. The{" "}
                  <A href="/screens/pill-auth-screen">screen&apos;s page</A> lists every step.
                </>,
                <>
                  Check who is asking wherever you read or save data, not only on the page.
                </>,
              ]}
            />
          ),
        },
        {
          id: "next",
          title: "What next",
          body: (
            <List
              items={[
                <>
                  <A href="/docs/theming#accent">Change the colour</A> of the components. The login has a look of its own: its colours are in the{" "}
                  <Code>look</Code> list at the top of <Code>pill-auth-screen.tsx</Code>.
                </>,
                <>
                  Pick a <A href="/screens#auth">different login</A>. They take the same kind of functions.
                </>,
                <>
                  Fill the page with <A href="/blocks">blocks</A>.
                </>,
              ]}
            />
          ),
        },
      ]}
    />
  );
}
