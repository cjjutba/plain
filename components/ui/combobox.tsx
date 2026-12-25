"use client"

import * as React from "react"
import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox"

import { CheckIcon } from "@/components/icons/check"
import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { XIcon } from "@/components/icons/x"
import { cn } from "@/lib/utils"
import { bareInputClasses, fieldWrapClasses } from "@/components/ui/input"
import { LongList, LongRows, useIsLong, useLongList, useLongRow } from "@/components/ui/long-list"
import { usePortalContainer } from "@/components/ui/portal-container"

/*
 * A select you can type into. It only accepts a value from the list. For
 * free text with suggestions, use Autocomplete. Built on Base UI, because
 * Radix has no combobox.
 */
const Combobox = function Combobox(props: ComboboxPrimitive.Root.Props<unknown, boolean | undefined>) {
  const long = useLongList(props)
  return (
    <LongList value={long.list}>
      <ComboboxPrimitive.Root
        {...props}
        {...long.props}
        onInputValueChange={(value, details) => {
          props.onInputValueChange?.(value, details)
          long.typed(details)
        }}
      />
    </LongList>
  )
} as typeof ComboboxPrimitive.Root

/* The popup list. The same panel and rows as DropdownMenu and Select. */
const popupClasses =
  "max-h-[min(20rem,var(--available-height))] w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) overflow-y-auto overscroll-contain rounded-xl border border-line bg-popover p-1 text-popover-foreground shadow-(--elev-pop) transition-[opacity,scale] duration-(--motion-base) ease-plain outline-none data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-ending-style:duration-(--motion-fast) motion-reduce:data-starting-style:scale-100! motion-reduce:data-ending-style:scale-100!"

const itemClasses =
  "relative flex min-h-8 cursor-default items-center gap-2 rounded-lg py-1.5 ps-2 pe-8 text-[length:var(--fs-ui)] text-ink outline-none select-none wrap-anywhere *:wrap-break-word data-disabled:pointer-events-none data-disabled:opacity-45 data-highlighted:bg-hover data-highlighted:outline-hidden [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"

function ComboboxInput({
  className,
  showClear = true,
  clearLabel = "Clear",
  openLabel = "Open list",
  ...props
}: React.ComponentProps<typeof ComboboxPrimitive.Input> & {
  /** Show a clear button while a value is selected. */
  showClear?: boolean
  /** What a screen reader hears on the clear button. */
  clearLabel?: string
  /** What a screen reader hears on the arrow. */
  openLabel?: string
}) {
  return (
    <ComboboxPrimitive.InputGroup
      data-slot="combobox-input-group"
      className={cn(fieldWrapClasses, "h-(--control) items-center pe-1", className)}
    >
      <ComboboxPrimitive.Input
        data-slot="combobox-input"
        className={cn(bareInputClasses, "h-full ps-3 pe-1")}
        {...props}
      />
      {showClear && (
        <ComboboxPrimitive.Clear
          data-slot="combobox-clear"
          aria-label={clearLabel}
          className="grid size-6 shrink-0 place-items-center rounded-md text-ink-3 hover:bg-hover hover:text-ink focus-ring"
        >
          <XIcon className="size-3.5" />
        </ComboboxPrimitive.Clear>
      )}
      <ComboboxPrimitive.Trigger
        data-slot="combobox-trigger"
        aria-label={openLabel}
        className="grid size-6 shrink-0 place-items-center rounded-md text-ink-3 hover:text-ink focus-ring"
      >
        <ChevronDownIcon className="size-4" />
      </ComboboxPrimitive.Trigger>
    </ComboboxPrimitive.InputGroup>
  )
}

function ComboboxContent({
  className,
  sideOffset = 6,
  align = "start",
  side,
  container,
  ref,
  children,
  ...props
}: React.ComponentProps<typeof ComboboxPrimitive.Popup> &
  Pick<React.ComponentProps<typeof ComboboxPrimitive.Positioner>, "sideOffset" | "align" | "side"> &
  /** Where the list is drawn. The end of the page, or inside the dialog it was opened from. */
  Pick<React.ComponentProps<typeof ComboboxPrimitive.Portal>, "container">) {
  const { inside, container: dialog, popupRef } = usePortalContainer(ref)

  return (
    /* contents: the wrapper takes no space, so it adds no gap to a dialog's layout. */
    <ComboboxPrimitive.Portal container={container === undefined ? dialog : container} className="contents">
      <ComboboxPrimitive.Positioner
        sideOffset={sideOffset}
        align={align}
        side={side}
        /* Fixed, so a dialog that scrolls does not cut the list off. */
        positionMethod={inside ? "fixed" : "absolute"}
        /* Scrolling the list in a Drawer does not drag the Drawer. */
        data-vaul-no-drag
        className="z-50 outline-none"
      >
        <ComboboxPrimitive.Popup
          ref={popupRef}
          data-slot="combobox-content"
          className={cn(popupClasses, className)}
          {...props}
        >
          {children}
        </ComboboxPrimitive.Popup>
      </ComboboxPrimitive.Positioner>
    </ComboboxPrimitive.Portal>
  )
}

function ComboboxList({
  className,
  children,
  ...props
}: React.ComponentProps<typeof ComboboxPrimitive.List>) {
  const long = useIsLong(children)
  const items = ComboboxPrimitive.useFilteredItems<unknown>()

  return (
    <ComboboxPrimitive.List
      data-slot="combobox-list"
      className={cn("outline-none data-empty:hidden", className)}
      {...props}
    >
      {long ? <LongRows items={items}>{children as React.ComponentProps<typeof LongRows>["children"]}</LongRows> : children}
    </ComboboxPrimitive.List>
  )
}

function ComboboxItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof ComboboxPrimitive.Item>) {
  return (
    <ComboboxPrimitive.Item data-slot="combobox-item" className={cn(itemClasses, className)} {...useLongRow()} {...props}>
      {children}
      <ComboboxPrimitive.ItemIndicator className="pointer-events-none absolute end-2 flex size-4 items-center justify-center">
        <CheckIcon play="mount" className="text-ink" />
      </ComboboxPrimitive.ItemIndicator>
    </ComboboxPrimitive.Item>
  )
}

/* The outer box stays on the page, empty, or a screen reader misses the
   message when it appears. Only the inner one takes up room. */
function ComboboxEmpty({
  className,
  children,
  ...props
}: React.ComponentProps<typeof ComboboxPrimitive.Empty>) {
  return (
    <ComboboxPrimitive.Empty data-slot="combobox-empty" {...props}>
      <div className={cn("px-2 py-5 text-center text-[13.5px] text-ink-2", className)}>{children}</div>
    </ComboboxPrimitive.Empty>
  )
}

function ComboboxGroup(props: React.ComponentProps<typeof ComboboxPrimitive.Group>) {
  return <ComboboxPrimitive.Group data-slot="combobox-group" {...props} />
}

function ComboboxLabel({
  className,
  ...props
}: React.ComponentProps<typeof ComboboxPrimitive.GroupLabel>) {
  return (
    <ComboboxPrimitive.GroupLabel
      data-slot="combobox-group-label"
      className={cn("px-2 pt-1.5 pb-1 text-[12px] font-medium wrap-anywhere text-ink-2", className)}
      {...props}
    />
  )
}

function ComboboxSeparator({
  className,
  ...props
}: React.ComponentProps<typeof ComboboxPrimitive.Separator>) {
  return (
    <ComboboxPrimitive.Separator
      data-slot="combobox-separator"
      className={cn("-mx-1 my-1 h-px bg-line", className)}
      {...props}
    />
  )
}

export {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxLabel,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxSeparator,
}
