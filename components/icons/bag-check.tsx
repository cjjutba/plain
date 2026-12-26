import { Icon, draw, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handle", as: "line", d: "M5.5 4.75V4c0-1.6.95-2.5 2.5-2.5s2.5.9 2.5 2.5v.75" },
  { part: "bag", as: "body", d: "M4.4 4.75h7.2c.9 0 1.4.45 1.5 1.35l.7 5.9c.2 1.6-.6 2.5-2.2 2.5H4.4c-1.6 0-2.4-.9-2.2-2.5l.7-5.9c.1-.9.6-1.35 1.5-1.35Z", low: true, joined: true },
  { part: "mark", as: "line", d: "M5.7 9.97l1.55 1.55 3.05 -3.45", cut: true, stone: true },
]

/* The order is ticked off. */
const resting = settle(0.4)
const motion: IconMotion = {
  handle: [resting, stretchY(1.2, "8px 4.75px")],
  bag: resting,
  mark: draw(),
}

function BagCheckIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BagCheckIcon }
