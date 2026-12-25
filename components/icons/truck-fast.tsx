import { Icon, nudge, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "wind", as: "line", d: "M1.5 5h1.75M1 7.75h2.25M1.5 10.5h1.75", stone: true },
  { part: "truck", as: "body", d: "M6.25 3.5H7.5c1 0 1.5.5 1.5 1.5v7H6.25c-.95 0-1.5-.55-1.5-1.5V5c0-.95.55-1.5 1.5-1.5Z", low: true },
  { part: "truck", as: "body", d: "M9 6h2.05c.65 0 1.15.25 1.55.75l1.35 1.7c.35.45.55.9.55 1.45v.35c0 1.15-.6 1.75-1.75 1.75H9Z", over: true, low: true },
  { part: "wheels", as: "body", d: "M8 12.25a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", over: true, low: true },
  { part: "wheels", as: "body", d: "M13.25 12.25a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", over: true, low: true },
]

/* It races off. */
const motion: IconMotion = {
  wind: stretch(1.6, "3.25px 8px"),
  truck: nudge(1.1, 0),
  wheels: nudge(1.1, 0, { delay: 45 }),
}

function TruckFastIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TruckFastIcon }
