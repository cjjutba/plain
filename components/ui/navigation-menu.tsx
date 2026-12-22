"use client"

import * as React from "react"
import { NavigationMenu as NavigationMenuPrimitive } from "radix-ui"

import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { cn } from "@/lib/utils"

/* Also the look of a plain link in the bar: pass it to NavigationMenuLink as className. */
const triggerClasses =
  "group/trigger inline-flex h-control flex-row items-center gap-1 rounded-pill px-3 py-0 text-[length:var(--fs-ui)] font-medium text-ink-2 transition-colors duration-(--motion-fast) ease-plain outline-none hover:bg-hover hover:text-ink focus-visible:ring-3 focus-visible:ring-brand/25 data-[active]:text-ink data-[state=open]:bg-hover data-[state=open]:text-ink"

/*
 * Site navigation with panels of links that open under the bar. One panel
 * is shared by every item, and it resizes as you move between them.
 */
function NavigationMenu({
  className,
  children,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Root>) {
  return (
    <NavigationMenuPrimitive.Root
      data-slot="navigation-menu"
      className={cn("relative z-10 flex max-w-max flex-1 items-center justify-center", className)}
      {...props}
    >
      {children}
      <div className="absolute top-full left-0 flex justify-center">
        <NavigationMenuPrimitive.Viewport
          data-slot="navigation-menu-viewport"
          className="relative mt-2 h-(--radix-navigation-menu-viewport-height) w-full origin-top overflow-hidden rounded-xl border border-line bg-popover text-popover-foreground shadow-pop transition-[width,height] duration-(--motion-base) ease-plain data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-[0.98] data-[state=closed]:duration-(--motion-fast) motion-reduce:transition-none motion-reduce:[--tw-enter-scale:1]! motion-reduce:[--tw-exit-scale:1]! sm:w-(--radix-navigation-menu-viewport-width)"
        />
      </div>
    </NavigationMenuPrimitive.Root>
  )
}

function NavigationMenuList({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.List>) {
  return (
    <NavigationMenuPrimitive.List
      data-slot="navigation-menu-list"
      className={cn("flex flex-1 list-none items-center justify-center gap-0.5", className)}
      {...props}
    />
  )
}

function NavigationMenuItem(props: React.ComponentProps<typeof NavigationMenuPrimitive.Item>) {
  return <NavigationMenuPrimitive.Item data-slot="navigation-menu-item" {...props} />
}

function NavigationMenuTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Trigger>) {
  return (
    <NavigationMenuPrimitive.Trigger
      data-slot="navigation-menu-trigger"
      className={cn(triggerClasses, className)}
      {...props}
    >
      {children}
      <ChevronDownIcon
        play="none"
        aria-hidden
        className="size-3.5 text-ink-3 transition-transform duration-(--motion-base) ease-plain group-data-[state=open]/trigger:rotate-180 motion-reduce:transition-none"
      />
    </NavigationMenuPrimitive.Trigger>
  )
}

function NavigationMenuContent({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Content>) {
  return (
    <NavigationMenuPrimitive.Content
      data-slot="navigation-menu-content"
      className={cn(
        "top-0 left-0 w-full p-2 text-[length:var(--fs-ui)] duration-(--motion-base) ease-plain data-[motion^=from-]:animate-in data-[motion^=from-]:fade-in-0 data-[motion^=to-]:animate-out data-[motion^=to-]:fade-out-0 data-[motion=from-end]:slide-in-from-right-8 data-[motion=from-start]:slide-in-from-left-8 data-[motion=to-end]:slide-out-to-right-8 data-[motion=to-start]:slide-out-to-left-8 motion-reduce:[--tw-enter-translate-x:0]! motion-reduce:[--tw-exit-translate-x:0]! sm:absolute sm:w-auto",
        className
      )}
      {...props}
    />
  )
}

/** A link in the bar, or a row inside a panel when you pass a title and text as children. */
function NavigationMenuLink({
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Link>) {
  return (
    <NavigationMenuPrimitive.Link
      data-slot="navigation-menu-link"
      className={cn(
        "flex flex-col gap-0.5 rounded-lg px-3 py-2 text-ink outline-none transition-colors duration-(--motion-fast) ease-plain hover:bg-hover focus-visible:bg-hover data-[active]:bg-hover [&_svg]:size-4 [&_svg]:text-ink-2",
        className
      )}
      {...props}
    />
  )
}

export {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  triggerClasses as navigationMenuTriggerClasses,
}
