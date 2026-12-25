import { Icon, drift, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cloud", as: "body", d: "M4.6 13c-1.9 0-3.1-1.3-3.1-3 0-1.6 1-2.7 2.5-3C4.5 4.6 6 3.2 8.2 3.2c2.3 0 3.9 1.5 4.2 3.8 1.4.3 2.1 1.4 2.1 2.8 0 1.9-1.3 3.2-3.3 3.2Z" },
  { part: "mark", as: "line", d: "M8 5.8v2.1", cut: true },
  { part: "dot", as: "dot", d: "M6.85 10.55a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0 -2.3 0Z", cut: true, stone: true },
]

/* The cloud drifts from side to side and the mark jumps. */
const motion: IconMotion = {
  cloud: drift(1),
  mark: hop(1.1, "8px 11px"),
  dot: hop(0.6, "8px 11px", { delay: 60 }),
}

function CloudAlertIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CloudAlertIcon }
