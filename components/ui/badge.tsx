import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex h-6 w-fit shrink-0 items-center justify-center gap-1.5 overflow-hidden rounded-full border border-transparent px-2.5 text-[12.5px] font-medium whitespace-nowrap transition-colors duration-(--motion-fast) ease-plain focus-ring [&>svg]:pointer-events-none [&>svg]:size-3.5",
  {
    variants: {
      variant: {
        default: "bg-fill text-ink-2 [a&]:hover:text-ink",
        solid: "bg-ink text-page",
        outline: "border-line text-ink-2 [a&]:hover:bg-hover",
        brand: "bg-brand/12 text-brand",
        ok: "bg-ok/12 text-ok-ink",
        warn: "bg-warn/14 text-warn-ink",
        danger: "bg-danger/10 text-danger-ink",
        /* Another name for danger, the one buttons use. */
        destructive: "bg-danger/10 text-danger-ink",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  dot,
  asChild = false,
  children,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & {
    asChild?: boolean
    /** Colour of a small leading dot, for labels. "current" uses the text colour. */
    dot?: string
  }) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), dot && "ps-2", className)}
      {...props}
    >
      {dot && (
        <span
          aria-hidden
          data-slot="badge-dot"
          className="size-[7px] shrink-0 rounded-full"
          style={{ background: dot === "current" ? "currentColor" : dot }}
        />
      )}
      <Slot.Slottable>{children}</Slot.Slottable>
    </Comp>
  )
}

export { Badge, badgeVariants }
