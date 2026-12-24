/* The files of the guide Build your first page, as text. Each one runs as it is in a new Next.js app. */

export const SESSION = `import { cookies } from "next/headers"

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

export const ACTIONS = `"use server"

import { redirect } from "next/navigation"

import { endSession, startSession } from "@/lib/session"

export async function logIn({ email, password }: { email: string; password: string }) {
  if (!(await startSession(email, password))) return { error: "Incorrect email address or password" }
}

export async function logOut() {
  await endSession()
  redirect("/login")
}`;

export const LOGIN = `"use client"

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

export const OVERVIEW = `import { redirect } from "next/navigation"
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