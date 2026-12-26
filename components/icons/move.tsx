import { Icon, nudge, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cross", as: "line", d: "M8 2v12M2 8h12" },
  { part: "up", as: "line", d: "M6 3.5L7.55 1.95Q8 1.34 8.45 1.95L10 3.5", joined: true },
  { part: "down", as: "line", d: "M10 12.5L8.45 14.05Q8 14.66 7.55 14.05L6 12.5", joined: true },
  { part: "left", as: "line", d: "M3.5 10L1.95 8.45Q1.34 8 1.95 7.55L3.5 6", joined: true, stone: true },
  { part: "right", as: "line", d: "M12.5 6L14.05 7.55Q14.66 8 14.05 8.45L12.5 10", joined: true, stone: true },
]

/* All four heads push out from the middle. */
const motion: IconMotion = {
  cross: pop(1.05),
  up: nudge(0, -1),
  down: nudge(0, 1),
  left: nudge(-1, 0),
  right: nudge(1, 0),
}

function MoveIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MoveIcon }
