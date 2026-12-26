"use client"

import * as React from "react"

import { CalendarIcon } from "@/components/icons/calendar"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { fieldClasses } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

type CalendarProps = React.ComponentProps<typeof Calendar>

/* A date that is not one, such as new Date("soon"), is treated as no date. Intl throws on it. */
function real(date: Date | null | undefined) {
  return date && !Number.isNaN(date.getTime()) ? date : undefined
}

/* Kept, because making one takes far longer than using it and a table can have a field in every row. */
const formats = new Map<string, Intl.DateTimeFormat>()

/* The year and the zone the calendar shows. Thai and Persian would count the years another way. */
function written(date: Date, language = "en", timeZone?: string) {
  /* With the offset, for someone who travels while the page is open. */
  const key = `${language} ${timeZone} ${date.getTimezoneOffset()}`
  const format = formats.get(key) ?? new Intl.DateTimeFormat(language, { dateStyle: "medium", calendar: "gregory", timeZone })
  formats.set(key, format)
  return format.format(date)
}

/* What a form sends: the day as yyyy-mm-dd, on the calendar that was shown. */
function isoDay(date: Date, timeZone?: string) {
  if (timeZone) {
    const parts = new Intl.DateTimeFormat("en-US-u-ca-gregory", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(date)
    const part = (type: string) => parts.find((p) => p.type === type)?.value ?? ""
    return `${part("year").padStart(4, "0")}-${part("month")}-${part("day")}`
  }
  const pad = (n: number, length: number) => String(n).padStart(length, "0")
  return `${pad(date.getFullYear(), 4)}-${pad(date.getMonth() + 1, 2)}-${pad(date.getDate(), 2)}`
}

type DatePickerProps = Omit<React.ComponentProps<"button">, "value" | "defaultValue"> & {
  /** Passing this at all makes you hold the date. Undefined and null then mean no date. */
  value?: Date | null
  defaultValue?: Date | null
  onValueChange?: (date: Date | undefined) => void
  placeholder?: string
  /** A react-day-picker locale, for the field and the calendar. */
  locale?: CalendarProps["locale"]
  /** How the picked day reads in the field. */
  format?: (date: Date) => string
  /** The form field's name. It sends the day as yyyy-mm-dd, and an empty text when there is none. */
  name?: string
  /** The form is not sent without a date, and there is no Clear. */
  required?: boolean
  /** Shows Clear under the calendar while there is a date. */
  clearable?: boolean
  clearLabel?: string
  /** What a screen reader hears when the calendar opens. */
  calendarLabel?: string
  /** Passed on to Calendar: disabled days, a start month. */
  calendar?: Omit<CalendarProps, "mode" | "selected" | "onSelect" | "required">
}

/*
 * A field that opens a Calendar and closes once a day is picked. Picking the
 * same day again keeps it. Clear takes it away.
 */
function DatePicker(props: DatePickerProps) {
  const {
    className,
    value,
    defaultValue,
    onValueChange,
    placeholder = "Pick a date",
    locale,
    format,
    name,
    form,
    required = false,
    clearable = !required,
    clearLabel = "Clear",
    calendarLabel = "Pick a date",
    disabled,
    calendar,
    "aria-label": label,
    "aria-labelledby": labelledBy,
    ...rest
  } = props
  /* Asked of the props and not of the value, because an app that holds the date passes undefined for none. */
  const controlled = "value" in props
  const [open, setOpen] = React.useState(false)
  const [inner, setInner] = React.useState(defaultValue)
  const date = real(controlled ? value : inner)
  const language = locale ?? calendar?.locale
  const timeZone = calendar?.timeZone
  const text = date ? (format ? format(date) : written(date, language?.code, timeZone)) : placeholder

  const textId = React.useId()
  const field = React.useRef<HTMLSpanElement>(null)
  const trigger = () => field.current?.closest("button")

  /*
   * A <label> replaces what is inside a button as its name, so the date would
   * never be read. This names the button after both: "Due date Dec 24, 2026".
   */
  React.useEffect(() => {
    const button = trigger()
    if (!button || label || labelledBy) return
    const labels = Array.from(button.labels)
    labels.forEach((el, i) => {
      el.id ||= `${textId}-label-${i}`
    })
    if (labels.length) button.setAttribute("aria-labelledby", [...labels.map((el) => el.id), textId].join(" "))
    else button.removeAttribute("aria-labelledby")
  })

  /* A form reset goes back to the default, as it does for a native field. A date the app holds is the app's to reset. */
  const start = React.useRef(defaultValue)
  /* Written before the browser resets, because the save that resets a form can bring a new one. */
  React.useInsertionEffect(() => void (start.current = defaultValue))
  React.useEffect(() => {
    const owner = form ? document.getElementById(form) : trigger()?.form
    if (controlled || !owner) return
    /* Asked for after every listener, because the app can call the reset off. After a real click a microtask would run between two of them. */
    const reset = (event: Event) => setTimeout(() => event.defaultPrevented || setInner(start.current))
    owner.addEventListener("reset", reset)
    return () => owner.removeEventListener("reset", reset)
  }, [controlled, form])

  function pick(next: Date | undefined) {
    if (!controlled) setInner(next)
    onValueChange?.(next)
    setOpen(false)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          data-slot="date-picker"
          data-placeholder={date ? undefined : ""}
          disabled={disabled}
          aria-label={label && `${label}, ${text}`}
          aria-labelledby={labelledBy && `${labelledBy} ${textId}`}
          className={cn(
            fieldClasses,
            "flex h-(--control) w-[220px] items-center gap-2 px-3 text-start data-[placeholder]:text-ink-3 data-[state=open]:border-[color-mix(in_srgb,var(--line-field),var(--ink)_20%)]",
            className
          )}
          {...rest}
        >
          <CalendarIcon aria-hidden className="size-4 shrink-0 text-ink-3" />
          <span ref={field} id={textId} className="truncate">
            {text}
          </span>
        </button>
      </PopoverTrigger>
      {(name || required) && (
        <input
          /* A hidden input is never checked, so a required one is a real field that cannot be seen. */
          type={required ? "text" : "hidden"}
          name={name}
          form={form}
          value={date ? isoDay(date, timeZone) : ""}
          required={required}
          disabled={disabled}
          tabIndex={-1}
          aria-hidden
          onChange={() => {}}
          /* The browser moves here when the date is missing. The button is the part to use. */
          onFocus={() => trigger()?.focus()}
          className={cn(required && "pointer-events-none absolute size-px opacity-0")}
        />
      )}
      <PopoverContent
        align="start"
        aria-label={calendarLabel}
        className="w-auto p-0"
        onOpenAutoFocus={(event) => {
          /* The picked day, or today, so the arrow keys work at once. */
          const day = (event.currentTarget as HTMLElement).querySelector<HTMLElement>("[data-day] button[tabindex='0']")
          if (!day) return
          event.preventDefault()
          day.focus()
        }}
      >
        <Calendar
          {...calendar}
          defaultMonth={date ?? calendar?.defaultMonth}
          locale={language}
          mode="single"
          required
          selected={date}
          onSelect={pick}
        />
        {clearable && date && (
          <div className="flex justify-end border-t border-line p-2">
            <Button type="button" variant="ghost" size="sm" onClick={() => pick(undefined)}>
              {clearLabel}
            </Button>
          </div>
        )}
      </PopoverContent>
    </Popover>
  )
}

export { DatePicker }
