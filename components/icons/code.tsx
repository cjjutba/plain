import { Icon, nudge, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "line", d: "M5 11.6C4.23 10.06 3.14 8.86 1.6 8C3.14 7.14 4.23 5.94 5 4.4" },
  { part: "right", as: "line", d: "M11 4.4C11.77 5.94 12.86 7.14 14.4 8C12.86 8.86 11.77 10.06 11 11.6" },
  { part: "slash", as: "line", d: "M9.1 3.1c-.75 3.3-1.5 6.5-2.2 9.8", stone: true },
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
