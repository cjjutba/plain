import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "phone", as: "body", d: "M5.75 1.5h4.5c1.4 0 2.25 .86 2.25 2.25v8.5c0 1.4-.85 2.25-2.25 2.25h-4.5c-1.39 0-2.25-.85-2.25-2.25v-8.5c0-1.39 .86-2.25 2.25-2.25Z", low: true },
  { part: "mark", as: "line", d: "M6.25 9.75c.75-1.1.75-2.4 0-3.5M8.4 11c1.35-1.85 1.35-4.15 0-6", cut: true, stone: true },
]

/* The signal spreads. */
const motion: IconMotion = {
  phone: settle(0.3),
  mark: nudge(0.7, 0),
}

function SmartphoneNfcIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SmartphoneNfcIcon }
