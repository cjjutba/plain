import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bubble", as: "body", d: "M5 2.5h6c2.35 0 3.5 1.15 3.5 3.5v2.5c0 2.35-1.15 3.5-3.5 3.5H8.6c-.5 0-.85.1-1.25.4L5 14.1c-.55.4-1.25.05-1.25-.6v-.75c0-.5-.15-.75-.6-1C2.05 11.15 1.5 10.1 1.5 8.5V6C1.5 3.65 2.65 2.5 5 2.5Z", low: true },
  { part: "mark", as: "line", d: "M4.95 7.25h.1M7.95 7.25h.1M10.95 7.25h.1", cut: true, stone: true },
]

/* The dots bounce. */
const motion: IconMotion = {
  bubble: settle(0.4),
  mark: hop(0.8, "8px 7.25px"),
}

function MessageDotsIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MessageDotsIcon }
