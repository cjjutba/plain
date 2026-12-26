import { Icon, nudge, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bat", as: "body", d: "M12.74 3.16c2.02 2.02 1.95 4.64 .1 6.48c-1.28 1.28-2.85 1.65-4.43 1.28l-3.43-3.43C4.61 5.92 4.98 4.34 6.26 3.06C8.1 1.21 10.72 1.15 12.74 3.16Z", low: true },
  { part: "handle", as: "body", d: "M6.42 8.94l.54 .54c.42 .42 .42 .93 0 1.34l-2.52 2.52c-.42 .42-.93 .42-1.34 0l-.54-.54c-.42-.42-.42-.93 0-1.34l2.52-2.52c.42-.42 .93-.42 1.34 0Z", joined: true },
  { part: "ball", as: "body", d: "M4.75 3.5a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", joined: true, stone: true },
]

/* The bat hits the ball. */
const motion: IconMotion = {
  bat: swing(-10, "3px 13px"),
  handle: swing(-10, "3px 13px"),
  ball: nudge(-0.7, -0.7, { delay: 120 }),
}

function PingPongIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PingPongIcon }
