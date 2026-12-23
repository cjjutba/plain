"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { DatePicker } from "@/components/ui/date-picker"
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field"

const isPast = (day: Date) => day < new Date(new Date().setHours(0, 0, 0, 0))

export function RequiredDate() {
  const [date, setDate] = useState<Date | undefined>()
  const [error, setError] = useState("")

  return (
    <form
      /* The message below says what is missing, not the browser. */
      noValidate
      className="grid w-full max-w-xs gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        setError(date ? "" : "Pick a due date before you save.")
      }}
    >
      <Field invalid={Boolean(error)}>
        <FieldLabel htmlFor="task-due">Due date</FieldLabel>
        <DatePicker
          id="task-due"
          className="w-full"
          value={date}
          onValueChange={(next) => {
            setDate(next)
            setError("")
          }}
          calendar={{ disabled: isPast }}
          required
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "task-due-error" : undefined}
        />
        <FieldError id="task-due-error">{error}</FieldError>
      </Field>
      <Button type="submit" className="justify-self-start">
        Save task
      </Button>
    </form>
  )
}

export function WeekdayFormat() {
  const withWeekday = new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" })

  return (
    <div className="grid w-full max-w-xs gap-5">
      <Field>
        <FieldLabel htmlFor="ship-date">Ship date</FieldLabel>
        <DatePicker
          id="ship-date"
          className="w-full"
          defaultValue={new Date(2026, 11, 28)}
          format={(date) => withWeekday.format(date)}
        />
      </Field>
      <Field disabled>
        <FieldLabel htmlFor="release-date">Release date</FieldLabel>
        <DatePicker id="release-date" className="w-full" disabled defaultValue={new Date(2027, 0, 15)} />
        <FieldDescription>Set by the release manager.</FieldDescription>
      </Field>
    </div>
  )
}

export function SprintDates() {
  const [start, setStart] = useState<Date | undefined>()
  const [end, setEnd] = useState<Date | undefined>()

  return (
    <div className="grid w-full max-w-md gap-4 sm:grid-cols-2">
      <Field>
        <FieldLabel htmlFor="sprint-start">Sprint starts</FieldLabel>
        <DatePicker
          id="sprint-start"
          className="w-full"
          value={start}
          onValueChange={(next) => {
            setStart(next)
            if (next && end && end < next) setEnd(undefined)
          }}
        />
      </Field>
      <Field disabled={!start}>
        <FieldLabel htmlFor="sprint-end">Sprint ends</FieldLabel>
        <DatePicker
          id="sprint-end"
          className="w-full"
          value={end}
          onValueChange={setEnd}
          disabled={!start}
          placeholder={start ? "Pick an end" : "Pick a start first"}
          calendar={{ disabled: start ? { before: start } : undefined, defaultMonth: start }}
        />
      </Field>
    </div>
  )
}
