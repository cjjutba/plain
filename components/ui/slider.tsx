"use client"

import * as React from "react"
import { Slider as SliderPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

/*
 * One thumb per value: pass [20, 80] for a range. The thumb is what a screen
 * reader lands on, so with one thumb the name goes to it. With several, the
 * name is for the group and each thumb has its own from thumbLabels.
 */
function Slider({
  className,
  defaultValue,
  value,
  onValueChange,
  onKeyDown,
  min = 0,
  max = 100,
  thumbLabels,
  getValueText,
  "aria-label": label,
  "aria-labelledby": labelledBy,
  "aria-describedby": describedBy,
  ...props
}: React.ComponentProps<typeof SliderPrimitive.Root> & {
  /** A name for each thumb of a range. Without it they are Minimum and Maximum. */
  thumbLabels?: string[]
  /** What a screen reader says for a value, like "$500" for 500. */
  getValueText?: (value: number, index: number) => string
}) {
  const [inner, setInner] = React.useState(defaultValue ?? [min])
  const values = value ?? inner
  const single = values.length === 1

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      onValueChange={(next) => {
        setInner(next)
        onValueChange?.(next)
      }}
      /* Radix does not see a disabled fieldset around it, so the keys stop here and the pointer in the classes. */
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (/^(Arrow|Page|Home$|End$)/.test(event.key) && event.currentTarget.matches("fieldset:disabled *")) event.preventDefault()
      }}
      min={min}
      max={max}
      role={!single && (label || labelledBy) ? "group" : undefined}
      aria-label={single ? undefined : label}
      aria-labelledby={single ? undefined : labelledBy}
      className={cn(
        /* before: is a wider area to grab than the thin track. */
        "relative flex w-full touch-none items-center select-none before:absolute data-[disabled]:opacity-50 in-[fieldset:disabled]:pointer-events-none in-[fieldset:disabled]:opacity-50 data-[orientation=horizontal]:h-4 data-[orientation=horizontal]:before:inset-x-0 data-[orientation=horizontal]:before:-inset-y-2 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-32 data-[orientation=vertical]:w-4 data-[orientation=vertical]:flex-col data-[orientation=vertical]:before:-inset-x-2 data-[orientation=vertical]:before:inset-y-0",
        className
      )}
      {...props}
    >
      <SliderPrimitive.Track
        data-slot="slider-track"
        className="relative grow overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--ink)_12%,transparent)] data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5"
      >
        <SliderPrimitive.Range
          data-slot="slider-range"
          className="absolute bg-brand data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full"
        />
      </SliderPrimitive.Track>
      {values.map((at, i) => (
        <SliderPrimitive.Thumb
          key={i}
          data-slot="slider-thumb"
          /* Only what is set: an empty aria-label would take away the name Radix gives. */
          {...((thumbLabels?.[i] ?? (single && label)) && { "aria-label": thumbLabels?.[i] ?? label })}
          {...(single && labelledBy && !thumbLabels?.[i] && { "aria-labelledby": labelledBy })}
          aria-describedby={describedBy}
          aria-valuetext={getValueText?.(at, i)}
          className="block size-4 shrink-0 rounded-full border border-edge bg-white shadow-[0_1px_2px_rgb(0_0_0/0.18)] transition-[box-shadow,scale] duration-(--motion-base) ease-spring focus-ring active:scale-[1.15] active:duration-(--motion-fast) active:ease-plain motion-reduce:active:scale-100 hover:ring-4 hover:ring-brand/12 data-[disabled]:pointer-events-none"
        />
      ))}
    </SliderPrimitive.Root>
  )
}

export { Slider }
