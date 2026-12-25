import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shaft", as: "line", d: "M4 12l7.6-7.6" },
  { part: "head", as: "line", d: "M5.5 4H11c.65 0 1 .35 1 1v5.5", stone: true },
]

/* It draws back, darts out by the corner and springs home. */
const motion: IconMotion = {
  shaft: nudge(1.2, -1.2),
  head: nudge(1.5, -1.5),
}

function ArrowUpRightIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ArrowUpRightIcon }
