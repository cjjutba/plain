import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handle", as: "line", d: "M5 7.5L4.6 4.4C4.35 2.6 5.25 1.5 7 1.5h2c1.75 0 2.65 1.1 2.4 2.9L11 7.5" },
  { part: "bell", as: "body", d: "M8 5.5c3.4 0 5.5 2 5.5 5 0 1.4-.4 2.4-1.2 3.4-.3.4-.7.6-1.2.6H4.9c-.5 0-.9-.2-1.2-.6-.8-1-1.2-2-1.2-3.4 0-3 2.1-5 5.5-5Z", over: true, stone: true },
  { part: "mark", as: "line", d: "M6.75 10.25h2.5", cut: true },
]

/* It is lifted. */
const motion: IconMotion = {
  handle: nudge(0, -0.9),
  bell: nudge(0, -0.9),
  mark: nudge(0, -0.9),
}

function KettlebellIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { KettlebellIcon }
