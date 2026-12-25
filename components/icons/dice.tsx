import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "die", as: "body", d: "M5 2h6c1.86 0 3 1.14 3 3v6c0 1.86-1.14 3-3 3h-6c-1.86 0-3-1.14-3-3v-6c0-1.86 1.14-3 3-3Z", low: true },
  { part: "pips", as: "line", d: "M5.25 5.25h.1M10.75 5.25h.1M5.25 10.75h.1M10.75 10.75h.1", cut: true },
  { part: "middle", as: "dot", d: "M8.75 8a.75 .75 0 1 1 -1.5 0a.75 .75 0 1 1 1.5 0Z", cut: true, stone: true },
]

/* It rolls. */
const motion: IconMotion = {
  die: turn(90),
  pips: turn(90),
  middle: turn(90),
}

function DiceIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { DiceIcon }
