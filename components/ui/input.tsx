import * as React from "react"

import { cn } from "@/lib/utils"

/* Shared by Input, Textarea and SelectTrigger so every field looks the same.
   Focus is an outline and an error is a border, so a field with both shows both. */
const fieldClasses =
  "w-full min-w-0 rounded-lg border border-line-field bg-field text-base text-ink transition-[border-color,box-shadow] duration-(--motion-fast) ease-plain placeholder:text-ink-3 hover:border-[color-mix(in_srgb,var(--line-field),var(--ink)_20%)] focus-ring-inset disabled:cursor-not-allowed disabled:bg-fill disabled:opacity-60 aria-invalid:border-danger aria-invalid:ring-3 aria-invalid:ring-danger/14 md:text-[length:var(--fs-ui)]"

/*
 * The same look for a box that holds an input and something beside it: an
 * icon, a button, chips. The box takes the border and the focus ring, and
 * the input inside it has none.
 */
const fieldWrapClasses =
  "flex w-full min-w-0 rounded-lg border border-line-field bg-field text-base text-ink transition-[border-color,box-shadow] duration-(--motion-fast) ease-plain hover:border-[color-mix(in_srgb,var(--line-field),var(--ink)_20%)] has-[input:focus-visible]:focus-outline-inset has-[input:disabled]:cursor-not-allowed has-[input:disabled]:bg-fill has-[input:disabled]:opacity-60 has-[input[aria-invalid=true]]:border-danger has-[input[aria-invalid=true]]:ring-3 has-[input[aria-invalid=true]]:ring-danger/14 md:text-[length:var(--fs-ui)]"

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
        "h-(--control) px-3 file:me-2 file:inline-flex file:h-[calc(var(--control)-2px)] file:items-center file:border-0 file:bg-transparent file:font-medium file:text-ink",
        className
      )}
      {...props}
    />
  )
}

export { Input, bareInputClasses, fieldClasses, fieldWrapClasses }
