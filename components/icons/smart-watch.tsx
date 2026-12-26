import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "strap", as: "line", d: "M5.55 3.75l.35-1.5c.1-.5.4-.75.9-.75h2.4c.5 0 .8.25.9.75l.35 1.5M5.55 12.25l.35 1.5c.1.5.4.75.9.75h2.4c.5 0 .8-.25.9-.75l.35-1.5" },
  { part: "case", as: "body", d: "M5.75 3.75h4.5c1.55 0 2.5 .95 2.5 2.5v3.5c0 1.55-.95 2.5-2.5 2.5h-4.5c-1.55 0-2.5-.95-2.5-2.5v-3.5c0-1.55 .95-2.5 2.5-2.5Z", low: true, joined: true },
  { part: "mark", as: "line", d: "M8 5.75A2.25 2.25 0 1 1 5.75 8", cut: true, stone: true },
]

/* The ring runs round. */
const motion: IconMotion = {
  strap: settle(0.1),
  case: settle(0.3),
  mark: turn(360, "8px 8px", { duration: 900 }),
}

function SmartWatchIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SmartWatchIcon }
