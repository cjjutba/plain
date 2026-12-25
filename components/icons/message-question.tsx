import { Icon, hop, pop, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "bubble", as: "body", d: "M5 2.5h6c2.35 0 3.5 1.15 3.5 3.5v2.5c0 2.35-1.15 3.5-3.5 3.5H8.6c-.5 0-.85.1-1.25.4L5 14.1c-.55.4-1.25.05-1.25-.6v-.75c0-.5-.15-.75-.6-1C2.05 11.15 1.5 10.1 1.5 8.5V6C1.5 3.65 2.65 2.5 5 2.5Z", low: true },
  { part: "mark", as: "line", d: "M6.35 5.75c.1-.9.75-1.5 1.65-1.5.95 0 1.65.55 1.65 1.4C9.65 6.75 8 6.9 8 8", cut: true, stone: true },
  { part: "dot", as: "dot", d: "M8.7 9.9a.7 .7 0 1 1 -1.4 0a.7 .7 0 1 1 1.4 0Z", cut: true },
]

/* The question in the bubble rocks. */
const motion: IconMotion = {
  bubble: pop(1.06, "4px 14px"),
  mark: swing(12, "8px 8px"),
  dot: hop(0.8, "8px 10.5px"),
}

function MessageQuestionIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MessageQuestionIcon }
