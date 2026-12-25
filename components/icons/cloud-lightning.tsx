import { Icon, drift, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "cloud", as: "body", d: "M4.6 10C2.75 10 1.5 8.9 1.5 7.25c0-1.4.95-2.4 2.4-2.65C4.3 2.7 5.95 1.5 8.25 1.5c2.45 0 4.05 1.25 4.35 3.2 1.2.35 1.9 1.25 1.9 2.5 0 1.65-1.25 2.8-3.1 2.8Z", low: true },
  { part: "fall", as: "body", d: "M9.19 7.63C9.26 7.4 9.21 7.37 9.05 7.56L6.27 11.03C6.04 11.32 6.13 11.5 6.5 11.5L7.8 11.5C7.92 11.5 7.98 11.57 7.94 11.69L7.01 14.82C6.94 15.05 6.99 15.08 7.14 14.88L10.23 10.88C10.46 10.58 10.37 10.4 10 10.4L8.6 10.4C8.48 10.4 8.42 10.33 8.45 10.21Z", over: true, stone: true },
]

/* The bolt strikes. */
const motion: IconMotion = {
  cloud: drift(0.6),
  fall: nudge(0, 1),
}

function CloudLightningIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CloudLightningIcon }
