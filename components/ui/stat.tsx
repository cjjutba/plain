import * as React from "react"

import { ArrowDownRightIcon } from "@/components/icons/arrow-down-right"
import { ArrowRightIcon } from "@/components/icons/arrow-right"
import { ArrowUpRightIcon } from "@/components/icons/arrow-up-right"
import { cn } from "@/lib/utils"

/*
 * One number with its label and how it moved. Large numbers are in the
 * interface font with tabular figures, never in mono.
 */
function Stat({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="stat"
      className={cn("flex min-w-0 flex-col gap-1.5 text-[length:var(--fs-ui)]", className)}
      {...props}
    />
  )
}

function StatLabel({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="stat-label"
      className={cn("flex items-center gap-1.5 text-[13px] wrap-anywhere text-ink-2 [&_svg]:size-3.5 [&_svg]:text-ink-3", className)}
      {...props}
    />
  )
}

/*
 * A plain string or number rolls when it changes: each digit is a column of
 * 0 to 9 that slides to the new digit on the spring, the rightmost first,
 * like an odometer. Other characters ($, commas, %) stay put. It is all CSS,
 * so it works in a server component, and the first paint is still.
 */
function StatValue({ className, children, ...props }: React.ComponentProps<"p">) {
  const plain = typeof children === "string" || typeof children === "number" ? String(children) : null
  /* Hebrew and Arabic words fall apart when each letter has its own box, so those print as they are. */
  const text = plain !== null && !RIGHT_TO_LEFT.test(plain) ? plain : null

  return (
    <p
      data-slot="stat-value"
      className={cn("text-[28px] leading-none font-semibold tracking-[-0.03em] text-ink tabular-nums", className)}
      {...props}
    >
      {text === null ? (
        children
      ) : (
        <>
          <span className="sr-only">{text}</span>
          {/* A number reads left to right in every language, and these boxes would follow the page. */}
          <span aria-hidden dir="ltr" className="inline-flex select-none">
            {Array.from(text).map((char, i) => {
              /* Keyed from the right, so units stay units when the number grows. */
              const place = text.length - i
              const digit = char >= "0" && char <= "9" ? Number(char) : null
              return digit === null ? (
                <span key={`c${place}`}>{char}</span>
              ) : (
                <span key={`d${place}`} className="inline-block h-[1em] overflow-y-clip">
                  <span
                    className="flex flex-col transition-[translate] duration-(--motion-slow) ease-spring motion-reduce:transition-none"
                    style={{ translate: `0 ${-digit}em`, transitionDelay: `${(place - 1) * 30}ms` }}
                  >
                    {DIGITS.map((d) => (
                      <span key={d} className="h-[1em]">
                        {d}
                      </span>
                    ))}
                  </span>
                </span>
              )
            })}
          </span>
        </>
      )}
    </p>
  )
}

const RIGHT_TO_LEFT = /[\p{Script=Hebrew}\p{Script=Arabic}\p{Script=Syriac}\p{Script=Thaana}\p{Script=Nko}]/u

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]

/**
 * The change since last time. `trend` sets the arrow, and `good` says which
 * direction is good news: churn going down is green.
 */
function StatDelta({
  className,
  trend = "up",
  good,
  children,
  ...props
}: React.ComponentProps<"span"> & {
  trend?: "up" | "down" | "flat"
  good?: "up" | "down"
}) {
  const Icon = trend === "up" ? ArrowUpRightIcon : trend === "down" ? ArrowDownRightIcon : ArrowRightIcon
  const tone = trend === "flat" ? "flat" : trend === (good ?? "up") ? "ok" : "danger"

  return (
    <span
      data-slot="stat-delta"
      data-tone={tone}
      className={cn(
        "inline-flex items-center gap-0.5 text-[13px] font-medium tabular-nums data-[tone=danger]:text-danger-ink data-[tone=flat]:text-ink-2 data-[tone=ok]:text-ok-ink",
        className
      )}
      {...props}
    >
      <Icon aria-hidden className="size-3.5" />
      {children}
    </span>
  )
}

/** A line under the value: the delta and what it is compared with. */
function StatHint({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="stat-hint"
      className={cn("flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[13px] text-ink-2", className)}
      {...props}
    />
  )
}

export { Stat, StatDelta, StatHint, StatLabel, StatValue }
