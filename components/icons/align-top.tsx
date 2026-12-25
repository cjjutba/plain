import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "edge", as: "line", d: "M1.5 2h13" },
  { part: "mark", as: "line", d: "M4 5.5h8M4 9h5", stone: true },
]

/* It moves to the top. */
const motion: IconMotion = {
  edge: settle(0.1),
  mark: nudge(0, -0.9),
}

function AlignTopIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AlignTopIcon }
