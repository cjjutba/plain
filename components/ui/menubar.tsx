"use client"

import * as React from "react"
import { Menubar as MenubarPrimitive } from "radix-ui"

import { CheckIcon } from "@/components/icons/check"
import { ChevronRightIcon } from "@/components/icons/chevron-right"
import { cn } from "@/lib/utils"
import { menuItemClasses, menuPanelClasses } from "@/components/ui/dropdown-menu"

/*
 * A row of menus, as at the top of a desktop app: File, Edit, View. Once
 * one is open, moving along the bar opens the next. Same panel and rows as
 * DropdownMenu.
 */
function Menubar({ className, ...props }: React.ComponentProps<typeof MenubarPrimitive.Root>) {
  return (
    <MenubarPrimitive.Root
      data-slot="menubar"
      className={cn(
        "flex w-fit items-center gap-0.5 rounded-xl border border-line bg-surface p-1 text-[length:var(--fs-ui)] shadow-(--elev-card)",
        className
      )}
      {...props}
    />
  )
}

function MenubarMenu(props: React.ComponentProps<typeof MenubarPrimitive.Menu>) {
  return <MenubarPrimitive.Menu data-slot="menubar-menu" {...props} />
}

function MenubarTrigger({
  className,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Trigger>) {
  return (
    <MenubarPrimitive.Trigger
      data-slot="menubar-trigger"
      className={cn(
        "flex h-[calc(var(--control)-4px)] items-center rounded-lg px-2.5 font-medium text-ink-2 transition-colors duration-(--motion-fast) ease-plain focus-ring select-none hover:text-ink focus-visible:text-ink data-[disabled]:pointer-events-none data-[disabled]:opacity-45 data-[state=open]:bg-hover data-[state=open]:text-ink",
        className
      )}
      {...props}
    />
  )
}

function MenubarContent({
  className,
  align = "start",
  alignOffset = -4,
  sideOffset = 8,
  onFocusOutside,
  ref,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Content>) {
  const [box, setBox] = React.useState<HTMLDivElement | null>(null)
  React.useImperativeHandle(ref, () => box!, [box])

  /* A menu you come back to while it is still fading out opens again without a mount, so it would not get the focus. */
  React.useEffect(() => {
    if (!box) return
    const again = new MutationObserver(() => {
      if (box.dataset.state === "open" && !box.contains(document.activeElement)) box.focus({ preventScroll: true })
    })
    again.observe(box, { attributeFilter: ["data-state"] })
    return () => again.disconnect()
  }, [box])

  return (
    <MenubarPrimitive.Portal>
      <MenubarPrimitive.Content
        ref={setBox}
        data-slot="menubar-content"
        align={align}
        alignOffset={alignOffset}
        sideOffset={sideOffset}
        /* A menu that is fading out sees the focus go to the next one, and would close that too. */
        onFocusOutside={(event) => {
          onFocusOutside?.(event)
          if ((event.target as Element).closest("[data-slot=menubar-content]")) event.preventDefault()
        }}
        className={cn(menuPanelClasses, "max-h-(--radix-menubar-content-available-height) max-w-(--radix-menubar-content-available-width) min-w-48 origin-(--radix-menubar-content-transform-origin)", className)}
        {...props}
      />
    </MenubarPrimitive.Portal>
  )
}

function MenubarItem({
  className,
  inset,
  variant = "default",
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Item> & {
  inset?: boolean
  /** danger and destructive are the same red. */
  variant?: "default" | "danger" | "destructive"
}) {
  return (
    <MenubarPrimitive.Item
      data-slot="menubar-item"
      data-inset={inset || undefined}
      data-variant={variant === "danger" ? "destructive" : variant}
      className={cn(
        menuItemClasses,
        "data-[variant=destructive]:text-danger-ink data-[variant=destructive]:focus:bg-danger/16 data-[variant=destructive]:[&_svg]:text-danger-ink",
        className
      )}
      {...props}
    />
  )
}

function MenubarCheckboxItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.CheckboxItem>) {
  return (
    <MenubarPrimitive.CheckboxItem
      data-slot="menubar-checkbox-item"
      className={cn(menuItemClasses, "pe-8", className)}
      {...props}
    >
      <span className="pointer-events-none absolute end-2 flex items-center justify-center">
        <MenubarPrimitive.ItemIndicator>
          <CheckIcon play="mount" className="text-ink!" />
        </MenubarPrimitive.ItemIndicator>
      </span>
      {children}
    </MenubarPrimitive.CheckboxItem>
  )
}

function MenubarRadioGroup(props: React.ComponentProps<typeof MenubarPrimitive.RadioGroup>) {
  return <MenubarPrimitive.RadioGroup data-slot="menubar-radio-group" {...props} />
}

function MenubarRadioItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.RadioItem>) {
  return (
    <MenubarPrimitive.RadioItem
      data-slot="menubar-radio-item"
      className={cn(menuItemClasses, "pe-8", className)}
      {...props}
    >
      <span className="pointer-events-none absolute end-2 flex items-center justify-center">
        <MenubarPrimitive.ItemIndicator>
          <CheckIcon play="mount" className="text-ink!" />
        </MenubarPrimitive.ItemIndicator>
      </span>
      {children}
    </MenubarPrimitive.RadioItem>
  )
}

function MenubarLabel({ className, ...props }: React.ComponentProps<typeof MenubarPrimitive.Label>) {
  return (
    <MenubarPrimitive.Label
      data-slot="menubar-label"
      className={cn("px-2 pt-1.5 pb-1 text-[12px] font-medium wrap-anywhere text-ink-2", className)}
      {...props}
    />
  )
}

function MenubarSeparator({
  className,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Separator>) {
  return (
    <MenubarPrimitive.Separator
      data-slot="menubar-separator"
      className={cn("-mx-1 my-1 h-px bg-line", className)}
      {...props}
    />
  )
}

function MenubarShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="menubar-shortcut"
      className={cn("ms-auto shrink-0 ps-4 font-mono text-[11.5px] text-ink-2 [unicode-bidi:plaintext]", className)}
      {...props}
    />
  )
}

function MenubarSub(props: React.ComponentProps<typeof MenubarPrimitive.Sub>) {
  return <MenubarPrimitive.Sub data-slot="menubar-sub" {...props} />
}

function MenubarSubTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.SubTrigger>) {
  return (
    <MenubarPrimitive.SubTrigger
      data-slot="menubar-sub-trigger"
      className={cn(menuItemClasses, "data-[state=open]:bg-hover", className)}
      {...props}
    >
      {children}
      <ChevronRightIcon className="ms-auto size-3.5! rtl:-scale-x-100" />
    </MenubarPrimitive.SubTrigger>
  )
}

function MenubarSubContent({
  className,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.SubContent>) {
  return (
    <MenubarPrimitive.Portal>
      <MenubarPrimitive.SubContent
        data-slot="menubar-sub-content"
        className={cn(menuPanelClasses, "max-h-(--radix-menubar-content-available-height) max-w-(--radix-menubar-content-available-width) min-w-40 origin-(--radix-menubar-content-transform-origin)", className)}
        {...props}
      />
    </MenubarPrimitive.Portal>
  )
}

export {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
}
