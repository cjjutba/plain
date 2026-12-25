import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "up", as: "line", d: "M5 13.25V3" },
  { part: "up", as: "line", d: "M2 5.5C3.47 5.03 4.47 4.1 5 2.5C5.53 4.1 6.53 5.03 8 5.5" },
  { part: "down", as: "line", d: "M11 2.75V13", stone: true },
  { part: "down", as: "line", d: "M14 10.5C12.53 10.97 11.53 11.9 11 13.5C10.47 11.9 9.47 10.97 8 10.5", stone: true },
]

/* One arrow darts up as the other darts down, a beat apart. */
const motion: IconMotion = {
  up: nudge(0, -1.3),
  down: nudge(0, 1.3, { delay: 60 }),
}

function ArrowUpDownIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ArrowUpDownIcon }
