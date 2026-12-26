import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "screen", as: "body", d: "M4 2.5h8c1.55 0 2.5 .95 2.5 2.5v4c0 1.55-.95 2.5-2.5 2.5h-8c-1.55 0-2.5-.95-2.5-2.5v-4c0-1.55 .95-2.5 2.5-2.5Z", joined: true },
  { part: "stand", as: "line", d: "M8 11.5v3M5.5 14.5h5", low: true, stone: true },
]

/* The screen dips on its stand, which spreads under the weight. */
const dipping = settle(0.5)
const motion: IconMotion = {
  screen: dipping,
  stand: [dipping, stretch(1.2, "8px 14px")],
}

function MonitorIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MonitorIcon }
