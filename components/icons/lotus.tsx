import { Icon, stretch, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "side", as: "body", d: "M4.1 6.25c-.8-.1-1.6-.05-2.35.15-.25 3.9 2 6.6 6.25 6.6Z", low: true },
  { part: "side", as: "body", d: "M11.9 6.25c.8-.1 1.6-.05 2.35.15.25 3.9-2 6.6-6.25 6.6Z", low: true },
  { part: "petal", as: "body", d: "M8 2.25C9.9 4 11 6 11 8C11 10.1 9.9 11.9 8 13C6.1 11.9 5 10.1 5 8C5 6 6.1 4 8 2.25Z", over: true, stone: true },
]

/* The petals open. */
const motion: IconMotion = {
  side: stretch(1.08, "8px 13px"),
  petal: stretchY(1.08, "8px 13px"),
}

function LotusIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LotusIcon }
