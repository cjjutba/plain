import * as React from "react"

import { cn } from "@/lib/utils"

/* Shared by Input, Textarea and SelectTrigger so every field looks the same. */
const fieldClasses =
  "w-full min-w-0 rounded-lg border border-line bg-field text-base text-ink transition-[border-color,box-shadow] duration-(--motion-fast) ease-plain outline-none placeholder:text-ink-3 hover:border-[color-mix(in_srgb,var(--line),var(--ink)_12%)] focus-visible:border-[color-mix(in_srgb,var(--brand)_55%,var(--line))] focus-visible:ring-3 focus-visible:ring-brand/16 disabled:cursor-not-allowed disabled:bg-fill disabled:opacity-60 aria-invalid:border-danger/70 aria-invalid:ring-3 aria-invalid:ring-danger/14 md:text-[length:var(--fs-ui)]"

/*
 * The same look for a box that holds an input and something beside it: an
 * icon, a button, chips. The box takes the border and the focus ring, and
 * the input inside it has none.
 */
const fieldWrapClasses =
  "flex w-full min-w-0 rounded-lg border border-line bg-field text-base text-ink transition-[border-color,box-shadow] duration-(--motion-fast) ease-plain hover:border-[color-mix(in_srgb,var(--line),var(--ink)_12%)] has-[input:focus-visible]:border-[color-mix(in_srgb,var(--brand)_55%,var(--line))] has-[input:focus-visible]:ring-3 has-[input:focus-visible]:ring-brand/16 has-[input:disabled]:cursor-not-allowed has-[input:disabled]:bg-fill has-[input:disabled]:opacity-60 has-[input[aria-invalid=true]]:border-danger/70 has-[input[aria-invalid=true]]:ring-3 has-[input[aria-invalid=true]]:ring-danger/14 md:text-[length:var(--fs-ui)]"

/* The input inside such a box. */
const bareInputClasses =
  "min-w-0 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-ink-3 disabled:cursor-not-allowed md:text-[length:var(--fs-ui)]"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        fieldClasses,
        "h-control px-3 file:mr-2 file:inline-flex file:h-6 file:border-0 file:bg-transparent file:font-medium file:text-ink",
        className
      )}
      {...props}
    />
  )
}

export { Input, bareInputClasses, fieldClasses, fieldWrapClasses }
