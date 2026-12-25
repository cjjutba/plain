import { Icon, nudge, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M2 2.5v11" },
  { part: "arrow", as: "line", d: "M14.5 8H5.25", stone: true },
  { part: "arrow", as: "line", d: "M8.25 11.25L5.45 8.45Q4.84 8 5.45 7.55L8.25 4.75", stone: true },
]

/* The arrow runs into the line, and the line gives. */
const motion: IconMotion = {
  line: shift(-0.6, 0, { delay: 160 }),
  arrow: nudge(-1.4, 0),
}

function ArrowLeftToLineIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ArrowLeftToLineIcon }
