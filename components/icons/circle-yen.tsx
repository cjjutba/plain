import { Icon, flip, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "coin", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "sign", as: "line", d: "M5.5 4.5L8 7.75l2.5-3.25M8 7.75v3.75M6 8h4M6 9.75h4", cut: true, stone: true },
]

/* The coin is tossed and lands. */
const motion: IconMotion = {
  coin: flip(),
  sign: flip(),
}

function CircleYenIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CircleYenIcon }
