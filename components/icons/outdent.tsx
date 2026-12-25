import { Icon, nudge, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "lines", as: "line", d: "M2.5 3.5h11M8 6.5h5.5M8 9.5h5.5M2.5 12.5h11" },
  { part: "arrow", as: "line", d: "M4.75 10L3.2 8.45Q2.59 8 3.2 7.55L4.75 6", stone: true },
]

/* The arrow pulls the lines out. */
const motion: IconMotion = {
  lines: shift(-0.8, 0, { delay: 60 }),
  arrow: nudge(-1, 0),
}

function OutdentIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { OutdentIcon }
