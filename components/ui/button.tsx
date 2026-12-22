import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"
import { Ripple } from "@/components/ui/ripple"

/*
 * Press: the button shrinks to --motion-press in 120ms and springs back on
 * release. will-change keeps it on its own layer all the time. Without it,
 * Chrome moves the button to a layer only while the press animates, draws
 * the label on that layer's pixel grid, and the text jumps by a device
 * pixel on press and again on release.
 */

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-1.5 rounded-pill border border-transparent font-medium whitespace-nowrap transition-[background-color,color,box-shadow,opacity,scale] duration-(--motion-base) ease-spring will-change-[scale] outline-none select-none active:scale-(--motion-press) active:duration-(--motion-fast) active:ease-plain focus-visible:ring-3 focus-visible:ring-brand/25 disabled:pointer-events-none disabled:opacity-45 aria-invalid:ring-3 aria-invalid:ring-danger/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/85",
        secondary:
          "bg-fill text-ink hover:bg-[color-mix(in_srgb,var(--fill),var(--ink)_6%)] aria-expanded:bg-[color-mix(in_srgb,var(--fill),var(--ink)_6%)]",
        outline:
          "border-line bg-surface text-ink shadow-card hover:bg-hover aria-expanded:bg-hover",
        ghost:
          "text-ink-2 hover:bg-hover hover:text-ink aria-expanded:bg-hover aria-expanded:text-ink",
        destructive:
          "border-line bg-surface text-danger shadow-card hover:border-danger/30 hover:bg-danger/8 focus-visible:ring-danger/20",
        link: "h-auto! rounded-sm px-0! text-brand underline-offset-4 hover:underline active:scale-100 will-change-auto",
      },
      size: {
        xs: "h-6 gap-1 px-2.5 text-[12px] [&_svg:not([class*='size-'])]:size-3.5",
        sm: "h-7 px-3 text-[13px] [&_svg:not([class*='size-'])]:size-3.5",
        default: "h-control px-3.5 text-[length:var(--fs-ui)] has-[>svg:first-child]:pl-3",
        md: "h-9 px-4 text-[14px] has-[>svg:first-child]:pl-3.5",
        lg: "h-10 px-5 text-[15px] has-[>svg:first-child]:pl-4",
        "icon-xs": "size-6 [&_svg:not([class*='size-'])]:size-3.5",
        "icon-sm": "size-7 [&_svg:not([class*='size-'])]:size-3.5",
        icon: "size-control",
        "icon-md": "size-9",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ripple = false,
  children,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
    /** A ring spreads from where the pointer went down. */
    ripple?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size }), ripple && "relative overflow-hidden", className)}
      {...props}
    >
      {ripple && <Ripple />}
      <Slot.Slottable>{children}</Slot.Slottable>
    </Comp>
  )
}

export { Button, buttonVariants }
