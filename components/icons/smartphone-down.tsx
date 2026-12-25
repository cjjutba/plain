import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "phone", as: "body", d: "M5.75 1.5h4.5c1.4 0 2.25 .86 2.25 2.25v8.5c0 1.4-.85 2.25-2.25 2.25h-4.5c-1.39 0-2.25-.85-2.25-2.25v-8.5c0-1.39 .86-2.25 2.25-2.25Z", low: true },
  { part: "mark", as: "line", d: "M8 5.25v5.25M10 8.65L8.45 10.2Q8 10.81 7.55 10.2L6 8.65", cut: true, stone: true },
]

/* The app comes down. */
const motion: IconMotion = {
  phone: settle(0.3),
  mark: nudge(0, 0.9),
}

function SmartphoneDownIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SmartphoneDownIcon }
