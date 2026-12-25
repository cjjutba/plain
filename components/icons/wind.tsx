import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "top", as: "line", d: "M2.5 5.5h6.75a2 2 0 1 0-2-2" },
  { part: "middle", as: "line", d: "M1.5 8.25h11a2 2 0 1 1-2 2", stone: true },
  { part: "low", as: "line", d: "M3 11h3.75a1.75 1.75 0 1 1-1.75 1.75" },
]

/* The wind rushes past. */
const motion: IconMotion = {
  top: nudge(1.2, 0),
  middle: nudge(1.2, 0, { delay: 50 }),
  low: nudge(1.2, 0, { delay: 100 }),
}

function WindIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WindIcon }
