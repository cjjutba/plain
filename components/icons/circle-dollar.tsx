import { Icon, flip, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "coin", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "sign", as: "line", d: "M10.1 6.25c-.3-.8-1.05-1.25-2.05-1.25-1.2 0-2.05.55-2.05 1.45 0 2.05 4.1 1 4.1 3.05 0 .95-.85 1.5-2.1 1.5-1.05 0-1.85-.45-2.15-1.3M8 3.9V5M8 11v1.1", cut: true, stone: true },
]

/* The coin is tossed and lands. */
const motion: IconMotion = {
  coin: flip(),
  sign: flip(),
}

function CircleDollarIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CircleDollarIcon }
