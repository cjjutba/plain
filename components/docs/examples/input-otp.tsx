"use client"

import { useState } from "react"
import { REGEXP_ONLY_DIGITS, REGEXP_ONLY_DIGITS_AND_CHARS } from "input-otp"

import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp"

export function CheckOnComplete() {
  const [code, setCode] = useState("")
  const [state, setState] = useState<"idle" | "wrong" | "right">("idle")
  const wrong = state === "wrong"

  return (
    <Field invalid={wrong} className="w-full max-w-sm items-center text-center">
      <FieldLabel htmlFor="otp-check">Verification code</FieldLabel>
      <InputOTP
        id="otp-check"
        maxLength={6}
        pattern={REGEXP_ONLY_DIGITS}
        value={code}
        onChange={(next) => {
          setCode(next)
          setState("idle")
        }}
        onComplete={(done) => setState(done === "482913" ? "right" : "wrong")}
        aria-invalid={wrong}
      >
        <InputOTPGroup>
          {[0, 1, 2, 3, 4, 5].map((index) => (
            <InputOTPSlot key={index} index={index} aria-invalid={wrong} />
          ))}
        </InputOTPGroup>
      </InputOTP>
      <FieldDescription>We sent a code to sam@acme.co. Try 482913.</FieldDescription>
      <FieldError>{wrong && "That code is not right. Check the message and try again."}</FieldError>
      {state === "right" && <p className="text-[13px] text-ok-ink">Code accepted.</p>}
    </Field>
  )
}

export function InviteCode() {
  const [code, setCode] = useState("")

  return (
    <Field className="w-full max-w-sm items-center text-center">
      <FieldLabel htmlFor="otp-invite">Invite code</FieldLabel>
      <InputOTP
        id="otp-invite"
        maxLength={6}
        inputMode="text"
        pattern={REGEXP_ONLY_DIGITS_AND_CHARS}
        pasteTransformer={(pasted) => pasted.replace(/[\s-]/g, "")}
        value={code}
        onChange={(next) => setCode(next.toUpperCase())}
      >
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>
      <FieldDescription>Paste AB3-9XK or type it. Dashes and spaces are dropped.</FieldDescription>
    </Field>
  )
}

export function Locked() {
  return (
    <Field disabled className="w-full max-w-sm items-center text-center">
      <FieldLabel htmlFor="otp-locked">Verification code</FieldLabel>
      <InputOTP id="otp-locked" maxLength={6} disabled>
        <InputOTPGroup>
          {[0, 1, 2, 3, 4, 5].map((index) => (
            <InputOTPSlot key={index} index={index} />
          ))}
        </InputOTPGroup>
      </InputOTP>
      <FieldDescription>Too many wrong codes. Try again in 30 minutes.</FieldDescription>
    </Field>
  )
}
