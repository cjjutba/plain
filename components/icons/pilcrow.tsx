import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bowl", as: "body", d: "M8 2.5v6.25H6A3.1 3.1 0 0 1 6 2.5Z", joined: true, stone: true },
  { part: "stems", as: "line", d: "M8 8.75v4.75M11 2.5v11M8 2.5h5" },
]

/* It drops onto the line. */
const motion: IconMotion = {
  bowl: nudge(0, 1),
  stems: nudge(0, 1),
}

function PilcrowIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PilcrowIcon }
