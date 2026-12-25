import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bubble", as: "body", d: "M5 2.5h6c2.35 0 3.5 1.15 3.5 3.5v2.5c0 2.35-1.15 3.5-3.5 3.5H8.6c-.5 0-.85.1-1.25.4L5 14.1c-.55.4-1.25.05-1.25-.6v-.75c0-.5-.15-.75-.6-1C2.05 11.15 1.5 10.1 1.5 8.5V6C1.5 3.65 2.65 2.5 5 2.5Z", low: true },
  { part: "mark", as: "line", d: "M6.9 5.75c-1.1.4-1.75 1.2-1.75 2.75h1.75v-1.4M10.75 5.75C9.65 6.15 9 6.95 9 8.5h1.75v-1.4", cut: true, stone: true },
]

/* It is quoted. */
const motion: IconMotion = {
  bubble: settle(0.4),
  mark: nudge(0, -0.6),
}

function MessageQuoteIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MessageQuoteIcon }
