import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "pump", as: "line", d: "M8 5.25V1.75H5.25c-.85 0-1.25.4-1.25 1.25", stone: true },
  { part: "collar", as: "body", d: "M6.4 5.25h3.2c.25 0 .4 .15 .4 .4v.95c0 .25-.15 .4-.4 .4h-3.2c-.25 0-.4-.15-.4-.4v-.95c0-.25 .15-.4 .4-.4Z", joined: true },
  { part: "bottle", as: "body", d: "M5.75 7h4.5c1.4 0 2.25 .86 2.25 2.25v3c0 1.4-.85 2.25-2.25 2.25h-4.5c-1.39 0-2.25-.85-2.25-2.25v-3c0-1.39 .86-2.25 2.25-2.25Z", low: true, joined: true },
  { part: "label", as: "line", d: "M6.25 10.75h3.5", cut: true },
]

/* The pump is pressed. */
const giving = settle(0.3, { delay: 90 })
const motion: IconMotion = {
  pump: [giving, stretchY(0.72, "8px 5.25px")],
  collar: giving,
  bottle: giving,
  label: giving,
}

function LotionIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LotionIcon }
