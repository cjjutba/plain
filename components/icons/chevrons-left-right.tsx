import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "line", d: "M5.25 4.5L2.4 7.55c-.3.3-.3.6 0 .9L5.25 11.5" },
  { part: "right", as: "line", d: "M10.75 4.5l2.85 3.05c.3.3.3.6 0 .9l-2.85 3.05", stone: true },
]

/* They move apart. */
const motion: IconMotion = {
  left: nudge(-1, 0),
  right: nudge(1, 0),
}

function ChevronsLeftRightIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ChevronsLeftRightIcon }
