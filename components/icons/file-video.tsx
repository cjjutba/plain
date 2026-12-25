import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "page", as: "body", d: "M5 1.5h3.9c.55 0 1 .2 1.4.6l2.6 2.6c.4.4.6.85.6 1.4V12c0 1.65-.85 2.5-2.5 2.5H5c-1.65 0-2.5-.85-2.5-2.5V4C2.5 2.35 3.35 1.5 5 1.5Z", low: true },
  { part: "mark", as: "body", d: "M6.5 7.4c0-.6.5-.9 1-.6l2.9 1.75c.5.3.5.9 0 1.2L7.5 11.5c-.5.3-1 0-1-.6Z", cut: true, stone: true },
  { part: "page", as: "line", d: "M8.5 1.5v3c0 1.35.65 2 2 2h3", lined: true },
  { part: "page", as: "body", d: "M9 1.75c.35.05.7.2 1 .5l2.75 2.75c.3.3.45.6.5 1h-2.5C9.6 6 9 5.4 9 4.25Z", over: true, filled: true },
]

/* It starts to play. */
const motion: IconMotion = {
  page: settle(0.4),
  mark: nudge(0.7, 0),
}

function FileVideoIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FileVideoIcon }
