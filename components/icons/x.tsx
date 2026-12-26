import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cross", as: "line", d: "M4 4l8 8" },
  { part: "cross", as: "line", d: "M12 4l-8 8", joined: true, stone: true },
]

/* Half a turn that runs a little past and rocks back, which leaves a cross where it was. */
const motion: IconMotion = {
  cross: turn(180),
}

function XIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { XIcon }
