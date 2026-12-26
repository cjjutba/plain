import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "hand", as: "body", d: "M5 8.5V3.9c0-1.35 1.75-1.35 1.75 0 0-.2 0-.7 0-1 0-1.5 1.9-1.5 1.9 0v.6c0-1.35 1.85-1.35 1.85 0v1.4c0-1.25 1.75-1.25 1.75 0v4.35c0 3.25-1.6 5.25-4.35 5.25-2 0-3.15-.85-4.15-2.5L2 9.1c-.75-1.2.7-2.2 1.65-1.15Z", low: true, joined: true },
  { part: "gaps", as: "line", d: "M6.75 3.75V7.5M8.65 3.5v4M10.5 4.75V7.5", cut: true, stone: true },
]

/* It waves hello. */
const motion: IconMotion = {
  hand: swing(12, "8px 14px"),
  gaps: swing(12, "8px 14px"),
}

function HandIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { HandIcon }
