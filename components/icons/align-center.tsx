import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "line", d: "M2 3.5h12" },
  { part: "middle", as: "line", d: "M4.5 8h7", stone: true },
  { part: "bottom", as: "line", d: "M3 12.5h10" },
]

/* The short lines slide off the middle and spring back to it. */
const motion: IconMotion = {
  middle: nudge(1.6, 0),
  bottom: nudge(1.12, 0, { delay: 60 }),
  top: nudge(0.7, 0, { delay: 100 }),
}

function AlignCenterIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AlignCenterIcon }
