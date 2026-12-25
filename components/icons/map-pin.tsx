import { Icon, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "pin", as: "body", d: "M8 1.6c-3.4 0-5.5 2.1-5.5 5.2 0 2.7 1.7 4.7 4.1 7 .85.85 1.95.85 2.8 0 2.4-2.3 4.1-4.3 4.1-7 0-3.1-2.1-5.2-5.5-5.2Z" },
  { part: "stone", as: "dot", d: "M6.4 6.7a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0Z", cut: true, stone: true },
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
