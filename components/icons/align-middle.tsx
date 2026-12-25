import { Icon, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "edge", as: "line", d: "M1.5 2h13M1.5 14h13" },
  { part: "mark", as: "line", d: "M4 6.25h8M5.5 9.75h5", stone: true },
]

/* It moves to the middle. */
const motion: IconMotion = {
  edge: settle(0.1),
  mark: settle(0.6),
}

function AlignMiddleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AlignMiddleIcon }
