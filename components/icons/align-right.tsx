import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "line", d: "M2 3.5h12" },
  { part: "middle", as: "line", d: "M7 8h7", stone: true },
  { part: "bottom", as: "line", d: "M4 12.5h10" },
]

/* The short lines pull away from the right edge, fall back and bounce off it. */
const motion: IconMotion = {
  middle: nudge(-1.6, 0),
  bottom: nudge(-1.12, 0, { delay: 60 }),
  top: nudge(-0.7, 0, { delay: 100 }),
}

function AlignRightIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AlignRightIcon }
