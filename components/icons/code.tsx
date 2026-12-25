import { Icon, nudge, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "line", d: "M4.75 11.25L1.95 8.45Q1.34 8 1.95 7.55L4.75 4.75" },
  { part: "right", as: "line", d: "M11.25 4.75L14.05 7.55Q14.66 8 14.05 8.45L11.25 11.25" },
  { part: "slash", as: "line", d: "M9.25 3l-2.5 10", stone: true },
]

/* The brackets part, the slash leans further over, and they spring back. */
const motion: IconMotion = {
  left: nudge(-0.8, 0),
  right: nudge(0.8, 0),
  slash: swing(13),
}

function CodeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CodeIcon }
