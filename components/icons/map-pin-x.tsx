import { Icon, hop, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "pin", as: "body", d: "M8 1.5c-3.2 0-5.5 2.2-5.5 5.4 0 2.6 1.6 4.6 4.1 6.95.85.8 1.95.8 2.8 0 2.5-2.35 4.1-4.35 4.1-6.95 0-3.2-2.3-5.4-5.5-5.4Z", low: true },
  { part: "mark", as: "line", d: "M6.6 5.1l2.8 2.8M9.4 5.1l-2.8 2.8", cut: true, stone: true },
]

/* The cross makes a half turn on the pin. */
const motion: IconMotion = {
  pin: hop(0.9, "8px 14.5px"),
  mark: turn(180, "8px 6.5px"),
}

function MapPinXIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MapPinXIcon }
