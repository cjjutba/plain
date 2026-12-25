import { Icon, flip, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "coin", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "sign", as: "line", d: "M5.75 4.75h4.75M5.75 7h4.75M5.75 4.75H7.4c1.35 0 2.15.85 2.15 2.1S8.75 9 7.4 9H5.9l3.6 2.75", cut: true, stone: true },
]

/* The coin turns over. */
const motion: IconMotion = {
  coin: flip(),
  sign: flip(),
}

function CircleRupeeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CircleRupeeIcon }
