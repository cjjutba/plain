import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "house", as: "body", d: "M3 9.75V6.9L7.1 3c.6-.55 1.2-.55 1.8 0L13 6.9v2.85Z", low: true, joined: true },
  { part: "door", as: "line", d: "M8 9.5V7.25", cut: true },
  { part: "water", as: "line", d: "M1.5 12c1.1 0 1.1-.7 2.2-.7s1.05.7 2.15.7S6.95 11.3 8 11.3s1.1.7 2.15.7 1.1-.7 2.15-.7 1.1.7 2.2.7M1.5 14.5c1.1 0 1.1-.7 2.2-.7s1.05.7 2.15.7 1.1-.7 2.15-.7 1.1.7 2.15.7 1.1-.7 2.15-.7 1.1.7 2.2.7", stone: true },
]

/* The water rises. */
const motion: IconMotion = {
  house: settle(0.6),
  door: settle(0.6),
  water: nudge(0.7, -0.4),
}

function FloodIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FloodIcon }
