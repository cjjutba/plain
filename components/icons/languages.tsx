import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "one", as: "line", d: "M1.75 3.5h7M5.25 1.75V3.5M7.4 3.5c-.55 2.65-2.4 4.75-5.4 6M3.4 5.9c.75 1.4 1.75 2.4 3.1 3.1" },
  { part: "two", as: "line", d: "M8 14.25l3-7.25h.5l3 7.25M9 12h4.5", stone: true },
]

/* One script gives way to the other. */
const motion: IconMotion = {
  one: nudge(-0.6, -0.6),
  two: nudge(0.6, 0.6, { delay: 60 }),
}

function LanguagesIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LanguagesIcon }
