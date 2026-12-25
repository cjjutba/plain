import { Icon, drift, shift, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cloud", as: "body", d: "M4.6 10C2.75 10 1.5 8.9 1.5 7.25c0-1.4.95-2.4 2.4-2.65C4.3 2.7 5.95 1.5 8.25 1.5c2.45 0 4.05 1.25 4.35 3.2 1.2.35 1.9 1.25 1.9 2.5 0 1.65-1.25 2.8-3.1 2.8Z", low: true },
  { part: "fall", as: "line", d: "M3 12.25h10M5 14.5h6", stone: true },
]

/* The mist slides by. */
const motion: IconMotion = {
  cloud: drift(0.6),
  fall: shift(1, 0),
}

function CloudFogIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CloudFogIcon }
