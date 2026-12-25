import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shaft", as: "line", d: "M8 14v-11.75" },
  { part: "head", as: "line", d: "M4 6L7.55 2.45Q8 1.84 8.45 2.45L12 6", stone: true },
]

/* It draws back, darts the way it points and springs home. */
const motion: IconMotion = {
  shaft: nudge(0, -1.6),
  head: nudge(0, -2),
}

function ArrowUpIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ArrowUpIcon }
