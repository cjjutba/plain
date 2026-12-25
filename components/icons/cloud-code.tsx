import { Icon, drift, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cloud", as: "body", d: "M4.75 13C2.85 13 1.5 11.7 1.5 9.95c0-1.55 1-2.7 2.5-3C4.4 4.6 6.1 3 8.4 3c2.35 0 4.05 1.6 4.3 3.9 1.1.35 1.8 1.4 1.8 2.75 0 2-1.35 3.35-3.35 3.35Z", low: true },
  { part: "mark", as: "line", d: "M6.6 6.9L5 8.5l1.6 1.6M9.6 6.9l1.6 1.6-1.6 1.6", cut: true, stone: true },
]

/* The brackets open. */
const motion: IconMotion = {
  cloud: drift(0.7),
  mark: stretch(1.15, "8px 8.5px"),
}

function CloudCodeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CloudCodeIcon }
