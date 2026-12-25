import { Icon, turn, twist, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "arrow", as: "line", d: "M2.6 5.1C3.7 3 5.6 1.85 8 1.85c3.9 0 6.15 2.25 6.15 6.15S11.9 14.15 8 14.15c-3.4 0-5.55-1.7-6.05-4.75M2 1.9c.05 1.35.2 2.5.55 3.6 1.1.1 2.15 0 3.3-.35" },
  { part: "hands", as: "line", d: "M8 4.75v2.7c0 .5.2.85.6 1.1l1.65 1", stone: true },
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
