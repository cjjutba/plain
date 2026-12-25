import { Icon, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "truck", as: "body", d: "M4 3h3.2c1.6 0 2.4.8 2.4 2.4v.5h1c.85 0 1.5.35 2 1.05l1.1 1.55c.4.55.6 1.1.6 1.75v.2c0 1.2-.7 1.8-1.9 1.8H3.7c-1.45 0-2.2-.75-2.2-2.2V5.5C1.5 3.85 2.35 3 4 3Z" },
  { part: "truck", as: "line", d: "M9.6 6v5.9", cut: true },
  { part: "wheels", as: "dot", d: "M2.95 12.5a1.75 1.75 0 1 0 3.5 0a1.75 1.75 0 1 0 -3.5 0Z", over: true, stone: true },
  { part: "wheels", as: "dot", d: "M9.95 12.5a1.75 1.75 0 1 0 3.5 0a1.75 1.75 0 1 0 -3.5 0Z", over: true, stone: true },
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
