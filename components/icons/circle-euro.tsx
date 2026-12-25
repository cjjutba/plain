import { Icon, flip, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "coin", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "sign", as: "line", d: "M10.75 5.75c-.5-.75-1.25-1.15-2.1-1.15C6.95 4.6 5.9 6 5.9 8s1.05 3.4 2.75 3.4c.85 0 1.6-.4 2.1-1.15M4.75 7.1h3.5M4.75 8.9H8", cut: true, stone: true },
]

/* The coin is tossed and lands. */
const motion: IconMotion = {
  coin: flip(),
  sign: flip(),
}

function CircleEuroIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CircleEuroIcon }
