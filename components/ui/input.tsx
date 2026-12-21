import * as React from "react"

import { cn } from "@/lib/utils"

/* Shared by Input, Textarea and SelectTrigger so every field looks the same. */
const fieldClasses =
  "w-full min-w-0 rounded-lg border border-line bg-field text-base text-ink transition-[border-color,box-shadow] outline-none placeholder:text-ink-3 hover:border-[color-mix(in_srgb,var(--line),var(--ink)_12%)] focus-visible:border-[color-mix(in_srgb,var(--brand)_55%,var(--line))] focus-visible:ring-3 focus-visible:ring-brand/16 disabled:cursor-not-allowed disabled:bg-fill disabled:opacity-60 aria-invalid:border-danger/70 aria-invalid:ring-3 aria-invalid:ring-danger/14 md:text-[length:var(--fs-ui)]"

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

export { Input, fieldClasses }
