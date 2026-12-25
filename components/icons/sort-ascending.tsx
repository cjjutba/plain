import { Icon, nudge, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "arrow", as: "line", d: "M4.25 13.5V3" },
  { part: "arrow", as: "line", d: "M1.75 5L3.8 2.95Q4.25 2.34 4.7 2.95L6.75 5" },
  { part: "lines", as: "line", d: "M9 4.5h1.5M9 8h3.25M9 11.5h5.5", stone: true },
]

/* The arrow points up and the lines grow. */
const motion: IconMotion = {
  arrow: nudge(0, -1.3),
  lines: stretch(0.6, "9px 8px", { delay: 60 }),
}

function SortAscendingIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SortAscendingIcon }
