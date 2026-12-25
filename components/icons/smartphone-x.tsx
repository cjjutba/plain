import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "phone", as: "body", d: "M5.75 1.5h4.5c1.4 0 2.25 .86 2.25 2.25v8.5c0 1.4-.85 2.25-2.25 2.25h-4.5c-1.39 0-2.25-.85-2.25-2.25v-8.5c0-1.39 .86-2.25 2.25-2.25Z", low: true },
  { part: "mark", as: "line", d: "M6.25 6.25l3.5 3.5M9.75 6.25l-3.5 3.5", cut: true, stone: true },
]

/* The phone is taken off. */
const motion: IconMotion = {
  phone: settle(0.3),
  mark: pop(0.6),
}

function SmartphoneXIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SmartphoneXIcon }
