"use client"

import * as React from "react"
import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui"

import { CheckIcon } from "@/components/icons/check"
import { ChevronRightIcon } from "@/components/icons/chevron-right"
import { cn } from "@/lib/utils"

/* Shared by DropdownMenu, Select, ContextMenu and Menubar so every popup list
   looks and moves the same. It grows from its trigger (each Content sets the
   origin from Radix) and closes faster than it opens. transition-none keeps
   the duration on the animation only, or the origin itself would animate. */
const menuPanelClasses =
  "z-50 overflow-x-hidden overflow-y-auto rounded-xl border border-line bg-popover p-1 text-popover-foreground shadow-(--elev-pop) transition-none ease-plain data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=open]:duration-(--motion-base) data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-[0.98] data-[state=closed]:duration-(--motion-fast) motion-reduce:[--tw-enter-scale:1]! motion-reduce:[--tw-exit-scale:1]!"

/* A long name wraps, so it never runs past the edge of a phone. What stands beside it, such as a
   count, keeps its words whole: anywhere would let it shrink to a letter.
   focus:outline-hidden: in forced colours, where the grey is gone, the row pointed at gets an outline. */
const menuItemClasses =
  "relative flex min-h-8 cursor-default items-center gap-2 rounded-lg px-2 py-1 text-[length:var(--fs-ui)] text-ink outline-none select-none wrap-anywhere *:wrap-break-word focus:bg-hover focus:outline-hidden data-[disabled]:pointer-events-none data-[disabled]:opacity-45 data-[inset]:ps-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:text-ink-2 [&_svg:not([class*='size-'])]:size-4"

/* A list gives the focus back to its button once it has faded out. A row that opened a dialog has
   put the focus in a field of it by then. The dialog would take it back with the whole field
   selected, and the next key wipes what was typed. So the focus stays where it is. */
function keepFocusInDialog(event: Event) {
  if (document.activeElement?.parentElement?.closest("[role=dialog], [role=alertdialog]")) event.preventDefault()
}

function DropdownMenu(props: React.ComponentProps<typeof DropdownMenuPrimitive.Root>) {
  return <DropdownMenuPrimitive.Root data-slot="dropdown-menu" {...props} />
}

function DropdownMenuPortal(props: React.ComponentProps<typeof DropdownMenuPrimitive.Portal>) {
  return <DropdownMenuPrimitive.Portal data-slot="dropdown-menu-portal" {...props} />
}

function DropdownMenuTrigger(props: React.ComponentProps<typeof DropdownMenuPrimitive.Trigger>) {
  return <DropdownMenuPrimitive.Trigger data-slot="dropdown-menu-trigger" {...props} />
}

function DropdownMenuContent({
  className,
  align = "start",
  sideOffset = 6,
  onCloseAutoFocus,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Content>) {
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        data-slot="dropdown-menu-content"
        sideOffset={sideOffset}
        align={align}
        onCloseAutoFocus={(event) => {
          onCloseAutoFocus?.(event)
          keepFocusInDialog(event)
        }}
        className={cn(
          menuPanelClasses,
          "max-h-(--radix-dropdown-menu-content-available-height) max-w-(--radix-dropdown-menu-content-available-width) min-w-48 origin-(--radix-dropdown-menu-content-transform-origin)",
          className
        )}
        {...props}
      />
    </DropdownMenuPrimitive.Portal>
  )
}

function DropdownMenuGroup(props: React.ComponentProps<typeof DropdownMenuPrimitive.Group>) {
  return <DropdownMenuPrimitive.Group data-slot="dropdown-menu-group" {...props} />
}

/* With asChild, a link that calls its router stops the click, and Radix then takes the row for one that
   keeps the menu open. So the link's own onClick runs around the row, after the menu has heard the click. */
function DropdownMenuItem({
  className,
  inset,
  variant = "default",
  asChild,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Item> & {
  inset?: boolean
  /** "danger" is another name for destructive. */
  variant?: "default" | "destructive" | "danger"
}) {
  const child = asChild && React.isValidElement<{ onClick?: React.MouseEventHandler }>(children) ? children : undefined
  const follow = child?.props.onClick
  const item = (
    <DropdownMenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-inset={inset || undefined}
      data-variant={variant === "danger" ? "destructive" : variant}
      asChild={asChild}
      className={cn(
        menuItemClasses,
        "group/menu-item data-[variant=destructive]:text-danger-ink data-[variant=destructive]:focus:bg-danger/16 data-[variant=destructive]:[&_svg]:text-danger-ink",
        className
      )}
      {...props}
    >
      {child && follow ? React.cloneElement(child, { onClick: undefined }) : children}
    </DropdownMenuPrimitive.Item>
  )
  if (!follow) return item
  return (
    <div role="none" className="contents" onClick={follow}>
      {item}
    </div>
  )
}

function DropdownMenuCheckboxItem({
  className,
  children,
  inset,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.CheckboxItem> & { inset?: boolean }) {
  return (
    <DropdownMenuPrimitive.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      data-inset={inset || undefined}
      className={cn(menuItemClasses, "pe-8", className)}
      {...props}
    >
      <span className="pointer-events-none absolute end-2 flex items-center justify-center">
        <DropdownMenuPrimitive.ItemIndicator>
          <CheckIcon play="mount" className="text-ink!" />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.CheckboxItem>
  )
}

function DropdownMenuRadioGroup(props: React.ComponentProps<typeof DropdownMenuPrimitive.RadioGroup>) {
  return <DropdownMenuPrimitive.RadioGroup data-slot="dropdown-menu-radio-group" {...props} />
}

function DropdownMenuRadioItem({
  className,
  children,
  inset,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.RadioItem> & { inset?: boolean }) {
  return (
    <DropdownMenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      data-inset={inset || undefined}
      className={cn(menuItemClasses, "pe-8", className)}
      {...props}
    >
      <span className="pointer-events-none absolute end-2 flex items-center justify-center">
        <DropdownMenuPrimitive.ItemIndicator>
          <CheckIcon play="mount" className="text-ink!" />
        </DropdownMenuPrimitive.ItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.RadioItem>
  )
}

function DropdownMenuLabel({
  className,
  inset,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Label> & { inset?: boolean }) {
  return (
    <DropdownMenuPrimitive.Label
      data-slot="dropdown-menu-label"
      data-inset={inset || undefined}
      className={cn("px-2 pt-1.5 pb-1 text-[12px] font-medium wrap-anywhere text-ink-2 data-[inset]:ps-8", className)}
      {...props}
    />
  )
}

function DropdownMenuSeparator({
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Separator>) {
  return (
    <DropdownMenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      className={cn("-mx-1 my-1 h-px bg-line", className)}
      {...props}
    />
  )
}

function DropdownMenuShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="dropdown-menu-shortcut"
      className={cn("ms-auto shrink-0 ps-4 font-mono text-[11.5px] text-ink-2 [unicode-bidi:plaintext]", className)}
      {...props}
    />
  )
}

function DropdownMenuSub(props: React.ComponentProps<typeof DropdownMenuPrimitive.Sub>) {
  return <DropdownMenuPrimitive.Sub data-slot="dropdown-menu-sub" {...props} />
}

function DropdownMenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubTrigger> & { inset?: boolean }) {
  return (
    <DropdownMenuPrimitive.SubTrigger
      data-slot="dropdown-menu-sub-trigger"
      data-inset={inset || undefined}
      className={cn(menuItemClasses, "data-[state=open]:bg-hover", className)}
      {...props}
    >
      {children}
      <ChevronRightIcon className="ms-auto size-3.5! rtl:-scale-x-100" />
    </DropdownMenuPrimitive.SubTrigger>
  )
}

function DropdownMenuSubContent({
  className,
  sideOffset = 4,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubContent>) {
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.SubContent
        data-slot="dropdown-menu-sub-content"
        sideOffset={sideOffset}
        className={cn(
          menuPanelClasses,
          "max-h-(--radix-dropdown-menu-content-available-height) max-w-(--radix-dropdown-menu-content-available-width) min-w-40 origin-(--radix-dropdown-menu-content-transform-origin)",
          className
        )}
        {...props}
      />
    </DropdownMenuPrimitive.Portal>
  )
}

export {
  DropdownMenu,
  DropdownMenuPortal,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
  menuPanelClasses,
  menuItemClasses,
  keepFocusInDialog,
}
