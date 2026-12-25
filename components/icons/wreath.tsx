import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "wreath", as: "body", d: "M14.5 8a6.5 6.5 0 1 1 -13 0a6.5 6.5 0 1 1 13 0Z", low: true },
  { part: "hole", as: "body", d: "M11 8a3 3 0 1 1 -6 0a3 3 0 1 1 6 0Z", cut: true },
  { part: "berries", as: "line", d: "M4.1 5.4h.1M3.6 9h.1M12.4 9h.1M11.8 5.4h.1M8 3.25h.1", cut: true },
  { part: "bow", as: "body", d: "M8 12.4c-.9-1.35-2.75-1.75-3.25-1.25-.4.5-.4 2.75 0 3.25.5.5 2.35-.1 3.25-1.25.9 1.15 2.75 1.75 3.25 1.25.4-.5.4-2.75 0-3.25-.5-.5-2.35-.1-3.25 1.25Z", over: true, stone: true },
]

/* It sways on the door. */
const motion: IconMotion = {
  wreath: swing(6, "8px 1.5px"),
  hole: swing(6, "8px 1.5px"),
  berries: swing(6, "8px 1.5px"),
  bow: swing(6, "8px 1.5px"),
}

function WreathIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WreathIcon }
