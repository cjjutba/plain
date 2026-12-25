import { Icon, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M3 8h10", stone: true },
]

/* The line draws in to its middle and springs back out. */
const motion: IconMotion = {
  line: stretch(0.5),
}

function MinusIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MinusIcon }
