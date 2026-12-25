import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "phone", as: "body", d: "M5.75 1.5h4.5c1.4 0 2.25 .86 2.25 2.25v8.5c0 1.4-.85 2.25-2.25 2.25h-4.5c-1.39 0-2.25-.85-2.25-2.25v-8.5c0-1.39 .86-2.25 2.25-2.25Z", low: true },
  { part: "mark", as: "line", d: "M8.75 4.75L6.4 8.1h3.2L7.25 11.4", cut: true, stone: true },
]

/* The bolt lights up. */
const motion: IconMotion = {
  phone: settle(0.3),
  mark: pop(1.25, "8px 8px"),
}

function SmartphoneChargingIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SmartphoneChargingIcon }
