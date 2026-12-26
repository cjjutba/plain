import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "frame", as: "body", d: "M4 1.5h8c1.55 0 2.5 .95 2.5 2.5v8c0 1.55-.95 2.5-2.5 2.5h-8c-1.55 0-2.5-.95-2.5-2.5v-8c0-1.55 .95-2.5 2.5-2.5Z", low: true, joined: true },
  { part: "rods", as: "line", d: "M1.75 5.75h12.5M1.75 10.25h12.5", cut: true },
  { part: "one", as: "line", d: "M5 4.5V7M7.25 4.5V7", cut: true, joined: true, stone: true },
  { part: "two", as: "line", d: "M9 9v2.5M11.25 9v2.5", cut: true, joined: true, stone: true },
]

/* The beads slide over. */
const motion: IconMotion = {
  frame: settle(0.2),
  rods: settle(0.2),
  one: nudge(1.4, 0),
  two: nudge(-1.4, 0, { delay: 60 }),
}

function AbacusIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { AbacusIcon }
