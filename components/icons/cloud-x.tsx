import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cloud", as: "body", d: "M4.75 13C2.85 13 1.5 11.7 1.5 9.95c0-1.55 1-2.7 2.5-3C4.4 4.6 6.1 3 8.4 3c2.35 0 4.05 1.6 4.3 3.9 1.1.35 1.8 1.4 1.8 2.75 0 2-1.35 3.35-3.35 3.35Z", low: true },
  { part: "mark", as: "line", d: "M6.5 7.4l3 3M9.5 7.4l-3 3", cut: true, stone: true },
]

/* The cross makes a half turn in the cloud. */
const motion: IconMotion = {
  cloud: settle(0.4, { delay: 140 }),
  mark: turn(180, "8px 8.9px"),
}

function CloudXIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CloudXIcon }
