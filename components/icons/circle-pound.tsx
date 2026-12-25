import { Icon, flip, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "coin", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "sign", as: "line", d: "M10.4 5.6c-.3-.75-.9-1.15-1.65-1.15-1.05 0-1.75.75-1.75 1.85 0 1.35.6 2.1.6 3.2 0 .85-.45 1.55-1.35 1.95h4.35M5.75 8.1h3.5", cut: true, stone: true },
]

/* The coin is tossed and lands. */
const motion: IconMotion = {
  coin: flip(),
  sign: flip(),
}

function CirclePoundIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CirclePoundIcon }
