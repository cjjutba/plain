import { Icon, hop, shift, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "triangle", as: "body", d: "M6.75 2.6c.55-1 1.95-1 2.5 0l1.35 2.3c.55 1-.1 2.1-1.25 2.1h-2.7c-1.15 0-1.8-1.1-1.25-2.1Z" },
  { part: "square", as: "body", d: "M3.3 9.1h2c.9 0 1.5 .6 1.5 1.5v1.5c0 1.26-.74 2-2 2h-1c-1.26 0-2-.74-2-2v-1.5c0-.9 .6-1.5 1.5-1.5Z" },
  { part: "circle", as: "body", d: "M11.7 9.1c-1.46 0-2.5 1.04-2.5 2.5s1.04 2.5 2.5 2.5 2.5-1.04 2.5-2.5-1.04-2.5-2.5-2.5Z", stone: true },
]

/*
 * Each shape does the move that suits it: the triangle hops, the square tumbles, the stone rolls
 * off and back.
 */
const motion: IconMotion = {
  triangle: hop(1.2, "8px 7px"),
  square: swing(-14, "4.3px 14px", { delay: 50 }),
  circle: shift(1.1, 0, { delay: 90 }),
}

function ShapesIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ShapesIcon }
