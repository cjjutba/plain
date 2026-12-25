import { Icon, settle, twist, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "arrow", as: "line", d: "M2.11 5.25A6.5 6.5 0 1 1 1.59 9.1M1.75 1.75V4.5c0 .5.25.75.75.75h2.75" },
  { part: "mark", as: "line", d: "M5.75 6.4l1-.7v4.6M9.9 5.7c.85 0 1.2.8 1.2 2.3s-.35 2.3-1.2 2.3S8.7 9.5 8.7 8s.35-2.3 1.2-2.3Z", stone: true },
]

/* It goes back. */
const motion: IconMotion = {
  arrow: twist(-22),
  mark: settle(0.3),
}

function TimeBackIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TimeBackIcon }
