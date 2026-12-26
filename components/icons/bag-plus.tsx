import { Icon, settle, stretchY, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handle", as: "line", d: "M5.5 4.75V4c0-1.6.95-2.5 2.5-2.5s2.5.9 2.5 2.5v.75" },
  { part: "bag", as: "body", d: "M4.4 4.75h7.2c.9 0 1.4.45 1.5 1.35l.7 5.9c.2 1.6-.6 2.5-2.2 2.5H4.4c-1.6 0-2.4-.9-2.2-2.5l.7-5.9c.1-.9.6-1.35 1.5-1.35Z", low: true, joined: true },
  { part: "mark", as: "line", d: "M8 7.7v3.8M6.1 9.6h3.8", cut: true, stone: true },
]

/* One more goes in. */
const resting = settle(0.4)
const motion: IconMotion = {
  handle: [resting, stretchY(1.2, "8px 4.75px")],
  bag: resting,
  mark: turn(90, "8px 9.6px"),
}

function BagPlusIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BagPlusIcon }
