import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "lantern", as: "body", d: "M5.75 2.75h4.5c2.75.6 4.25 2.1 4.25 4s-1.5 3.4-4.25 4h-4.5c-2.75-.6-4.25-2.1-4.25-4s1.5-3.4 4.25-4Z", low: true, joined: true },
  { part: "cord", as: "line", d: "M8 1v1.75M6 2.75h4" },
  { part: "ribs", as: "line", d: "M6.25 3c-1 2.4-1 5.1 0 7.5M9.75 3c1 2.4 1 5.1 0 7.5", cut: true, joined: true },
  { part: "tassel", as: "line", d: "M8 10.75v4M6.5 12.75v1M9.5 12.75v1", stone: true },
]

/* It sways. */
const motion: IconMotion = {
  cord: swing(6, "8px 1px"),
  lantern: swing(6, "8px 1px"),
  ribs: swing(6, "8px 1px"),
  tassel: swing(6, "8px 1px"),
}

function PaperLanternIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { PaperLanternIcon }
