import { Icon, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "pin", as: "body", d: "M8 1.5c-3.2 0-5.5 2.2-5.5 5.4 0 2.6 1.6 4.6 4.1 6.95.85.8 1.95.8 2.8 0 2.5-2.35 4.1-4.35 4.1-6.95 0-3.2-2.3-5.4-5.5-5.4Z" },
  { part: "stone", as: "body", d: "M10 6.9a2 2 0 1 1 -4 0a2 2 0 1 1 4 0Z", cut: true, stone: true },
]

/* The pin is picked up, drops onto its spot and bounces once. */
const motion: IconMotion = {
  pin: hop(1.8, "8px 14.4px"),
  stone: hop(2.3, "8px 14.4px"),
}

function MapPinIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MapPinIcon }
