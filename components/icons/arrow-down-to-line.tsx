import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M2.5 14h11" },
  { part: "arrow", as: "line", d: "M8 1.5v9.25", stone: true },
  { part: "arrow", as: "line", d: "M11.25 7.75L8.45 10.55Q8 11.16 7.55 10.55L4.75 7.75", stone: true },
]

/* The arrow lands on the line, and the line gives. */
const motion: IconMotion = {
  line: settle(0.6, { delay: 210 }),
  arrow: nudge(0, 1.4),
}

function ArrowDownToLineIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ArrowDownToLineIcon }
