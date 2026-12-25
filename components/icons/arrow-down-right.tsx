import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shaft", as: "line", d: "M4 4l7.6 7.6" },
  { part: "head", as: "line", d: "M12 5.5V11c0 .65-.35 1-1 1H5.5", stone: true },
]

/* It draws back, darts the way it points and springs home. */
const motion: IconMotion = {
  shaft: nudge(1.2, 1.2),
  head: nudge(1.5, 1.5),
}

function ArrowDownRightIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ArrowDownRightIcon }
