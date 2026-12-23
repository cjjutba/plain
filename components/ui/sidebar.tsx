import * as React from "react"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

/*
 * The app sidebar. Canvas background, a hairline on the page side, and one
 * raised pill for the active item. Set `collapsed` for the 64px icon rail:
 * labels fade, counts turn into dots and group labels into short dividers.
 *
 * Icons hold still while it moves. An item is 12px from the edge and its icon
 * 12px into the item, which is also the middle of the rail, so collapsing
 * only pulls the right edge in over the labels. Keep that padding in step
 * with w-16, and don't centre anything on the rail.
 */
function Sidebar({
  className,
  collapsed = false,
  ...props
}: React.ComponentProps<"aside"> & {
  collapsed?: boolean
}) {
  return (
    <aside
      data-slot="sidebar"
      data-collapsed={collapsed}
      className={cn(
        "group/sidebar flex h-full w-[264px] shrink-0 flex-col border-e border-line bg-canvas text-[length:var(--fs-ui)] text-ink transition-[width] duration-(--motion-slow) ease-plain data-[collapsed=true]:w-16 motion-reduce:transition-none",
        className
      )}
      {...props}
    />
  )
}

function SidebarHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="sidebar-header" className={cn("flex flex-col gap-2 p-3", className)} {...props} />
  )
}

/** The scrolling middle. */
function SidebarContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-content"
      className={cn("flex min-h-0 flex-1 flex-col gap-5 overflow-x-hidden overflow-y-auto px-3 py-2", className)}
      {...props}
    />
  )
}

function SidebarFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-footer"
      className={cn("flex flex-col gap-2 border-t border-line p-3", className)}
      {...props}
    />
  )
}

function SidebarGroup({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sidebar-group" className={cn("flex flex-col gap-0.5", className)} {...props} />
}

function SidebarGroupLabel({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sidebar-group-label"
      className={cn(
        "relative flex h-7 items-center px-3 text-[12.5px] whitespace-nowrap text-ink-2 after:absolute after:top-1/2 after:start-2.5 after:h-px after:w-5 after:bg-line after:opacity-0 after:transition-opacity after:duration-(--motion-base) after:ease-plain group-data-[collapsed=true]/sidebar:after:opacity-100 group-data-[collapsed=true]/sidebar:after:delay-(--motion-fast) motion-reduce:after:transition-none",
        className
      )}
      {...props}
    >
      <span className="flex flex-1 items-center gap-2 transition-opacity duration-(--motion-base) ease-plain group-data-[collapsed=true]/sidebar:opacity-0 motion-reduce:transition-none">{children}</span>
    </div>
  )
}

function SidebarMenu({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul data-slot="sidebar-menu" className={cn("flex flex-col gap-0.5", className)} {...props} />
}

/* The count lies over the end of the button, so a button beside one keeps that room free and
   its label is cut before it. The rail shows a dot instead and needs no room. */
function SidebarMenuItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="sidebar-menu-item"
      className={cn(
        "relative group-data-[collapsed=false]/sidebar:has-[>[data-slot=sidebar-menu-badge]]:[&>:first-child]:pe-11",
        className
      )}
      {...props}
    />
  )
}

/**
 * One nav item. Put the icon or a small avatar first and wrap the label in a
 * span. On the rail everything but that first icon fades, and stays readable
 * to a screen reader.
 */
function SidebarMenuButton({
  className,
  isActive = false,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & {
  isActive?: boolean
  asChild?: boolean
}) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="sidebar-menu-button"
      data-active={isActive}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "flex h-(--nav) w-full min-w-10 items-center gap-2.5 overflow-hidden rounded-lg px-3 text-start text-ink/70 transition-[background-color,color,box-shadow] duration-(--motion-fast) ease-plain hover:bg-hover hover:text-ink focus-ring data-[active=true]:bg-raised data-[active=true]:font-medium data-[active=true]:text-ink data-[active=true]:shadow-(--elev-raised) [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:text-ink-2 [&_svg:not([class*='size-'])]:size-4 [&>span]:truncate has-[>[data-slot=avatar][data-size=sm]]:px-2",
        "[&>*]:transition-[opacity,rotate] [&>*]:duration-(--motion-base) [&>*]:ease-plain motion-reduce:[&>*]:transition-none group-data-[collapsed=true]/sidebar:[&>*:not(:first-child)]:opacity-0 group-data-[collapsed=true]/sidebar:[&>span:not([data-slot=avatar])]:opacity-0",
        className
      )}
      {...props}
    />
  )
}

/** The items under a parent item, indented to its label. Hidden on the rail. Their focus outline is drawn inside, because a Collapsible around them cuts at their edge. */
function SidebarMenuSub({ className, ...props }: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="sidebar-menu-sub"
      className={cn("flex flex-col gap-0.5 pt-0.5 ps-[26px] [&_[data-slot=sidebar-menu-button]]:focus-ring-inset group-data-[collapsed=true]/sidebar:hidden", className)}
      {...props}
    />
  )
}

/** A count at the end of an item. On the rail it fades and a dot shows on the icon. */
function SidebarMenuBadge({ className, children, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="sidebar-menu-badge"
      className={cn(
        "pointer-events-none absolute inset-x-0 top-0 flex h-(--nav) items-center justify-end px-3 font-mono text-[11.5px] text-ink-2 tabular-nums after:absolute after:top-1.5 after:start-[25px] after:size-1.5 after:rounded-full after:bg-brand after:opacity-0 after:transition-opacity after:duration-(--motion-base) after:ease-plain group-data-[collapsed=true]/sidebar:after:opacity-100 motion-reduce:after:transition-none",
        className
      )}
      {...props}
    >
      <span className="transition-opacity duration-(--motion-base) ease-plain group-data-[collapsed=true]/sidebar:opacity-0 motion-reduce:transition-none">
        {children}
      </span>
    </span>
  )
}

export {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
}
