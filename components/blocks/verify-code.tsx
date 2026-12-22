"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { FieldError } from "@/components/ui/field"
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp"
import { Spinner } from "@/components/ui/spinner"

const LENGTH = 6

/*
 * The code from an email. The last digit checks it, so there is no button to
 * press. A wrong code clears the boxes and says why. Sending another waits
 * for a countdown, so people don't ask for five in a row.
 */
function VerifyCode({
  email = "jo@acme.dev",
  onVerify,
  onResend,
  onChangeEmail,
  wait = 30,
  autoFocus = false,
  bare = false,
  className,
}: {
  email?: string
  /** Return nothing when it worked, or the message to show. */
  onVerify: (code: string) => Promise<string | void>
  onResend: () => Promise<string | void>
  /** Leave out to hide the link. */
  onChangeEmail?: () => void
  /** Seconds before another code can be sent. */
  wait?: number
  /** Start in the first box. Use it when this is the only thing on the page. */
  autoFocus?: boolean
  /** No card around it, for a page that is only this. */
  bare?: boolean
  className?: string
}) {
  const [code, setCode] = React.useState("")
  const [state, setState] = React.useState<"typing" | "checking" | "done">("typing")
  const [error, setError] = React.useState("")
  const [left, setLeft] = React.useState(wait)
  const [sending, setSending] = React.useState(false)
  const input = React.useRef<HTMLInputElement>(null)
  const id = React.useId()

  React.useEffect(() => {
    if (left <= 0) return
    const timer = setTimeout(() => setLeft(left - 1), 1000)
    return () => clearTimeout(timer)
  }, [left])

  /* A box is disabled while it checks, so focus goes back once it is not. */
  React.useEffect(() => {
    if (error) input.current?.focus()
  }, [error])

  async function verify(value: string) {
    setState("checking")
    let message: string | void
    try {
      message = await onVerify(value)
    } catch {
      message = "Something went wrong. Try again."
    }
    if (message) {
      setError(message)
      setCode("")
      setState("typing")
    } else {
      setState("done")
    }
  }

  async function resend() {
    setSending(true)
    let message: string | void
    try {
      message = await onResend()
    } catch {
      message = "The code could not be sent. Try again."
    }
    setSending(false)
    setError(message || "")
    if (message) return
    setCode("")
    setLeft(wait)
    input.current?.focus()
  }

  return (
    <Card className={cn("items-center text-center", bare && "border-0 bg-transparent p-0 shadow-none!", className)}>
      <CardHeader className="grid-cols-1 justify-items-center">
        <CardTitle className={bare ? "text-[24px] tracking-[-0.02em]" : "text-[19px]"}>Check your email</CardTitle>
        <CardDescription>
          We sent a {LENGTH} digit code to <span className="font-medium wrap-anywhere text-ink">{email}</span>.
        </CardDescription>
      </CardHeader>

      <div className="grid justify-items-center gap-3">
        <InputOTP
          ref={input}
          maxLength={LENGTH}
          containerClassName="max-[360px]:gap-1.5"
          /* Digits only, also when a pasted code has spaces or a dash in it. */
          pattern="^[0-9]*$"
          pasteTransformer={(text) => text.replace(/\D/g, "")}
          inputMode="numeric"
          autoComplete="one-time-code"
          autoFocus={autoFocus}
          aria-label={`${LENGTH} digit code`}
          aria-invalid={!!error}
          aria-describedby={`${id}-status`}
          value={code}
          disabled={state !== "typing"}
          onChange={(value) => {
            setCode(value)
            if (value) setError("")
          }}
          onComplete={verify}
        >
          <InputOTPGroup>
            {[0, 1, 2].map((i) => (
              <InputOTPSlot key={i} index={i} aria-invalid={!!error} />
            ))}
          </InputOTPGroup>
          <InputOTPSeparator className="max-[360px]:hidden" />
          <InputOTPGroup>
            {[3, 4, 5].map((i) => (
              <InputOTPSlot key={i} index={i} aria-invalid={!!error} />
            ))}
          </InputOTPGroup>
        </InputOTP>
        <div id={`${id}-status`} aria-live="polite" className="flex min-h-5 items-center gap-2 text-[13px] text-ink-2">
          {state === "checking" && (
            <>
              <Spinner className="size-3.5" label="Checking" />
              Checking
            </>
          )}
          {state === "done" && <span className="text-ok-ink">Code accepted</span>}
          {state === "typing" && <FieldError>{error}</FieldError>}
        </div>
      </div>

      {state !== "done" && (
        <div className="flex flex-wrap items-center justify-center gap-1">
          <Button variant="ghost" size="sm" disabled={left > 0 || sending || state === "checking"} onClick={resend}>
            {left > 0 ? (
              <span className="tabular-nums">Send again in {left}s</span>
            ) : sending ? (
              "Sending"
            ) : (
              "Send a new code"
            )}
          </Button>
          {onChangeEmail && (
            <Button variant="ghost" size="sm" onClick={onChangeEmail}>
              Use another email
            </Button>
          )}
        </div>
      )}
    </Card>
  )
}

export { VerifyCode }
