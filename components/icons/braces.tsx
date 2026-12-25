import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "line", d: "M6 2.5h-.5c-1.4 0-2 .7-2 2V6c0 1.3-.6 2-2 2 1.4 0 2 .7 2 2v1.5c0 1.3.6 2 2 2H6" },
  { part: "right", as: "line", d: "M10 2.5h.5c1.4 0 2 .7 2 2V6c0 1.3.6 2 2 2-1.4 0-2 .7-2 2v1.5c0 1.3-.6 2-2 2H10", stone: true },
]

/* The braces squeeze together and spring apart. */
const motion: IconMotion = {
  left: nudge(-0.9, 0),
  right: nudge(0.9, 0),
}

function BracesIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BracesIcon }
