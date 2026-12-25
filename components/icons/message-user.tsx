import { Icon, hop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bubble", as: "body", d: "M5 2.5h6c2.35 0 3.5 1.15 3.5 3.5v2.5c0 2.35-1.15 3.5-3.5 3.5H8.6c-.5 0-.85.1-1.25.4L5 14.1c-.55.4-1.25.05-1.25-.6v-.75c0-.5-.15-.75-.6-1C2.05 11.15 1.5 10.1 1.5 8.5V6C1.5 3.65 2.65 2.5 5 2.5Z", low: true },
  { part: "mark", as: "dot", d: "M9.2 5.55a1.2 1.2 0 1 1 -2.4 0a1.2 1.2 0 1 1 2.4 0Z", cut: true, stone: true },
  { part: "mark", as: "line", d: "M5.6 9.5c.25-1.15 1.1-1.75 2.4-1.75s2.15.6 2.4 1.75", cut: true, stone: true },
]

/* Someone writes. */
const motion: IconMotion = {
  bubble: settle(0.5),
  mark: hop(0.7, "8px 9.5px"),
}

function MessageUserIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MessageUserIcon }
