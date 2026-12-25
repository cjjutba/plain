import { Icon, settle, twist, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "arrow", as: "line", d: "M13.89 5.25A6.5 6.5 0 1 0 14.41 9.1M14.25 1.75V4.5c0 .5-.25.75-.75.75h-2.75" },
  { part: "mark", as: "line", d: "M4.9 6.4l1-.7v4.6M9.05 5.7c.85 0 1.2.8 1.2 2.3s-.35 2.3-1.2 2.3-1.2-.8-1.2-2.3.35-2.3 1.2-2.3Z", stone: true },
]

/* It goes ahead. */
const motion: IconMotion = {
  arrow: twist(22),
  mark: settle(0.3),
}

function TimeForwardIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TimeForwardIcon }
