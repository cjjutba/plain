import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "truck", as: "body", d: "M4 2h3.2c1.6 0 2.4.8 2.4 2.4v.6h1c.85 0 1.5.35 2 1.05l1.1 1.5c.4.55.6 1.1.6 1.75 0 1.2-.7 1.8-1.9 1.8H3.7c-1.45 0-2.2-.75-2.2-2.2V4.5c0-1.65.85-2.5 2.5-2.5Z" },
  { part: "truck", as: "line", d: "M9.6 5v6", cut: true },
  { part: "wheels", as: "dot", d: "M3.45 13.95a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0Z", stone: true },
  { part: "wheels", as: "dot", d: "M9.95 13.95a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0Z", stone: true },
]

/* It rolls back, pulls away with the wheels a beat behind, and comes home. */
const motion: IconMotion = {
  truck: nudge(1.5, 0),
  wheels: nudge(1.5, 0, { delay: 45 }),
}

function TruckIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TruckIcon }
