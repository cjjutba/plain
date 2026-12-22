"use client"

import * as React from "react"

import { ask, useCountdown, type Answer } from "@/lib/block-hooks"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader } from "@/components/ui/card"
import { FieldError } from "@/components/ui/field"
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp"
import { Spinner } from "@/components/ui/spinner"

/*
 * The code from an email. The last digit checks it, so there is no button to
 * press. A wrong code clears the boxes and says why. Sending another waits
 * for a countdown, so people don't ask for five in a row.
 */
function VerifyCode({
  email,
  length = 6,
  onVerify,
  onResend,
  onChangeEmail,
  wait = 30,
  autoFocus = false,
  bare = false,
  className,
}: {
  /** Where the code went. */
  email?: string
  /** How many digits it has. More than four show in two groups. */
  length?: number
  /** Return nothing when it worked, or the message to show. */
  onVerify: (code: string) => Promise<Answer> | Answer
  /** Send another code. Return nothing when it was sent, or the message to show. Leave out to hide the button. */
  onResend?: () => Promise<Answer> | Answer
  /** Leave out to hide the button. */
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
  const [left, restart] = useCountdown(wait)
  const [sending, setSending] = React.useState(false)
  const [sent, setSent] = React.useState(false)
  const input = React.useRef<HTMLInputElement>(null)
  const id = React.useId()

  const half = length > 4 ? Math.ceil(length / 2) : length
  const slots = Array.from({ length }, (_, i) => i)

  /* A box is disabled while it checks, so focus goes back once it is not. */
  React.useEffect(() => {
    if (error) input.current?.focus()
  }, [error])

  /* Next can keep a page you left and show it again. A code works once, so it starts over. */
  React.useEffect(
    () => () => {
      setState("typing")
      setCode("")
    },
    []
  )

  async function verify(value: string) {
    setState("checking")
    setSent(false)
    const message = await ask(() => onVerify(value), "Something went wrong. Try again.")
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
    setSent(false)
    const message = await ask(() => onResend?.(), "The code could not be sent. Try again.")
    setSending(false)
    setError(message)
    if (message) return
    setSent(true)
    setCode("")
    restart()
    input.current?.focus()
  }

  return (
    <Card className={cn("items-center text-center", bare && "border-0 bg-transparent p-0 shadow-none", className)}>
      <CardHeader className="grid-cols-1 justify-items-center">
        <h1 className={cn("col-start-1 leading-snug font-semibold", bare ? "text-[24px] tracking-[-0.02em]" : "text-[19px] tracking-[-0.01em]")}>Check your email</h1>
        <CardDescription id={`${id}-where`}>
          We sent a {length} digit code to {email ? <span className="font-medium wrap-anywhere text-ink">{email}</span> : "your email"}.
        </CardDescription>
      </CardHeader>

      <div className="grid justify-items-center gap-3">
        <InputOTP
          ref={input}
          maxLength={length}
          containerClassName="max-[360px]:gap-1.5"
          /* Digits only, also when a pasted code has spaces or a dash in it. */
          pattern="^[0-9]*$"
          pasteTransformer={(text) => text.replace(/\D/g, "")}
          inputMode="numeric"
          autoComplete="one-time-code"
          autoFocus={autoFocus}
          aria-label={`${length} digit code`}
          aria-invalid={!!error}
          aria-describedby={`${id}-where ${id}-status`}
          value={code}
          disabled={state !== "typing"}
          onChange={(value) => {
            setCode(value)
            if (value) setError("")
          }}
          onComplete={verify}
        >
          <InputOTPGroup>
            {slots.slice(0, half).map((i) => (
              <InputOTPSlot key={i} index={i} aria-invalid={!!error} />
            ))}
          </InputOTPGroup>
          {half < length && (
            <>
              <InputOTPSeparator className="max-[360px]:hidden" />
              <InputOTPGroup>
                {slots.slice(half).map((i) => (
                  <InputOTPSlot key={i} index={i} aria-invalid={!!error} />
                ))}
              </InputOTPGroup>
            </>
          )}
        </InputOTP>
        {/* The error is an alert already, so it stays out of the live text. */}
        <div id={`${id}-status`} className="flex min-h-5 items-center text-[13px] text-ink-2">
          <span aria-live="polite" className="flex items-center gap-2">
            {state === "checking" && (
              <>
                <Spinner aria-hidden className="size-3.5" />
                Checking
              </>
            )}
            {state === "done" && <span className="text-ok-ink">Code accepted</span>}
            {state === "typing" && sent && !error && "A new code is on its way. Use the newest one."}
          </span>
          {state === "typing" && <FieldError>{error}</FieldError>}
        </div>
      </div>

      {state !== "done" && (
        <div className="flex flex-wrap items-center justify-center gap-1">
          {onResend && (
            <Button variant="ghost" size="sm" disabled={left > 0 || sending || state === "checking"} onClick={resend}>
              {left > 0 ? (
                <span className="tabular-nums">Send again in {left}s</span>
              ) : sending ? (
                "Sending"
              ) : (
                "Send a new code"
              )}
            </Button>
          )}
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
