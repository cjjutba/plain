import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "water", as: "line", d: "M8 9V3.5M8 3.5C6.9 1.6 4 2 3.75 5.5M8 3.5C9.1 1.6 12 2 12.25 5.5", stone: true },
  { part: "basin", as: "body", d: "M2.5 9h11c.65 0 1 .35.9 1-.4 2.35-1.9 3.5-4.4 3.5H6c-2.5 0-4-1.15-4.4-3.5-.1-.65.25-1 .9-1Z", low: true, joined: true },
]

/* The water jumps. */
const motion: IconMotion = {
  water: stretchY(0.75, "8px 9px"),
  basin: settle(0.2),
}

function FountainIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FountainIcon }
