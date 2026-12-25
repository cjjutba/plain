import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "box", as: "body", d: "M4.5 1.5h7c1.86 0 3 1.14 3 3v7c0 1.86-1.14 3-3 3h-7c-1.86 0-3-1.14-3-3v-7c0-1.86 1.14-3 3-3Z", low: true },
  { part: "mark", as: "body", d: "M8 4.4C8.58 6.91 9.09 7.42 11.6 8C9.09 8.58 8.58 9.09 8 11.6C7.42 9.09 6.91 8.58 4.4 8C6.91 7.42 7.42 6.91 8 4.4Z", cut: true, stone: true },
]

/* It lights up. */
const motion: IconMotion = {
  box: settle(0.2),
  mark: turn(90),
}

function SquareSparkleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SquareSparkleIcon }
