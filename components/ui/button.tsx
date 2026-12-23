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
 *
 * The three lists after transition go together: the scale springs over
 * --motion-base, and the colours take --motion-fast.
 */

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-transparent font-medium whitespace-nowrap transition-[scale,background-color,color,box-shadow,opacity] duration-[var(--motion-base),var(--motion-fast),var(--motion-fast),var(--motion-fast),var(--motion-fast)] ease-[var(--motion-spring),var(--motion-out),var(--motion-out),var(--motion-out),var(--motion-out)] will-change-[scale] select-none active:scale-(--motion-press) active:duration-(--motion-fast) active:ease-plain focus-ring disabled:pointer-events-none disabled:opacity-45 aria-disabled:opacity-45 aria-invalid:ring-3 aria-invalid:ring-danger/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/85",
        secondary:
          "bg-fill text-ink hover:bg-[color-mix(in_srgb,var(--fill),var(--ink)_6%)] aria-expanded:bg-[color-mix(in_srgb,var(--fill),var(--ink)_6%)]",
        outline:
          "border-line bg-surface text-ink shadow-(--elev-card) hover:bg-hover aria-expanded:bg-hover",
        ghost:
          "text-ink-2 hover:bg-hover hover:text-ink aria-expanded:bg-hover aria-expanded:text-ink",
        destructive:
          "border-line bg-surface text-danger-ink shadow-(--elev-card) hover:border-danger/30 hover:bg-danger/8",
        /* Another name for destructive, the one Badge and Alert use. */
        danger:
          "border-line bg-surface text-danger-ink shadow-(--elev-card) hover:border-danger/30 hover:bg-danger/8",
        link: "h-auto! rounded-sm px-0! text-brand underline-offset-4 hover:underline active:scale-100 will-change-auto",
      },
      size: {
        xs: "h-6 gap-1 px-2.5 text-[12px] [&_svg:not([class*='size-'])]:size-3.5",
        sm: "h-7 px-3 text-[13px] [&_svg:not([class*='size-'])]:size-3.5",
        default: "h-(--control) px-3.5 text-[length:var(--fs-ui)] has-[>svg:first-child]:ps-3",
        md: "h-9 px-4 text-[14px] has-[>svg:first-child]:ps-3.5",
        lg: "h-10 px-5 text-[15px] has-[>svg:first-child]:ps-4",
        "icon-xs": "size-6 [&_svg:not([class*='size-'])]:size-3.5",
        "icon-sm": "size-7 [&_svg:not([class*='size-'])]:size-3.5",
        icon: "size-(--control)",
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

/*
 * No type of its own, so inside a form it submits, like any <button>. Give it
 * type="button" for anything else.
 *
 * aria-disabled looks off but still takes the pointer and the focus, so a
 * Tooltip can say why. Your onClick runs too, so check for it there.
 */
function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ripple = false,
  disabled,
  children,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
    /** A ring spreads from where the pointer went down. */
    ripple?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"
  /* A link has no disabled of its own, so it is taken out of the tab order and its clicks are caught. */
  const off =
    asChild && disabled
      ? {
          "aria-disabled": true,
          tabIndex: -1,
          onClickCapture: (event: React.MouseEvent) => {
            event.preventDefault()
            event.stopPropagation()
          },
        }
      : { disabled }

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size }), ripple && "relative overflow-hidden", asChild && disabled && "pointer-events-none", className)}
      {...props}
      {...off}
    >
      {ripple && <Ripple />}
      <Slot.Slottable>{children}</Slot.Slottable>
    </Comp>
  )
}

export { Button, buttonVariants }
