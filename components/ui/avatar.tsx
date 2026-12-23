"use client"

import * as React from "react"
import { Avatar as AvatarPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

type AvatarSize = "xs" | "sm" | "default" | "lg"

const AvatarSizeContext = React.createContext<AvatarSize>("default")

/* Picked here and not with data-[size=…], so a size of your own in className wins. */
const boxSizes = { xs: "size-5", sm: "size-6", default: "size-8", lg: "size-10" }
const textSizes = { xs: "text-[9px]", sm: "text-[10px]", default: "text-[12px]", lg: "text-[14px]" }
const dotSizes = { xs: "size-1.5", sm: "size-2", default: "size-2.5", lg: "size-3" }

function Avatar({
  className,
  size = "default",
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Root> & {
  size?: AvatarSize
}) {
  return (
    <AvatarSizeContext.Provider value={size}>
      <AvatarPrimitive.Root
        data-slot="avatar"
        data-size={size}
        className={cn(
          "group/avatar relative flex shrink-0 rounded-full bg-fill select-none after:pointer-events-none after:absolute after:inset-0 after:rounded-full after:border after:border-ink/8",
          boxSizes[size],
          className
        )}
        {...props}
      />
    </AvatarSizeContext.Provider>
  )
}

function AvatarImage({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn(
        /* Radix swaps the initials for the image once it has loaded. It fades in over the grey of the Avatar, so nothing blinks. */
        "aspect-square size-full rounded-full object-cover animate-in fade-in-0 duration-(--motion-slow) ease-plain",
        className
      )}
      {...props}
    />
  )
}

function AvatarFallback({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
  const size = React.useContext(AvatarSizeContext)

  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "flex size-full items-center justify-center rounded-full bg-fill font-medium text-ink-2",
        textSizes[size],
        className
      )}
      {...props}
    />
  )
}

/** Presence dot in the bottom right corner. Colour it with a bg-* class. */
function AvatarBadge({ className, ...props }: React.ComponentProps<"span">) {
  const size = React.useContext(AvatarSizeContext)

  return (
    <span
      data-slot="avatar-badge"
      className={cn(
        "absolute end-0 bottom-0 z-10 rounded-full bg-ok ring-2 ring-[color:var(--avatar-ring,var(--page))]",
        dotSizes[size],
        className
      )}
      {...props}
    />
  )
}

/*
 * The ring is the colour behind the group. Card, the dialogs, Popover
 * and HoverCard set --avatar-ring for theirs. Anywhere else it is the page. The overlap stops
 * short of the second initial, so small avatars overlap less.
 */
function AvatarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group"
      className={cn(
        "flex -space-x-[var(--avatar-overlap,4px)] has-[>[data-size=sm]]:[--avatar-overlap:2px] has-[>[data-size=xs]]:[--avatar-overlap:2px] *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-[color:var(--avatar-ring,var(--page))]",
        className
      )}
      {...props}
    />
  )
}

function AvatarGroupCount({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="avatar-group-count"
      className={cn(
        "relative flex size-8 shrink-0 items-center justify-center rounded-full bg-fill text-[12px] font-medium text-ink-2 ring-2 ring-[color:var(--avatar-ring,var(--page))]",
        className
      )}
      {...props}
    />
  )
}

export { Avatar, AvatarImage, AvatarFallback, AvatarBadge, AvatarGroup, AvatarGroupCount }
