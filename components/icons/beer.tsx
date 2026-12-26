import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "mug", as: "body", d: "M2.5 5h8.5v7c0 1.65-.85 2.5-2.5 2.5H5c-1.65 0-2.5-.85-2.5-2.5Z", low: true, joined: true },
  { part: "handle", as: "line", d: "M11 7.25h1c1.15 0 1.75.6 1.75 1.75v1.25c0 1.15-.6 1.75-1.75 1.75h-1" },
  { part: "ribs", as: "line", d: "M5.25 8.75v3M8.25 8.75v3", cut: true },
  { part: "foam", as: "body", d: "M3.6 5.75C2.4 5.75 1.6 5 1.6 4s.8-1.75 1.9-1.75c.5-.5 1.15-.75 1.85-.75.8 0 1.45.3 1.95.85.35-.15.7-.2 1.1-.2 1.8 0 3.35.6 3.35 1.95 0 1-.8 1.65-1.9 1.65Z", over: true, stone: true },
]

/* The foam swells over the rim. */
const motion: IconMotion = {
  mug: settle(0.4),
  handle: settle(0.4),
  ribs: settle(0.4),
  foam: pop(1.1, "6.7px 5.75px"),
}

function BeerIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BeerIcon }
