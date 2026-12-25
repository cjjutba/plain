import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "line", d: "M2.5 3.4h11" },
  { part: "middle", as: "line", d: "M7 7.95h6.5", stone: true },
  { part: "bottom", as: "line", d: "M4.75 12.5h8.75" },
]

/* The short lines pull away from the right edge, fall back and bounce off it. */
const motion: IconMotion = {
  middle: nudge(-1.6, 0),
  bottom: nudge(-1.12, 0, { delay: 60 }),
}

function AlignRightIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AlignRightIcon }
