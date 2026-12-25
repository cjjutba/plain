import { Icon, draw, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "pin", as: "body", d: "M8 1.5c-3.2 0-5.5 2.2-5.5 5.4 0 2.6 1.6 4.6 4.1 6.95.85.8 1.95.8 2.8 0 2.5-2.35 4.1-4.35 4.1-6.95 0-3.2-2.3-5.4-5.5-5.4Z", low: true },
  { part: "mark", as: "line", d: "M6.1 6.74l1.28 1.28 2.52 -2.85", cut: true, stone: true },
]

/* The tick is drawn on the pin. */
const motion: IconMotion = {
  pin: hop(0.9, "8px 14.5px"),
  mark: draw({ delay: 60 }),
}

function MapPinCheckIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MapPinCheckIcon }
