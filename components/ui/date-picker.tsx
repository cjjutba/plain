"use client"

import * as React from "react"

import { CalendarIcon } from "@/components/icons/calendar"
import { cn } from "@/lib/utils"
import { Calendar } from "@/components/ui/calendar"
import { fieldClasses } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

const medium = new Intl.DateTimeFormat("en", { dateStyle: "medium" })

/* A field that opens a Calendar and closes once a day is picked. */
function DatePicker({
  className,
  value,
  defaultValue,
  onValueChange,
  placeholder = "Pick a date",
  format = (date) => medium.format(date),
  disabled,
  calendar,
  ...props
}: Omit<React.ComponentProps<"button">, "value" | "defaultValue"> & {
  value?: Date
  defaultValue?: Date
  onValueChange?: (date: Date | undefined) => void
  placeholder?: string
  /** How the picked day reads in the field. */
  format?: (date: Date) => string
  /** Passed on to Calendar: disabled days, a start month, a locale. */
  calendar?: Omit<React.ComponentProps<typeof Calendar>, "mode" | "selected" | "onSelect">
}) {
  const [open, setOpen] = React.useState(false)
  const [inner, setInner] = React.useState(defaultValue)
  const date = value ?? inner

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          data-slot="date-picker"
          data-placeholder={date ? undefined : ""}
          disabled={disabled}
          className={cn(
            fieldClasses,
            "flex h-(--control) w-[220px] items-center gap-2 px-3 text-left data-[placeholder]:text-ink-3 data-[state=open]:border-[color-mix(in_srgb,var(--line),var(--ink)_12%)]",
            className
          )}
          {...props}
        >
          <CalendarIcon aria-hidden className="size-4 shrink-0 text-ink-3" />
          <span className="truncate">{date ? format(date) : placeholder}</span>
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto p-0">
        <Calendar
          autoFocus
          defaultMonth={date}
          {...calendar}
          mode="single"
          selected={date}
          onSelect={(next: Date | undefined) => {
            if (value === undefined) setInner(next)
            onValueChange?.(next)
            setOpen(false)
          }}
        />
      </PopoverContent>
    </Popover>
  )
}

export { DatePicker }
