import { Icon, turn, twist, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "arrow", as: "line", d: "M2.11 5.25A6.5 6.5 0 1 1 1.59 9.1M1.75 1.75V4.5c0 .5.25.75.75.75h2.75" },
  { part: "hands", as: "line", d: "M8 4.5V8l2.25 1.5", stone: true },
]

/* The hands run back a full turn as the arrow winds up, goes back with them and springs home. */
const motion: IconMotion = {
  arrow: twist(-22),
  hands: turn(-360, "8px 8px", { duration: 700 }),
}

function HistoryIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HistoryIcon }
