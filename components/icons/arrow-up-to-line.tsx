import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M2.5 2h11" },
  { part: "arrow", as: "line", d: "M8 14.5V5.25", stone: true },
  { part: "arrow", as: "line", d: "M4.75 8.25L7.55 5.45Q8 4.84 8.45 5.45L11.25 8.25", stone: true },
]

/* The arrow pushes the line up. */
const motion: IconMotion = {
  line: settle(-0.6, { delay: 160 }),
  arrow: nudge(0, -1.4),
}

function ArrowUpToLineIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ArrowUpToLineIcon }
