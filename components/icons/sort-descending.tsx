import { Icon, nudge, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "arrow", as: "line", d: "M4.25 2.5V13" },
  { part: "arrow", as: "line", d: "M6.75 11L4.7 13.05Q4.25 13.66 3.8 13.05L1.75 11" },
  { part: "lines", as: "line", d: "M9 4.5h5.5M9 8h3.25M9 11.5h1.5", stone: true },
]

/* The arrow points down and the lines shrink. */
const motion: IconMotion = {
  arrow: nudge(0, 1.3),
  lines: stretch(0.6, "9px 8px", { delay: 60 }),
}

function SortDescendingIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SortDescendingIcon }
