import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "line", d: "M2.5 3.4h11" },
  { part: "middle", as: "line", d: "M2.5 7.95h6.5", stone: true },
  { part: "bottom", as: "line", d: "M2.5 12.5h8.75" },
]

/* The short lines pull away from the left edge, fall back and bounce off it. */
const motion: IconMotion = {
  middle: nudge(1.6, 0),
  bottom: nudge(1.12, 0, { delay: 60 }),
}

function AlignLeftIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AlignLeftIcon }
