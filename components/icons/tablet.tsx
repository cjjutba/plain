import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tablet", as: "body", d: "M5.25 1.75h5.5c1.8 0 3 1.2 3 3v5.5c0 2.52-1.48 4-4 4h-3.5c-2.52 0-4-1.48-4-4v-5.5c0-1.8 1.2-3 3-3Z" },
  { part: "bar", as: "line", d: "M6.4 11.6c1.05.2 2.15.2 3.2 0", cut: true, stone: true },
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
