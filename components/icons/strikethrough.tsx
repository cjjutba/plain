import { Icon, draw, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "letter", as: "line", d: "M11.75 4.75C11.2 3.35 9.95 2.6 8 2.6c-2.3 0-3.75 1-3.75 2.7M4.1 11.1c.5 1.5 1.85 2.3 3.9 2.3 2.4 0 3.9-1.05 3.9-2.85" },
  { part: "line", as: "line", d: "M2 8h12", stone: true },
]

/* The line is drawn through the letter again and pulls it along a little. */
const motion: IconMotion = {
  line: draw(13),
  letter: nudge(0.7, 0, { delay: 90 }),
}

function StrikethroughIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { StrikethroughIcon }
