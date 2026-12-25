import { Icon, flip, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "coin", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "sign", as: "line", d: "M4.75 5l1.5 6L8 5.5 9.75 11l1.5-6M4.25 8h7.5", cut: true, stone: true },
]

/* The coin turns over. */
const motion: IconMotion = {
  coin: flip(),
  sign: flip(),
}

function CircleWonIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CircleWonIcon }
