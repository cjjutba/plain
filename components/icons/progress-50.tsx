import { Icon, settle, twist, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "mark", as: "body", d: "M8 4.25A3.75 3.75 0 0 1 8.00 11.75L8 8Z", cut: true, stone: true },
]

/* The pie fills up. */
const motion: IconMotion = {
  ring: settle(0.3),
  mark: twist(-60),
}

function Progress50Icon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { Progress50Icon }
