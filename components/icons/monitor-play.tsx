import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "screen", as: "body", d: "M3.75 2h8.5c1.4 0 2.25 .86 2.25 2.25v4.5c0 1.4-.85 2.25-2.25 2.25h-8.5c-1.39 0-2.25-.85-2.25-2.25v-4.5c0-1.39 .86-2.25 2.25-2.25Z", low: true, joined: true },
  { part: "mark", as: "body", d: "M6.75 4.9c0-.6.5-.9 1-.6l2.4 1.6c.45.3.45.9 0 1.2l-2.4 1.6c-.5.3-1 0-1-.6Z", cut: true, stone: true },
  { part: "foot", as: "line", d: "M8 11v3M5.25 14h5.5" },
]

/* It starts to play. */
const motion: IconMotion = {
  screen: settle(0.3),
  foot: settle(0.1),
  mark: nudge(0.7, 0),
}

function MonitorPlayIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MonitorPlayIcon }
