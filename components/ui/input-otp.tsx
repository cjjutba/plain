"use client"

import * as React from "react"
import { OTPInput, OTPInputContext } from "input-otp"

import { cn } from "@/lib/utils"

/* One code typed across several boxes. Paste fills them all at once. */
function InputOTP({
  className,
  containerClassName,
  ...props
}: React.ComponentProps<typeof OTPInput> & {
  containerClassName?: string
}) {
  return (
    <OTPInput
      data-slot="input-otp"
      containerClassName={cn("flex items-center gap-2 has-disabled:opacity-60", containerClassName)}
      className={cn("disabled:cursor-not-allowed", className)}
      {...props}
    />
  )
}

function InputOTPGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="input-otp-group" className={cn("flex items-center gap-1.5", className)} {...props} />
}

function InputOTPSlot({
  index,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  index: number
}) {
  const context = React.useContext(OTPInputContext)
  const { char, hasFakeCaret, isActive } = context?.slots[index] ?? {}

  return (
    <div
      data-slot="input-otp-slot"
      data-active={isActive}
      className={cn(
        "relative flex h-10 w-9 items-center justify-center rounded-lg border border-line bg-field font-mono text-[16px] text-ink transition-[border-color,box-shadow] duration-(--motion-fast) ease-plain aria-invalid:border-danger/70 data-[active=true]:z-10 data-[active=true]:border-[color-mix(in_srgb,var(--brand)_55%,var(--line))] data-[active=true]:ring-3 data-[active=true]:ring-brand/16",
        className
      )}
      {...props}
    >
      {/* Each typed character pops in on the spring. */}
      {char && (
        <span key={char} className="animate-in fade-in-0 zoom-in-90 duration-(--motion-base) ease-spring motion-reduce:[--tw-enter-scale:1]!">
          {char}
        </span>
      )}
      {hasFakeCaret && (
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="h-4 w-px animate-caret-blink bg-ink motion-reduce:animate-none" />
        </span>
      )}
    </div>
  )
}

function InputOTPSeparator({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="separator"
      data-slot="input-otp-separator"
      className={cn("h-px w-2.5 shrink-0 bg-line-strong", className)}
      {...props}
    />
  )
}

export { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot }
