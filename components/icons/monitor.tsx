import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "screen", as: "body", d: "M4 2.5h8c1.55 0 2.5 .95 2.5 2.5v4c0 1.55-.95 2.5-2.5 2.5h-8c-1.55 0-2.5-.95-2.5-2.5v-4c0-1.55 .95-2.5 2.5-2.5Z" },
  { part: "stand", as: "line", d: "M8 11.5v3M5.5 14.5h5", low: true, stone: true },
]

/* The screen dips on its stand, which spreads under the weight. */
const motion: IconMotion = {
  screen: settle(0.9),
  stand: stretch(1.25, "8px 14px", { delay: 60 }),
}

function MonitorIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MonitorIcon }
