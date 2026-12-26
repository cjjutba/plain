import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "phone", as: "body", d: "M5.75 1.5h4.5c1.4 0 2.25 .86 2.25 2.25v8.5c0 1.4-.85 2.25-2.25 2.25h-4.5c-1.39 0-2.25-.85-2.25-2.25v-8.5c0-1.39 .86-2.25 2.25-2.25Z", low: true },
  { part: "shackle", as: "line", d: "M6.75 7.5v-.85a1.25 1.25 0 0 1 2.5 0v.85", cut: true },
  { part: "mark", as: "body", d: "M6.65 7.5h2.7c.56 0 .9 .34 .9 .9v1.45c0 .56-.34 .9-.9 .9h-2.7c-.56 0-.9-.34-.9-.9v-1.45c0-.56 .34-.9 .9-.9Z", cut: true, joined: true, stone: true },
]

/* The lock clicks shut. */
const settling = settle(0.4)
const motion: IconMotion = {
  phone: settling,
  shackle: [settling, stretchY(0.72, "8px 7.5px")],
  mark: settling,
}

function SmartphoneLockIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SmartphoneLockIcon }
