import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M2.1 12.9c.3-4.2 2.5-6.4 6.6-6.4h4.3" },
  { part: "head", as: "line", d: "M10 2.6C10.61 4.51 11.82 5.81 13.9 6.5C11.82 7.19 10.61 8.49 10 10.4", stone: true },
]

/* It draws back, pushes on to the next person and springs home. */
const motion: IconMotion = {
  line: nudge(1.2, 0),
  head: nudge(1.6, 0),
}

function ForwardIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ForwardIcon }
