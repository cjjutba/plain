import { Icon, draw, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "ring", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "mark", as: "line", d: "M3.75 8.25h1.5L6.6 5l2.4 6 1.4-2.75h1.85", cut: true, stone: true },
]

/* It beats. */
const motion: IconMotion = {
  ring: settle(0.3),
  mark: draw(),
}

function HeartbeatIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HeartbeatIcon }
