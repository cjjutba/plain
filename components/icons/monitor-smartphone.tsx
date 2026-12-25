import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "screen", as: "body", d: "M4 2.5h8c1.65 0 2.5.85 2.5 2.5v.35H11c-1.35 0-2 .65-2 2v4.15H4c-1.65 0-2.5-.85-2.5-2.5V5C1.5 3.35 2.35 2.5 4 2.5Z", low: true, filled: true },
  { part: "screen", as: "line", d: "M8 11.5H4C2.35 11.5 1.5 10.65 1.5 9V5C1.5 3.35 2.35 2.5 4 2.5h7.5c1.05 0 1.75.35 2.1 1", lined: true },
  { part: "stand", as: "line", d: "M5 14h3", low: true },
  { part: "phone", as: "body", d: "M11.4 6h1.7c.87 0 1.4 .53 1.4 1.4v5.2c0 .87-.53 1.4-1.4 1.4h-1.7c-.87 0-1.4-.53-1.4-1.4v-5.2c0-.87 .53-1.4 1.4-1.4Z", stone: true },
]

/* The phone steps forward from the screen. */
const motion: IconMotion = {
  screen: settle(0.3),
  stand: settle(0.3),
  phone: nudge(0, -1),
}

function MonitorSmartphoneIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MonitorSmartphoneIcon }
