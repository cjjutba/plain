import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "truck", as: "body", d: "M3.5 3.5h3.5c1.24 0 2 .76 2 2v4.75c0 1.09-.66 1.75-1.75 1.75h-4c-1.08 0-1.75-.66-1.75-1.75v-4.75c0-1.24 .76-2 2-2Z", low: true },
  { part: "truck", as: "body", d: "M9 6h2.05c.65 0 1.15.25 1.55.75l1.35 1.7c.35.45.55.9.55 1.45v.35c0 1.15-.6 1.75-1.75 1.75H9Z", over: true, low: true },
  { part: "wheels", as: "body", d: "M6.25 12.25a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", over: true, low: true },
  { part: "wheels", as: "body", d: "M12.75 12.25a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", over: true, low: true },
  { part: "mark", as: "line", d: "M7.25 6.75H3.6M5 8.35L3.85 7.2Q3.24 6.75 3.85 6.3L5 5.15", cut: true, stone: true },
]

/* It goes back. */
const motion: IconMotion = {
  truck: settle(0.4),
  wheels: settle(0.2),
  mark: nudge(-0.7, 0),
}

function TruckReturnIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TruckReturnIcon }
