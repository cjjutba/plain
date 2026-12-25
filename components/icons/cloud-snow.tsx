import { Icon, drift, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cloud", as: "body", d: "M4.6 10C2.75 10 1.5 8.9 1.5 7.25c0-1.4.95-2.4 2.4-2.65C4.3 2.7 5.95 1.5 8.25 1.5c2.45 0 4.05 1.25 4.35 3.2 1.2.35 1.9 1.25 1.9 2.5 0 1.65-1.25 2.8-3.1 2.8Z", low: true },
  { part: "fall", as: "line", d: "M4.75 12.05v1.9M3.8 13h1.9M8.25 12.65v1.9M7.3 13.6h1.9M11.75 12.05v1.9M10.8 13h1.9", stone: true },
]

/* The flakes drift down. */
const motion: IconMotion = {
  cloud: drift(0.6),
  fall: nudge(0, 0.9),
}

function CloudSnowIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CloudSnowIcon }
