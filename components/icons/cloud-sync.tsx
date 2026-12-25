import { Icon, drift, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cloud", as: "body", d: "M4.75 13C2.85 13 1.5 11.7 1.5 9.95c0-1.55 1-2.7 2.5-3C4.4 4.6 6.1 3 8.4 3c2.35 0 4.05 1.6 4.3 3.9 1.1.35 1.8 1.4 1.8 2.75 0 2-1.35 3.35-3.35 3.35Z", low: true },
  { part: "mark", as: "line", d: "M5.75 7.9c.35-1.1 1.2-1.7 2.35-1.7.95 0 1.7.4 2.2 1.1M10.5 8.9c-.35 1.1-1.2 1.7-2.35 1.7-.95 0-1.7-.4-2.2-1.1M10.45 6v1.4H9.1M5.8 10.8V9.4h1.35", cut: true, stone: true },
]

/* It syncs. */
const motion: IconMotion = {
  cloud: drift(0.7),
  mark: turn(180, "8.1px 8.4px"),
}

function CloudSyncIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CloudSyncIcon }
