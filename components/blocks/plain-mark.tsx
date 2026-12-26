import { cn } from "@/lib/utils"

/**
 * The logo, on a 32 grid: a soft shape that holds one stone. This is the only place it is drawn. A screen
 * takes your logo through its `logo` prop, and some show this one until you pass it. `small` has a wider gap, for 24 pixels and under.
 */
const MARK = {
  body: "M1.5 16C1.5 23.7 8.2 29.4 16.4 29.4C24.6 29.4 30.5 22.9 30.5 18.2C30.5 15.6 28.3 13.8 25.7 13.8C21.9 13.8 22.6 18.3 18.7 18.3C16 18.3 13.2 15.6 12.2 12.7C11.3 10.1 10.3 7.4 6.6 7.4C3 7.4 1.5 11.6 1.5 16Z",
  stone: "M20.5 13.9C23.7 13.9 26.9 11.1 26.9 7.9C26.9 4.8 24.1 2.6 21.1 2.6C18 2.6 14.8 5.2 14.8 8.4C14.8 11.4 17.5 13.9 20.5 13.9Z",
  small: {
    body: "M.5 16.4C.5 24.4 7.5 30.5 16.2 30.5C25 30.5 31.5 23.8 31.5 19C31.5 16.5 29.5 14.9 27.1 14.9C23.2 14.9 23 19.2 18.7 19.2C15.9 19.2 13 16.3 12 13.3C11 10.4 9.8 7.6 5.9 7.6C2.1 7.6 .5 12 .5 16.4Z",
    stone: "M21 13.6C24.4 13.6 27.8 10.7 27.8 7.3C27.8 4.1 24.8 1.7 21.6 1.7C18.3 1.7 14.9 4.4 14.9 7.8C14.9 11 17.8 13.6 21 13.6Z",
  },
}

type PlainMarkProps = {
  /** Turn it off over 24 pixels. */
  small?: boolean
  /** One colour, for a coloured background where the accent would not show. */
  mono?: boolean
  /** Its size, which is the size of the text without one, and its colour, which is the colour of the text. */
  className?: string
}

/** The mark alone. The body takes the colour of the text and the stone takes `--brand`. */
function PlainMark({ small = true, mono = false, className }: PlainMarkProps) {
  const { body, stone } = small ? MARK.small : MARK
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={cn("size-[1em] shrink-0 fill-current", className)}>
      <path d={body} />
      <path d={stone} className={cn(!mono && "fill-brand")} />
    </svg>
  )
}

/** The mark in one colour on a tile, for a place that holds an app icon. `className` sets its size and colours. */
function PlainTile({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("grid size-[1em] shrink-0 place-items-center rounded-[30%] bg-ink text-page", className)}>
      <PlainMark mono className="size-[74%]" />
    </span>
  )
}

export { MARK, PlainMark, PlainTile }
