import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "mouse", as: "body", d: "M8 1.5h0c2.79 0 4.5 1.71 4.5 4.5v4c0 2.79-1.71 4.5-4.5 4.5h0c-2.79 0-4.5-1.71-4.5-4.5v-4c0-2.79 1.71-4.5 4.5-4.5Z", low: true },
  { part: "up", as: "line", d: "M6.4 5.75L8 4.15l1.6 1.6", cut: true, stone: true },
  { part: "down", as: "line", d: "M6.4 10.25L8 11.85l1.6-1.6", cut: true, stone: true },
]

/* It scrolls up and down. */
const motion: IconMotion = {
  mouse: settle(0.2),
  up: nudge(0, -0.9),
  down: nudge(0, 0.9),
}

function MouseScrollIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MouseScrollIcon }
