import * as React from "react"

import { cn } from "@/lib/utils"

/*
 * A ring that turns while something loads. It takes the text colour and is
 * 16px unless a size class says otherwise. People who ask for less motion
 * get a slow pulse instead of the spin.
 */
function Spinner({
  className,
  label = "Loading",
  ...props
}: React.ComponentProps<"svg"> & {
  /** What screen readers announce. */
  label?: string
}) {
  return (
    <svg
      role="status"
      aria-label={label}
      data-slot="spinner"
      viewBox="0 0 16 16"
      fill="none"
      className={cn("size-4 shrink-0 animate-spin motion-reduce:animate-pulse", className)}
      {...props}
    >
      <circle cx="8" cy="8" r="6.25" stroke="currentColor" strokeWidth="1.75" opacity="0.22" />
      <circle
        cx="8"
        cy="8"
        r="6.25"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeDasharray="13 26.3"
      />
    </svg>
  )
}

export { Spinner }
