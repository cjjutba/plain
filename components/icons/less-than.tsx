import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "mark", as: "line", d: "M12 3L4 7.55c-.4.25-.4.65 0 .9L12 13", stone: true },
]

/* It points back. */
const motion: IconMotion = {
  mark: nudge(-1.1, 0),
}

function LessThanIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LessThanIcon }
