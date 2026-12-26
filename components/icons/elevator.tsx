import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cabin", as: "body", d: "M4.25 1.5h7.5c1.4 0 2.25 .86 2.25 2.25v8.5c0 1.4-.85 2.25-2.25 2.25h-7.5c-1.39 0-2.25-.85-2.25-2.25v-8.5c0-1.39 .86-2.25 2.25-2.25Z", low: true, joined: true },
  { part: "seam", as: "line", d: "M8 1.75v12.5", cut: true },
  { part: "up", as: "line", d: "M3.5 8.25L4.55 7.2Q5 6.59 5.45 7.2L6.5 8.25", cut: true, stone: true },
  { part: "down", as: "line", d: "M12.5 7.75L11.45 8.8Q11 9.41 10.55 8.8L9.5 7.75", cut: true, stone: true },
]

/* Up on one side, down on the other. */
const motion: IconMotion = {
  cabin: settle(0.3),
  seam: settle(0.3),
  up: nudge(0, -1),
  down: nudge(0, 1, { delay: 60 }),
}

function ElevatorIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ElevatorIcon }
