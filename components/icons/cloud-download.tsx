import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cloud", as: "line", d: "M4 10.4c-1.55-.3-2.5-1.45-2.5-2.95 0-1.55 1-2.7 2.5-3C4.4 2.35 6.1 1 8.4 1c2.35 0 4.05 1.45 4.3 3.4 1.1.35 1.8 1.4 1.8 2.75 0 1.7-.95 2.9-2.5 3.2" },
  { part: "arrow", as: "line", d: "M8 7v7", stone: true },
  { part: "arrow", as: "line", d: "M10.5 12L8.45 14.05Q8 14.66 7.55 14.05L5.5 12", stone: true },
]

/* The arrow drops out of the cloud. */
const motion: IconMotion = {
  cloud: settle(0.5),
  arrow: nudge(0, 1.2, { delay: 40 }),
}

function CloudDownloadIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CloudDownloadIcon }
