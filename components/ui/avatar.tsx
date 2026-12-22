"use client"

import * as React from "react"
import { Avatar as AvatarPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

function Avatar({
  className,
  size = "default",
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Root> & {
  size?: "xs" | "sm" | "default" | "lg"
}) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      data-size={size}
      className={cn(
        "group/avatar relative flex size-8 shrink-0 rounded-full bg-fill select-none after:pointer-events-none after:absolute after:inset-0 after:rounded-full after:border after:border-ink/8 data-[size=lg]:size-10 data-[size=sm]:size-6 data-[size=xs]:size-5",
        className
      )}
      {...props}
    />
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
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "flex size-full items-center justify-center rounded-full bg-fill text-[12px] font-medium text-ink-2 group-data-[size=lg]/avatar:text-[14px] group-data-[size=sm]/avatar:text-[10px] group-data-[size=xs]/avatar:text-[9px]",
        className
      )}
      {...props}
    />
  )
}

/** Presence dot in the bottom right corner. Colour it with a bg-* class. */
function AvatarBadge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="avatar-badge"
      className={cn(
        "absolute end-0 bottom-0 z-10 size-2.5 rounded-full bg-ok ring-2 ring-[color:var(--avatar-ring,var(--page))] group-data-[size=lg]/avatar:size-3 group-data-[size=sm]/avatar:size-2 group-data-[size=xs]/avatar:size-1.5",
        className
      )}
      {...props}
    />
  )
}

/*
 * The ring is the colour behind the group. Card, Dialog, Sheet and Drawer set
 * --avatar-ring for theirs. Anywhere else it is the page. The overlap stops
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
