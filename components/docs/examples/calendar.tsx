"use client"

import { useState } from "react"
import { type DateRange } from "react-day-picker"

import { Calendar } from "@/components/ui/calendar"

export function StayRange() {
  // A fixed day keeps the server and the browser in agreement. Use new Date() in your app.
  const today = new Date(2026, 11, 22)
  const [range, setRange] = useState<DateRange | undefined>({
    from: new Date(2026, 11, 28),
    to: new Date(2027, 0, 3),
  })
  const short = new Intl.DateTimeFormat("en", { month: "short", day: "numeric" })
  const nights = range?.from && range.to ? Math.round((range.to.getTime() - range.from.getTime()) / 86400000) : 0

  return (
    <div className="grid justify-items-center gap-3">
      <Calendar
        mode="range"
        numberOfMonths={2}
        today={today}
        defaultMonth={today}
        selected={range}
        onSelect={setRange}
        className="rounded-xl border border-line bg-surface shadow-card"
      />
      <p className="text-[13px] text-ink-2">
        {range?.from && range.to
          ? `${short.format(range.from)} to ${short.format(range.to)}, ${nights} ${nights === 1 ? "night" : "nights"}`
          : "Pick a check-in day and a check-out day."}
      </p>
    </div>
  )
}

export function BookingDays() {
  const today = new Date(2026, 11, 22)
  const booked = [new Date(2026, 11, 29), new Date(2026, 11, 30)]
  const [day, setDay] = useState<Date | undefined>()
  const long = new Intl.DateTimeFormat("en", { weekday: "long", month: "long", day: "numeric" })

  return (
    <div className="grid justify-items-center gap-3">
      <Calendar
        mode="single"
        weekStartsOn={1}
        today={today}
        defaultMonth={today}
        disabled={[{ before: today }, { dayOfWeek: [0, 6] }, booked]}
        selected={day}
        onSelect={setDay}
        className="rounded-xl border border-line bg-surface shadow-card"
      />
      <p className="text-[13px] text-ink-2">
        {day ? `Booked for ${long.format(day)}.` : "Past days, weekends and Dec 29 and 30 are taken."}
      </p>
    </div>
  )
}

export function Birthday() {
  const [day, setDay] = useState<Date | undefined>(new Date(1994, 4, 17))
  const long = new Intl.DateTimeFormat("en", { dateStyle: "long" })

  return (
    <div className="grid justify-items-center gap-3">
      <Calendar
        mode="single"
        captionLayout="dropdown"
        startMonth={new Date(1920, 0)}
        endMonth={new Date(2026, 11)}
        today={new Date(2026, 11, 22)}
        defaultMonth={day}
        selected={day}
        onSelect={setDay}
        className="rounded-xl border border-line bg-surface shadow-card"
      />
      <p className="text-[13px] text-ink-2">{day ? `Born on ${long.format(day)}.` : "Pick your birthday."}</p>
    </div>
  )
}

export function PickSeveral() {
  const today = new Date(2026, 11, 22)
  const [days, setDays] = useState<Date[] | undefined>([new Date(2026, 11, 28)])
  const max = 3

  return (
    <div className="grid justify-items-center gap-2">
      <p className="text-[13.5px] font-medium text-ink">Interview days</p>
      <Calendar
        mode="multiple"
        max={max}
        today={today}
        defaultMonth={today}
        selected={days}
        onSelect={setDays}
        footer={`${days?.length ?? 0} of ${max} days chosen.`}
        className="rounded-xl border border-line bg-surface shadow-card"
      />
    </div>
  )
}
