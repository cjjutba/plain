import { Icon, nudge, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M14 2.5v11" },
  { part: "arrow", as: "line", d: "M1.5 8h9.25", stone: true },
  { part: "arrow", as: "line", d: "M7.75 4.75L10.55 7.55Q11.16 8 10.55 8.45L7.75 11.25", stone: true },
]

/* The arrow runs into the line, and the line gives. */
const motion: IconMotion = {
  line: shift(0.6, 0, { delay: 160 }),
  arrow: nudge(1.4, 0),
}

function ArrowRightToLineIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ArrowRightToLineIcon }
