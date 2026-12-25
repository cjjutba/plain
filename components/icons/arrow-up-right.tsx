import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shaft", as: "line", d: "M4 12l7.6-7.6" },
  { part: "head", as: "line", d: "M5 4c2.3.5 4.6.45 7 0-.45 2.4-.5 4.7 0 7", stone: true },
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
