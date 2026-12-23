"use client"

import * as React from "react"
import { DayPicker, type ChevronProps } from "react-day-picker"

import { ChevronDownIcon } from "@/components/icons/chevron-down"
import { ChevronLeftIcon } from "@/components/icons/chevron-left"
import { ChevronRightIcon } from "@/components/icons/chevron-right"
import { cn } from "@/lib/utils"

const navButton =
  "grid size-7 place-items-center rounded-lg text-ink-2 transition-colors duration-(--motion-fast) ease-plain hover:bg-hover hover:text-ink focus-ring aria-disabled:pointer-events-none aria-disabled:opacity-40"

/* Out here, not inside Calendar. DayPicker works everything out again when these change. */
const calendarClasses = {
  /*
   * Changing month: the weeks slide 24px toward the month you moved to
   * and fade, and the caption crossfades. DayPicker adds these classes
   * one class at a time, so each gets a one-word name below and is styled from
   * here. An underscore would read as a space inside these selectors.
   */
  months: cn(
    "relative flex flex-col gap-5 sm:flex-row",
    "[&_.rdp-weeks-before-enter]:animate-in [&_.rdp-weeks-before-enter]:fade-in-0 [&_.rdp-weeks-before-enter]:fill-mode-[forwards] [&_.rdp-weeks-before-enter]:duration-(--motion-base) [&_.rdp-weeks-before-enter]:ease-plain [&_.rdp-weeks-before-enter]:slide-in-from-start-6",
    "[&_.rdp-weeks-before-exit]:animate-out [&_.rdp-weeks-before-exit]:fade-out-0 [&_.rdp-weeks-before-exit]:fill-mode-[forwards] [&_.rdp-weeks-before-exit]:duration-(--motion-base) [&_.rdp-weeks-before-exit]:ease-plain [&_.rdp-weeks-before-exit]:slide-out-to-start-6",
    "[&_.rdp-weeks-after-enter]:animate-in [&_.rdp-weeks-after-enter]:fade-in-0 [&_.rdp-weeks-after-enter]:fill-mode-[forwards] [&_.rdp-weeks-after-enter]:duration-(--motion-base) [&_.rdp-weeks-after-enter]:ease-plain [&_.rdp-weeks-after-enter]:slide-in-from-end-6",
    "[&_.rdp-weeks-after-exit]:animate-out [&_.rdp-weeks-after-exit]:fade-out-0 [&_.rdp-weeks-after-exit]:fill-mode-[forwards] [&_.rdp-weeks-after-exit]:duration-(--motion-base) [&_.rdp-weeks-after-exit]:ease-plain [&_.rdp-weeks-after-exit]:slide-out-to-end-6",
    "[&_.rdp-caption-before-enter]:animate-in [&_.rdp-caption-before-enter]:fade-in-0 [&_.rdp-caption-before-enter]:fill-mode-[forwards] [&_.rdp-caption-before-enter]:duration-(--motion-base) [&_.rdp-caption-before-enter]:ease-plain",
    "[&_.rdp-caption-before-exit]:animate-out [&_.rdp-caption-before-exit]:fade-out-0 [&_.rdp-caption-before-exit]:fill-mode-[forwards] [&_.rdp-caption-before-exit]:duration-(--motion-base) [&_.rdp-caption-before-exit]:ease-plain",
    "[&_.rdp-caption-after-enter]:animate-in [&_.rdp-caption-after-enter]:fade-in-0 [&_.rdp-caption-after-enter]:fill-mode-[forwards] [&_.rdp-caption-after-enter]:duration-(--motion-base) [&_.rdp-caption-after-enter]:ease-plain",
    "[&_.rdp-caption-after-exit]:animate-out [&_.rdp-caption-after-exit]:fade-out-0 [&_.rdp-caption-after-exit]:fill-mode-[forwards] [&_.rdp-caption-after-exit]:duration-(--motion-base) [&_.rdp-caption-after-exit]:ease-plain",
    "motion-reduce:[&_.rdp-weeks-before-enter]:[--tw-enter-translate-x:0]! motion-reduce:[&_.rdp-weeks-after-enter]:[--tw-enter-translate-x:0]! motion-reduce:[&_.rdp-weeks-before-exit]:[--tw-exit-translate-x:0]! motion-reduce:[&_.rdp-weeks-after-exit]:[--tw-exit-translate-x:0]!",
  ),
  /* navLayout="around" and "after" put the arrows in here instead of in nav. */
  month:
    "flex flex-col gap-3 has-[>button]:relative has-[>nav]:relative [&>button]:absolute [&>button]:top-0 [&>button]:z-10 [&>button]:not-first:end-0 [&>button]:first:start-0",
  month_caption: "flex h-7 items-center justify-center px-8",
  /* captionLayout="dropdown": a see-through select lies over the label it changes. */
  dropdowns: "flex items-center justify-center gap-1 text-[13.5px] font-medium",
  dropdown_root:
    "relative inline-flex h-7 items-center rounded-lg px-1 transition-colors duration-(--motion-fast) ease-plain hover:bg-hover has-[select:focus-visible]:focus-outline has-[select:disabled]:pointer-events-none has-[select:disabled]:opacity-45",
  dropdown: "absolute inset-0 w-full cursor-pointer appearance-none bg-popover text-ink opacity-0",
  caption_label: "inline-flex items-center gap-0.5 text-[13.5px] font-medium whitespace-nowrap [&_svg]:size-3.5 [&_svg]:text-ink-2",
  /* Only its two buttons take the mouse, so the month and year between them can be used. */
  nav: "pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between *:pointer-events-auto rtl:[&_svg]:-scale-x-100",
  button_previous: navButton,
  button_next: navButton,
  month_grid: "border-collapse",
  weekdays: "flex",
  weekday: "w-8 pb-1 text-[12px] font-normal text-ink-2",
  week_number_header: "w-8 pb-1 text-[12px] font-normal text-ink-2",
  week_number: "flex size-8 items-center justify-center text-[12px] font-normal tabular-nums text-ink-3",
  week: "mt-0.5 flex",
  day: "size-8 p-0 text-center",
  day_button:
    "inline-flex size-8 items-center justify-center rounded-lg text-[13.5px] tabular-nums transition-colors duration-(--motion-fast) ease-plain hover:bg-hover focus-ring disabled:pointer-events-none aria-disabled:pointer-events-none",
  today: "[&>button]:font-semibold [&>button]:underline [&>button]:decoration-ink-3 [&>button]:underline-offset-4",
  selected: "[&>button]:animate-in [&>button]:zoom-in-90 [&>button]:duration-(--motion-base) [&>button]:ease-spring motion-reduce:[&>button]:[--tw-enter-scale:1]! [&>button]:bg-brand [&>button]:text-brand-ink [&>button]:decoration-transparent [&>button]:hover:bg-brand",
  range_start: "rounded-s-lg bg-brand/12",
  range_end: "rounded-e-lg bg-brand/12",
  range_middle: "bg-brand/12 [&>button]:rounded-none [&>button]:bg-transparent [&>button]:text-ink [&>button]:hover:bg-transparent",
  outside: "text-ink-3 not-aria-selected:[&>button]:hover:text-ink-2",
  disabled: "opacity-40",
  hidden: "invisible",
  footer: "pt-3 text-[12.5px] text-ink-2",
  weeks_before_enter: "rdp-weeks-before-enter",
  weeks_before_exit: "rdp-weeks-before-exit",
  weeks_after_enter: "rdp-weeks-after-enter",
  weeks_after_exit: "rdp-weeks-after-exit",
  caption_before_enter: "rdp-caption-before-enter",
  caption_before_exit: "rdp-caption-before-exit",
  caption_after_enter: "rdp-caption-after-enter",
  caption_after_exit: "rdp-caption-after-exit",
}

function CalendarChevron({ orientation, className }: ChevronProps) {
  const Icon = orientation === "left" ? ChevronLeftIcon : orientation === "right" ? ChevronRightIcon : ChevronDownIcon
  return <Icon className={cn("size-4", className)} />
}

const calendarComponents = { Chevron: CalendarChevron }

/*
 * A month grid. mode="single" picks a day, mode="range" picks a start and
 * an end, mode="multiple" picks several. The selected day fills with the
 * accent, like a checked checkbox. Your own `classNames` and `components`
 * replace only the parts they name.
 */
function Calendar({
  className,
  classNames,
  components,
  showOutsideDays = true,
  animate = true,
  ...props
}: React.ComponentProps<typeof DayPicker>) {
  const classes = React.useMemo(() => (classNames ? { ...calendarClasses, ...classNames } : calendarClasses), [classNames])
  const parts = React.useMemo(() => (components ? { ...calendarComponents, ...components } : calendarComponents), [components])

  return (
    <DayPicker
      data-slot="calendar"
      showOutsideDays={showOutsideDays}
      animate={animate}
      className={cn("w-fit p-3 text-[length:var(--fs-ui)] text-ink", className)}
      classNames={classes}
      components={parts}
      {...props}
    />
  )
}

export { Calendar }
