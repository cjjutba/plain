"use client"

import * as React from "react"
import { DayPicker } from "react-day-picker"

import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { ChevronLeftIcon } from "@/components/icons/chevron-left"
import { ChevronRightIcon } from "@/components/icons/chevron-right"
import { cn } from "@/lib/utils"

const navButton =
  "grid size-7 place-items-center rounded-lg text-ink-2 transition-colors duration-(--motion-fast) ease-plain outline-none hover:bg-hover hover:text-ink focus-visible:ring-3 focus-visible:ring-brand/25 disabled:pointer-events-none disabled:opacity-40"

/*
 * A month grid. mode="single" picks a day, mode="range" picks a start and
 * an end, mode="multiple" picks several. The selected day fills with the
 * accent, like a checked checkbox.
 */
function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  animate = true,
  ...props
}: React.ComponentProps<typeof DayPicker>) {
  return (
    <DayPicker
      data-slot="calendar"
      showOutsideDays={showOutsideDays}
      animate={animate}
      className={cn("w-fit p-3 text-[length:var(--fs-ui)] text-ink", className)}
      classNames={{
        /*
         * Changing month: the weeks slide 24px toward the month you moved to
         * and fade, and the caption crossfades. DayPicker adds these classes
         * one class at a time, so each gets a one-word name below and is styled from
         * here. An underscore would read as a space inside these selectors.
         */
        months: cn(
          "relative flex flex-col gap-5 sm:flex-row",
          "[&_.rdp-weeks-before-enter]:animate-in [&_.rdp-weeks-before-enter]:fade-in-0 [&_.rdp-weeks-before-enter]:fill-mode-[forwards] [&_.rdp-weeks-before-enter]:duration-(--motion-base) [&_.rdp-weeks-before-enter]:ease-plain [&_.rdp-weeks-before-enter]:slide-in-from-left-6",
          "[&_.rdp-weeks-before-exit]:animate-out [&_.rdp-weeks-before-exit]:fade-out-0 [&_.rdp-weeks-before-exit]:fill-mode-[forwards] [&_.rdp-weeks-before-exit]:duration-(--motion-base) [&_.rdp-weeks-before-exit]:ease-plain [&_.rdp-weeks-before-exit]:slide-out-to-left-6",
          "[&_.rdp-weeks-after-enter]:animate-in [&_.rdp-weeks-after-enter]:fade-in-0 [&_.rdp-weeks-after-enter]:fill-mode-[forwards] [&_.rdp-weeks-after-enter]:duration-(--motion-base) [&_.rdp-weeks-after-enter]:ease-plain [&_.rdp-weeks-after-enter]:slide-in-from-right-6",
          "[&_.rdp-weeks-after-exit]:animate-out [&_.rdp-weeks-after-exit]:fade-out-0 [&_.rdp-weeks-after-exit]:fill-mode-[forwards] [&_.rdp-weeks-after-exit]:duration-(--motion-base) [&_.rdp-weeks-after-exit]:ease-plain [&_.rdp-weeks-after-exit]:slide-out-to-right-6",
          "[&_.rdp-caption-before-enter]:animate-in [&_.rdp-caption-before-enter]:fade-in-0 [&_.rdp-caption-before-enter]:fill-mode-[forwards] [&_.rdp-caption-before-enter]:duration-(--motion-base) [&_.rdp-caption-before-enter]:ease-plain",
          "[&_.rdp-caption-before-exit]:animate-out [&_.rdp-caption-before-exit]:fade-out-0 [&_.rdp-caption-before-exit]:fill-mode-[forwards] [&_.rdp-caption-before-exit]:duration-(--motion-base) [&_.rdp-caption-before-exit]:ease-plain",
          "[&_.rdp-caption-after-enter]:animate-in [&_.rdp-caption-after-enter]:fade-in-0 [&_.rdp-caption-after-enter]:fill-mode-[forwards] [&_.rdp-caption-after-enter]:duration-(--motion-base) [&_.rdp-caption-after-enter]:ease-plain",
          "[&_.rdp-caption-after-exit]:animate-out [&_.rdp-caption-after-exit]:fade-out-0 [&_.rdp-caption-after-exit]:fill-mode-[forwards] [&_.rdp-caption-after-exit]:duration-(--motion-base) [&_.rdp-caption-after-exit]:ease-plain",
          "motion-reduce:[&_.rdp-weeks-before-enter]:[--tw-enter-translate-x:0]! motion-reduce:[&_.rdp-weeks-after-enter]:[--tw-enter-translate-x:0]! motion-reduce:[&_.rdp-weeks-before-exit]:[--tw-exit-translate-x:0]! motion-reduce:[&_.rdp-weeks-after-exit]:[--tw-exit-translate-x:0]!",
        ),
        month: "flex flex-col gap-3",
        month_caption: "flex h-7 items-center justify-center px-8",
        caption_label: "text-[13.5px] font-medium",
        nav: "absolute inset-x-0 top-0 flex items-center justify-between",
        button_previous: navButton,
        button_next: navButton,
        month_grid: "border-collapse",
        weekdays: "flex",
        weekday: "w-8 pb-1 text-[12px] font-normal text-ink-3",
        week: "mt-0.5 flex",
        day: "size-8 p-0 text-center",
        day_button:
          "inline-flex size-8 items-center justify-center rounded-lg text-[13.5px] tabular-nums transition-colors duration-(--motion-fast) ease-plain outline-none hover:bg-hover focus-visible:ring-3 focus-visible:ring-brand/25 disabled:pointer-events-none",
        today: "[&>button]:font-semibold [&>button]:underline [&>button]:decoration-ink-3 [&>button]:underline-offset-4",
        selected: "[&>button]:animate-in [&>button]:zoom-in-90 [&>button]:duration-(--motion-base) [&>button]:ease-spring motion-reduce:[&>button]:[--tw-enter-scale:1]! [&>button]:bg-brand [&>button]:text-brand-ink [&>button]:decoration-transparent [&>button]:hover:bg-brand",
        range_start: "rounded-l-lg bg-brand/12",
        range_end: "rounded-r-lg bg-brand/12",
        range_middle: "bg-brand/12 [&>button]:rounded-none [&>button]:bg-transparent [&>button]:text-ink [&>button]:hover:bg-transparent",
        outside: "text-ink-3",
        disabled: "opacity-40",
        hidden: "invisible",
        weeks_before_enter: "rdp-weeks-before-enter",
        weeks_before_exit: "rdp-weeks-before-exit",
        weeks_after_enter: "rdp-weeks-after-enter",
        weeks_after_exit: "rdp-weeks-after-exit",
        caption_before_enter: "rdp-caption-before-enter",
        caption_before_exit: "rdp-caption-before-exit",
        caption_after_enter: "rdp-caption-after-enter",
        caption_after_exit: "rdp-caption-after-exit",
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation, className: chevron }) => {
          const Icon = orientation === "left" ? ChevronLeftIcon : orientation === "right" ? ChevronRightIcon : ChevronDownIcon
          return <Icon className={cn("size-4", chevron)} />
        },
      }}
      {...props}
    />
  )
}

export { Calendar }
