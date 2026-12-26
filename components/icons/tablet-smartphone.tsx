import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tablet", as: "body", d: "M4 1.5h5c1.55 0 2.5.95 2.5 2.5v.5H11c-1.75 0-2.75 1-2.75 2.75v7.25H4c-1.55 0-2.5-.95-2.5-2.5V4c0-1.55.95-2.5 2.5-2.5Z", low: true },
  { part: "phone", as: "body", d: "M11.25 6h1.75c.93 0 1.5 .57 1.5 1.5v5.5c0 .93-.57 1.5-1.5 1.5h-1.75c-.93 0-1.5-.57-1.5-1.5v-5.5c0-.93 .57-1.5 1.5-1.5Z", stone: true },
  { part: "bar", as: "line", d: "M11.9 12.25h.45", cut: true },
]

/* The phone leans in. */
const motion: IconMotion = {
  tablet: settle(0.3),
  phone: nudge(-0.35, -0.6),
  bar: nudge(-0.35, -0.6),
}

function TabletSmartphoneIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TabletSmartphoneIcon }
