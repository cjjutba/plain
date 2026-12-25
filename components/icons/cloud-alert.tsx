import { Icon, drift, hop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cloud", as: "body", d: "M4.75 13C2.85 13 1.5 11.7 1.5 9.95c0-1.55 1-2.7 2.5-3C4.4 4.6 6.1 3 8.4 3c2.35 0 4.05 1.6 4.3 3.9 1.1.35 1.8 1.4 1.8 2.75 0 2-1.35 3.35-3.35 3.35Z", low: true },
  { part: "mark", as: "line", d: "M8 5.75v2.5", cut: true },
  { part: "dot", as: "dot", d: "M8.75 10.6a.75 .75 0 1 1 -1.5 0a.75 .75 0 1 1 1.5 0Z", cut: true, stone: true },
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
