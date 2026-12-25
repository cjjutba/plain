import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "comet", as: "body", d: "M9 10.75a3.75 3.75 0 1 1 -7.5 0a3.75 3.75 0 1 1 7.5 0Z", stone: true },
  { part: "tail", as: "line", d: "M7 5.75L11.25 1.5M9.6 7.5l4.9-4.9M10.25 9l2.5-2.5" },
  { part: "crater", as: "line", d: "M4.4 10h.1M6.1 11.75h.1", cut: true },
]

/* It streaks past. */
const motion: IconMotion = {
  comet: nudge(-0.8, 0.8),
  tail: nudge(-0.8, 0.8, { delay: 50 }),
  crater: nudge(-0.8, 0.8),
}

function CometIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CometIcon }
