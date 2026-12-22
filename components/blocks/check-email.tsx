"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { ArrowUpRightIcon } from "@/components/icons/arrow-up-right"
import { MailIcon } from "@/components/icons/mail"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FieldError } from "@/components/ui/field"

/* Where the inbox is, for the addresses that say so. */
const INBOXES: { name: string; href: string; domains: string[] }[] = [
  { name: "Gmail", href: "https://mail.google.com", domains: ["gmail.com", "googlemail.com"] },
  { name: "Outlook", href: "https://outlook.live.com/mail", domains: ["outlook.com", "hotmail.com", "live.com"] },
  { name: "Yahoo Mail", href: "https://mail.yahoo.com", domains: ["yahoo.com"] },
  { name: "iCloud Mail", href: "https://www.icloud.com/mail", domains: ["icloud.com", "me.com"] },
]

/*
 * A link is on its way. It says where it went, opens that inbox when the
 * address gives it away, and sends another after a countdown.
 */
function CheckEmail({
  email = "jo@acme.dev",
  what = "a link to sign in",
  expires = "It works for 15 minutes.",
  onResend,
  onChangeEmail,
  wait = 30,
  bare = false,
  className,
}: {
  email?: string
  /** What was sent, as it reads after "We sent". */
  what?: string
  /** How long the link works. */
  expires?: string
  /** Send another. Return nothing when it was sent, or the message to show. */
  onResend: () => Promise<string | void>
  /** Leave out to hide the button. */
  onChangeEmail?: () => void
  /** Seconds before another can be sent. */
  wait?: number
  /** No card around it, for a page that is only this. */
  bare?: boolean
  className?: string
}) {
  const [left, setLeft] = React.useState(wait)
  const [state, setState] = React.useState<"idle" | "sending" | "sent">("idle")
  const [error, setError] = React.useState("")
  const inbox = INBOXES.find((i) => i.domains.includes(email.split("@").at(-1)!.toLowerCase()))

  React.useEffect(() => {
    if (left <= 0) return
    const timer = setTimeout(() => setLeft(left - 1), 1000)
    return () => clearTimeout(timer)
  }, [left])

  async function resend() {
    setState("sending")
    setError("")
    let message: string | void
    try {
      message = await onResend()
    } catch {
      message = "The email could not be sent. Try again."
    }
    setState(message ? "idle" : "sent")
    if (message) setError(message)
    else setLeft(wait)
  }

  return (
    <Card className={cn("items-center text-center", bare && "border-0 bg-transparent p-0 shadow-none!", className)}>
      <span className="grid size-11 place-items-center rounded-xl bg-fill text-ink">
        <MailIcon className="size-5" />
      </span>
      <CardHeader className="grid-cols-1 justify-items-center">
        <CardTitle className={bare ? "text-[24px] tracking-[-0.02em]" : "text-[19px]"}>Check your email</CardTitle>
        <CardDescription className="text-balance">
          We sent {what} to <span className="font-medium wrap-anywhere text-ink">{email}</span>. {expires}
        </CardDescription>
      </CardHeader>

      {inbox && (
        <Button asChild size="lg" className="w-full">
          <a href={inbox.href} target="_blank" rel="noreferrer">
            Open {inbox.name}
            <ArrowUpRightIcon />
          </a>
        </Button>
      )}

      <div className="grid justify-items-center gap-2">
        <p aria-live="polite" className="text-[13px] text-ink-2">
          {state === "sent" ? "Sent again. Use the newest one." : "Nothing there? Look in your spam folder."}
        </p>
        <FieldError>{error}</FieldError>
        <div className="flex flex-wrap items-center justify-center gap-1">
          <Button variant="ghost" size="sm" disabled={left > 0 || state === "sending"} onClick={resend}>
            {state === "sending" ? "Sending" : left > 0 ? <span className="tabular-nums">Send again in {left}s</span> : "Send it again"}
          </Button>
          {onChangeEmail && (
            <Button variant="ghost" size="sm" onClick={onChangeEmail}>
              Use another email
            </Button>
          )}
        </div>
      </div>
    </Card>
  )
}

export { CheckEmail }
