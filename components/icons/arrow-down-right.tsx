import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shaft", as: "line", d: "M4 4l7.6 7.6" },
  { part: "head", as: "line", d: "M12 5c-.5 2.3-.45 4.6 0 7-2.4-.45-4.7-.5-7 0", stone: true },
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
