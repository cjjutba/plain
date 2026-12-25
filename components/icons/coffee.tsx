import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "steam", as: "line", d: "M4.75 1.5c-.75.9.75 1.6 0 2.75M8.75 1.5c-.75.9.75 1.6 0 2.75", stone: true },
  { part: "cup", as: "body", d: "M2 6.5h9.5v4c0 2.35-1.15 3.5-3.5 3.5H5.5C3.15 14 2 12.85 2 10.5Z", low: true },
  { part: "handle", as: "line", d: "M11.5 8h.5a2.1 2.1 0 0 1 0 4.2h-1" },
]

/* The steam rises from the cup. */
const motion: IconMotion = {
  steam: nudge(0, -0.9),
  cup: settle(0.4),
  handle: settle(0.4),
}

function CoffeeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CoffeeIcon }
