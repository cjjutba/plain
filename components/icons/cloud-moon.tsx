import { Icon, drift, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "moon", as: "body", d: "M10.6 1.4c.4-.1.65.25.5.6-.95 2.2.75 4.4 3 3.9.4-.1.7.25.55.65-.6 1.7-2 2.7-3.9 2.7C8.4 9.25 7 7.7 7 5.6c0-2.1 1.45-3.75 3.6-4.2Z", low: true, stone: true },
  { part: "cloud", as: "body", d: "M4.22 14.1C2.62 14.1 1.49 13.01 1.49 11.54c0-1.3 .84-2.27 2.1-2.52C3.93 7.04 5.35 5.7 7.29 5.7c1.97 0 3.4 1.34 3.61 3.28c.92 .29 1.51 1.18 1.51 2.31c0 1.68-1.13 2.81-2.81 2.81Z", over: true },
]

/* The moon comes out from behind the cloud. */
const motion: IconMotion = {
  moon: swing(-10, "11px 5.5px"),
  cloud: drift(-0.5),
}

function CloudMoonIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CloudMoonIcon }
