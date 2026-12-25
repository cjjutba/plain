import { Icon, nudge, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "lines", as: "line", d: "M2.5 3.5h11M8 6.5h5.5M8 9.5h5.5M2.5 12.5h11" },
  { part: "arrow", as: "line", d: "M3 6L4.55 7.55Q5.16 8 4.55 8.45L3 10", stone: true },
]

/* The arrow pushes the lines in. */
const motion: IconMotion = {
  lines: shift(0.8, 0, { delay: 60 }),
  arrow: nudge(1, 0),
}

function IndentIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { IndentIcon }
