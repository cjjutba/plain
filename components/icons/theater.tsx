import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "back", as: "body", d: "M8.9 5.3c.05-1.1.1-1.9.2-2.4.05-.35.25-.5.6-.45 1.35.25 2.75.15 4.05-.25.4-.15.65 0 .7.4.25 1.75.35 3.5.1 5.1-.35 2-1.5 3.2-3.2 3.2-.6 0-1.1-.1-1.55-.35", low: true },
  { part: "back", as: "line", d: "M11.6 5.4h.1M11.5 8.1c.6-.45 1.1-.45 1.6-.1", cut: true },
  { part: "front", as: "body", d: "M1.6 5.2c.1-.4.35-.5.75-.4 1.6.5 3.3.5 4.9 0 .4-.1.65 0 .75.4.4 1.75.45 3.6.1 5.3-.4 1.9-1.6 3-3.3 3s-2.9-1.1-3.3-3c-.35-1.7-.3-3.55.1-5.3Z", over: true, stone: true },
  { part: "face", as: "line", d: "M3.6 7.75h.1M5.9 7.75h.1M3.4 10.1c.85.8 1.95.8 2.8 0", cut: true },
]

/* The masks nod to each other. */
const motion: IconMotion = {
  back: swing(8, "12px 10px"),
  front: swing(-8, "5px 13px"),
  face: swing(-8, "5px 13px"),
}

function TheaterIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TheaterIcon }
