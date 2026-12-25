import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rocket", as: "body", d: "M13.6 2.4c-3.7-.5-6.6 1-8.6 4.6-.35.65-.25 1.2.25 1.7l2.05 2.05c.5.5 1.05.6 1.7.25 3.6-2 5.1-4.9 4.6-8.6Z" },
  { part: "rocket", as: "line", d: "M4.9 5.4c-1.5-.2-2.6.4-3.1 1.8M10.6 11.1c.2 1.5-.4 2.6-1.8 3.1" },
  { part: "window", as: "dot", d: "M8.55 6.25a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0Z", cut: true },
  { part: "flame", as: "line", d: "M4.4 11.6c-.9.3-1.6 1.1-1.8 2.2 1.1-.2 1.9-.9 2.2-1.8Z", stone: true },
]

/* It crouches, lifts off with the flame flaring, and lands again. */
const motion: IconMotion = {
  rocket: nudge(1.6, -1.6),
  window: nudge(1.6, -1.6),
  flame: nudge(1.1, -1.1, { delay: 40 }),
}

function RocketIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RocketIcon }
