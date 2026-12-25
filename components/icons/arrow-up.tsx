import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shaft", as: "line", d: "M8 13.5v-10.7" },
  { part: "head", as: "line", d: "M3.5 6.9C5.7 6.2 7.2 4.8 8 2.4C8.8 4.8 10.3 6.2 12.5 6.9", stone: true },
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
