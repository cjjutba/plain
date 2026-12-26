import { Icon, hop, nudge, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "triangle", as: "body", d: "M7.25 2.07C7.72 1.4 8.28 1.4 8.75 2.07L11.45 5.93C11.92 6.6 11.71 7 10.9 7L5.1 7C4.29 7 4.08 6.6 4.55 5.93Z", low: true },
  { part: "square", as: "body", d: "M3 9.5h2c.93 0 1.5 .57 1.5 1.5v2c0 .93-.57 1.5-1.5 1.5h-2c-.93 0-1.5-.57-1.5-1.5v-2c0-.93 .57-1.5 1.5-1.5Z", low: true },
  { part: "circle", as: "body", d: "M14.5 12a2.5 2.5 0 1 1 -5 0a2.5 2.5 0 1 1 5 0Z", stone: true },
]

/*
 * Each shape does the move that suits it: the triangle hops, the square tumbles, the stone rolls
 * off and back.
 */
const motion: IconMotion = {
  triangle: hop(1.2, "8px 7px"),
  square: swing(-14, "4.3px 14px", { delay: 50 }),
  circle: nudge(1.1, 0, { delay: 90 }),
}

function ShapesIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ShapesIcon }
