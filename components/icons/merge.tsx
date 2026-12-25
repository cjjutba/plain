import { Icon, nudge, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "arrow", as: "line", d: "M8 7.75V2" },
  { part: "arrow", as: "line", d: "M5 4.5L7.55 1.95Q8 1.34 8.45 1.95L11 4.5" },
  { part: "left", as: "line", d: "M2.75 14l4.3-4.25c.65-.65.95-1.2.95-2" },
  { part: "right", as: "line", d: "M13.25 14L10 10.75", stone: true },
]

/* Two ways become one. */
const motion: IconMotion = {
  arrow: nudge(0, -1.3, { delay: 60 }),
  left: shift(0.7, -0.7),
  right: shift(-0.9, -0.9),
}

function MergeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MergeIcon }
