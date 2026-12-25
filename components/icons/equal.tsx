import { Icon, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "line", d: "M3 5.75h10" },
  { part: "low", as: "line", d: "M3 10.25h10", stone: true },
]

/* The two lines draw level. */
const motion: IconMotion = {
  top: stretch(0.6),
  low: stretch(0.6, "8px 8px", { delay: 60 }),
}

function EqualIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { EqualIcon }
