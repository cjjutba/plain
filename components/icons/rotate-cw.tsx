import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "arrow", as: "line", d: "M13.89 5.25A6.5 6.5 0 1 0 14.41 9.1" },
  { part: "arrow", as: "line", d: "M14.25 1.75V4.5c0 .5-.25.75-.75.75h-2.75", joined: true, stone: true },
]

/* It turns once, clockwise. */
const motion: IconMotion = {
  arrow: turn(360),
}

function RotateCwIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RotateCwIcon }
