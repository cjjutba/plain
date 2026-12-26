import { Icon, draw, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "legs", as: "line", d: "M4.6 7.6L2 6.25M4.5 10.25h-3M4.9 12.5l-2.4 1.6M11.4 7.6L14 6.25M11.5 10.25h3M6.4 4.85C6.3 3.5 5.8 2.5 4.9 1.75M9.6 4.85c.1-1.35.6-2.35 1.5-3.1", low: true },
  { part: "body", as: "body", d: "M8 4.5h0c2.17 0 3.5 1.33 3.5 3.5v3c0 2.17-1.33 3.5-3.5 3.5h0c-2.17 0-3.5-1.33-3.5-3.5v-3c0-2.17 1.33-3.5 3.5-3.5Z", joined: true },
  { part: "slash", as: "line", d: "M2 2l12 12", over: true, stone: true },
]

/* The bug is struck out. */
const motion: IconMotion = {
  legs: settle(0.3),
  body: settle(0.3),
  slash: draw(),
}

function BugOffIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BugOffIcon }
