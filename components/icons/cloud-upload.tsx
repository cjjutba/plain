import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cloud", as: "line", d: "M4 10.4c-1.55-.3-2.5-1.45-2.5-2.95 0-1.55 1-2.7 2.5-3C4.4 2.35 6.1 1 8.4 1c2.35 0 4.05 1.45 4.3 3.4 1.1.35 1.8 1.4 1.8 2.75 0 1.7-.95 2.9-2.5 3.2" },
  { part: "arrow", as: "line", d: "M8 14.5V7.75", stone: true },
  { part: "arrow", as: "line", d: "M5.5 10L7.55 7.95Q8 7.34 8.45 7.95L10.5 10", stone: true },
]

/* The arrow rises into the cloud. */
const motion: IconMotion = {
  cloud: settle(-0.5, { delay: 120 }),
  arrow: nudge(0, -1.3),
}

function CloudUploadIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CloudUploadIcon }
