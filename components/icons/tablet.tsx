import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tablet", as: "body", d: "M5 1.5h6c1.55 0 2.5 .95 2.5 2.5v8c0 1.55-.95 2.5-2.5 2.5h-6c-1.55 0-2.5-.95-2.5-2.5v-8c0-1.55 .95-2.5 2.5-2.5Z", low: true },
  { part: "bar", as: "line", d: "M6.5 11.75h3", cut: true, stone: true },
]

/* It tips over on to its side and springs upright. */
const motion: IconMotion = {
  tablet: swing(12, "12px 14px"),
  bar: swing(12, "12px 14px"),
}

function TabletIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TabletIcon }
