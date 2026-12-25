import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "window", as: "line", d: "M1.5 7V5.25C1.5 3.4 2.4 2.5 4.25 2.5h7.5c1.85 0 2.75.9 2.75 2.75V7M1.5 10v.75c0 1.85.9 2.75 2.75 2.75H5" },
  { part: "mark", as: "body", d: "M8.75 9.25h4.25c.93 0 1.5 .57 1.5 1.5v1.25c0 .93-.57 1.5-1.5 1.5h-4.25c-.93 0-1.5-.57-1.5-1.5v-1.25c0-.93 .57-1.5 1.5-1.5Z", stone: true },
  { part: "text", as: "line", d: "M9.5 11.4h2.75", cut: true },
]

/* It slides in. */
const motion: IconMotion = {
  window: settle(0.1),
  mark: nudge(0, -0.9),
  text: nudge(0, -0.9),
}

function ToastIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ToastIcon }
