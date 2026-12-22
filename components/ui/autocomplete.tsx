"use client"

import * as React from "react"
import { Autocomplete as AutocompletePrimitive } from "@base-ui/react/autocomplete"

import { cn } from "@/lib/utils"
import { fieldClasses } from "@/components/ui/input"

/*
 * A text input that suggests as you type. The value is whatever was typed,
 * so a suggestion is a shortcut and never a requirement. To pick from a
 * fixed list, use Combobox. Built on Base UI.
 */
const Autocomplete = AutocompletePrimitive.Root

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
  children,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.Popup> &
  Pick<React.ComponentProps<typeof AutocompletePrimitive.Positioner>, "sideOffset" | "align" | "side">) {
  const { side, ...popup } = props

  return (
    <AutocompletePrimitive.Portal>
      <AutocompletePrimitive.Positioner sideOffset={sideOffset} align={align} side={side} className="z-50 outline-none">
        <AutocompletePrimitive.Popup
          data-slot="autocomplete-content"
          className={cn(
            "max-h-[min(20rem,var(--available-height))] w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) overflow-y-auto overscroll-contain rounded-xl border border-line bg-popover p-1 text-popover-foreground shadow-(--elev-pop) transition-[opacity,scale] duration-(--motion-base) ease-plain outline-none data-starting-style:scale-95 data-starting-style:opacity-0 data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-ending-style:duration-(--motion-fast) motion-reduce:data-starting-style:scale-100! motion-reduce:data-ending-style:scale-100!",
            className
          )}
          {...popup}
        >
          {children}
        </AutocompletePrimitive.Popup>
      </AutocompletePrimitive.Positioner>
    </AutocompletePrimitive.Portal>
  )
}

function AutocompleteList({
  className,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.List>) {
  return (
    <AutocompletePrimitive.List
      data-slot="autocomplete-list"
      className={cn("outline-none data-empty:hidden", className)}
      {...props}
    />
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
        "flex min-h-8 cursor-default items-center gap-2 rounded-lg px-2 py-1.5 text-[length:var(--fs-ui)] text-ink outline-none select-none data-disabled:pointer-events-none data-disabled:opacity-45 data-highlighted:bg-hover [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:text-ink-2 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    />
  )
}

function AutocompleteEmpty({
  className,
  ...props
}: React.ComponentProps<typeof AutocompletePrimitive.Empty>) {
  return (
    <AutocompletePrimitive.Empty
      data-slot="autocomplete-empty"
      className={cn("px-2 py-5 text-center text-[13.5px] text-ink-2 empty:hidden", className)}
      {...props}
    />
  )
}

export { Autocomplete, AutocompleteContent, AutocompleteEmpty, AutocompleteInput, AutocompleteItem, AutocompleteList }
