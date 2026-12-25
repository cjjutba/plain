import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "mark", as: "body", d: "M8 4.4C8.58 6.91 9.09 7.42 11.6 8C9.09 8.58 8.58 9.09 8 11.6C7.42 9.09 6.91 8.58 4.4 8C6.91 7.42 7.42 6.91 8 4.4Z", cut: true, stone: true },
]

/* It lights up. */
const motion: IconMotion = {
  ring: settle(0.2),
  mark: turn(90),
}

function CircleSparkleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CircleSparkleIcon }
