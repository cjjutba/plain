"use client"

import * as React from "react"
import { Autocomplete as AutocompletePrimitive } from "@base-ui/react/autocomplete"

import { cn } from "@/lib/utils"
import { fieldClasses } from "@/components/ui/input"
import { LongList, LongRows, useIsLong, useLongList, useLongRow } from "@/components/ui/long-list"
import { usePortalContainer } from "@/components/ui/portal-container"

/*
 * A text input that suggests as you type. The value is whatever was typed,
 * so a suggestion is a shortcut and never a requirement. To pick from a
 * fixed list, use Combobox. Built on Base UI.
 */
const Autocomplete = function Autocomplete(props: AutocompletePrimitive.Root.Props<unknown>) {
  const long = useLongList(props)
  return (
    <LongList value={long.list}>
      <AutocompletePrimitive.Root
        {...props}
        {...long.props}
        onValueChange={(value, details) => {
          props.onValueChange?.(value, details)
          long.typed(details)
        }}
      />
    </LongList>
  )
} as typeof AutocompletePrimitive.Root

function AutocompleteInput({
  className,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.Input>) {
  return (
    <AutocompletePrimitive.Input
      data-slot="autocomplete-input"
      className={cn(fieldClasses, "h-(--control) px-3", className)}
      {...props}
    />
  )
}

function AutocompleteContent({
  className,
  sideOffset = 6,
  align = "start",
  side,
  container,
  ref,
  children,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.Popup> &
  Pick<React.ComponentProps<typeof AutocompletePrimitive.Positioner>, "sideOffset" | "align" | "side"> &
  /** Where the list is drawn. The end of the page, or inside the dialog it was opened from. */
  Pick<React.ComponentProps<typeof AutocompletePrimitive.Portal>, "container">) {
  const { inside, container: dialog, popupRef } = usePortalContainer(ref)

  return (
    /* contents: the wrapper takes no space, so it adds no gap to a dialog's layout. */
    <AutocompletePrimitive.Portal container={container === undefined ? dialog : container} className="contents">
      <AutocompletePrimitive.Positioner
        sideOffset={sideOffset}
        align={align}
        side={side}
        /* Fixed, so a dialog that scrolls does not cut the list off. */
        positionMethod={inside ? "fixed" : "absolute"}
        /* Scrolling the list in a Drawer does not drag the Drawer. */
        data-vaul-no-drag
        className="z-50 outline-none"
      >
        <AutocompletePrimitive.Popup
          ref={popupRef}
          data-slot="autocomplete-content"
          className={cn(
            "max-h-[min(20rem,var(--available-height))] w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) overflow-y-auto overscroll-contain rounded-xl border border-line bg-popover p-1 text-popover-foreground shadow-(--elev-pop) transition-[opacity,scale] duration-(--motion-base) ease-plain outline-none data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-ending-style:duration-(--motion-fast) motion-reduce:data-starting-style:scale-100! motion-reduce:data-ending-style:scale-100!",
            className
          )}
          {...props}
        >
          {children}
        </AutocompletePrimitive.Popup>
      </AutocompletePrimitive.Positioner>
    </AutocompletePrimitive.Portal>
  )
}

function AutocompleteList({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.List>) {
  const long = useIsLong(children)
  const items = AutocompletePrimitive.useFilteredItems<unknown>()

  return (
    <AutocompletePrimitive.List
      data-slot="autocomplete-list"
      className={cn("outline-none data-empty:hidden", className)}
      {...props}
    >
      {long ? <LongRows items={items}>{children as React.ComponentProps<typeof LongRows>["children"]}</LongRows> : children}
    </AutocompletePrimitive.List>
  )
}

function AutocompleteItem({
  className,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.Item>) {
  return (
    <AutocompletePrimitive.Item
      data-slot="autocomplete-item"
      className={cn(
        "flex min-h-8 cursor-default items-center gap-2 rounded-lg px-2 py-1.5 text-[length:var(--fs-ui)] text-ink outline-none select-none wrap-anywhere *:wrap-break-word data-disabled:pointer-events-none data-disabled:opacity-45 data-highlighted:bg-hover data-highlighted:outline-hidden [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:text-ink-2 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...useLongRow()}
      {...props}
    />
  )
}

/* The outer box stays on the page, empty, or a screen reader misses the
   message when it appears. Only the inner one takes up room. */
function AutocompleteEmpty({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.Empty>) {
  return (
    <AutocompletePrimitive.Empty data-slot="autocomplete-empty" {...props}>
      <div className={cn("px-2 py-5 text-center text-[13.5px] text-ink-2", className)}>{children}</div>
    </AutocompletePrimitive.Empty>
  )
}

export { Autocomplete, AutocompleteContent, AutocompleteEmpty, AutocompleteInput, AutocompleteItem, AutocompleteList }
