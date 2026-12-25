import { Icon, draw, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "letter", as: "line", d: "M11.5 4.9C11.1 3.3 9.8 2.5 8 2.5c-2.2 0-3.6 1.05-3.6 2.75 0 .4.05.7.2 1M4.25 11c.45 1.65 1.8 2.5 3.75 2.5 2.25 0 3.75-1.05 3.75-2.85 0-.35-.05-.65-.15-.9" },
  { part: "line", as: "line", d: "M1.5 8h13", stone: true },
]

/* The line is drawn through the letter again and pulls it along a little. */
const motion: IconMotion = {
  line: draw(),
  letter: nudge(0.7, 0, { delay: 90 }),
}

function StrikethroughIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { StrikethroughIcon }
