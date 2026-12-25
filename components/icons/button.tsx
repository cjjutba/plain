import { Icon, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "button", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "rim", as: "line", d: "M12 8a4 4 0 1 1 -8 0a4 4 0 1 1 8 0Z", cut: true, lined: true },
  { part: "holes", as: "line", d: "M6.9 6.9h.1M9 6.9h.1M6.9 9.1h.1M9 9.1h.1", cut: true, stone: true },
]

/* It turns on its thread. */
const motion: IconMotion = {
  button: turn(90),
  rim: turn(90),
  holes: turn(90),
}

function ButtonIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ButtonIcon }
