import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "edge", as: "line", d: "M1.5 14h13" },
  { part: "mark", as: "line", d: "M4 10.5h8M4 7h5", stone: true },
]

/* It moves to the bottom. */
const motion: IconMotion = {
  edge: settle(0.1),
  mark: nudge(0, 0.9),
}

function AlignBottomIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AlignBottomIcon }
