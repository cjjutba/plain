import { Icon, jiggle, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shackle", as: "line", d: "M4.75 6.5V4.75a3.25 3.25 0 0 1 6.5 0V6.5" },
  { part: "body", as: "body", d: "M5 6.5h6c1.55 0 2.5 .95 2.5 2.5v3c0 1.55-.95 2.5-2.5 2.5h-6c-1.55 0-2.5-.95-2.5-2.5v-3c0-1.55 .95-2.5 2.5-2.5Z", low: true },
  { part: "mark", as: "line", d: "M8 6.5L6.75 9.25l2.5 1.5L8 14.5", cut: true, stone: true },
]

/* The lock breaks. */
const motion: IconMotion = {
  shackle: nudge(0, -0.7),
  body: settle(0.4),
  mark: jiggle(8, "8px 10.5px"),
}

function LockBrokenIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LockBrokenIcon }
