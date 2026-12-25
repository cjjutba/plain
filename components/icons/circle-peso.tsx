import { Icon, flip, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "coin", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "sign", as: "line", d: "M6.75 11.5v-7H8.5c1.35 0 2.25.85 2.25 2.1S9.85 8.75 8.5 8.75H6.75M5.25 5.9h6.5M5.25 7.35h6.5", cut: true, stone: true },
]

/* The coin turns over. */
const motion: IconMotion = {
  coin: flip(),
  sign: flip(),
}

function CirclePesoIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CirclePesoIcon }
