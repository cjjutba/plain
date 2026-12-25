import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "back", as: "body", d: "M4 1.5h5c1.65 0 2.5.85 2.5 2.5v.5H8.25C6.1 4.5 5 5.6 5 7.75V9.1l-1.7 1.2c-.45.3-.95.05-.95-.5v-.6c-.55-.4-.85-1.05-.85-1.95V4C1.5 2.35 2.35 1.5 4 1.5Z", low: true, filled: true },
  { part: "back", as: "line", d: "M3.65 10.05l-.35.25c-.45.3-.95.05-.95-.5v-.55c-.55-.4-.85-1.05-.85-1.95V4C1.5 2.35 2.35 1.5 4 1.5h5c1.15 0 1.9.4 2.25 1.2", lined: true },
  { part: "front", as: "body", d: "M8.25 5.25h3.5c1.85 0 2.75.9 2.75 2.75v1.5c0 .95-.25 1.65-.75 2.1v1.65c0 .6-.55.85-1.05.5l-1.95-1.4h-2.5C6.4 12.35 5.5 11.4 5.5 9.6V8c0-1.85.9-2.75 2.75-2.75Z", over: true },
  { part: "line", as: "line", d: "M8.25 8.8h3.5", cut: true, stone: true },
]

/* The two bubbles answer each other. */
const motion: IconMotion = {
  back: nudge(-0.6, -0.6),
  front: nudge(0.7, 0.7, { delay: 80 }),
  line: nudge(0.7, 0.7, { delay: 110 }),
}

function MessagesIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MessagesIcon }
