import { Icon, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "tip", as: "line", d: "M8 1.25v1" },
  { part: "canopy", as: "body", d: "M8 2.25c3.7 0 6.5 2.5 6.5 6 0 .35-.15.5-.5.5H2c-.35 0-.5-.15-.5-.5 0-3.5 2.8-6 6.5-6Z", low: true, joined: true },
  { part: "ribs", as: "line", d: "M8 2.5C6.4 4.1 5.5 6 5.5 8.5M8 2.5c1.6 1.6 2.5 3.5 2.5 6", cut: true, joined: true },
  { part: "handle", as: "line", d: "M8 8.75v4a1.75 1.75 0 0 0 3.5 0v-.25", stone: true },
]

/* It opens and gives in the wind. */
const motion: IconMotion = {
  tip: swing(7, "8px 13px"),
  canopy: swing(7, "8px 13px"),
  ribs: swing(7, "8px 13px"),
  handle: swing(7, "8px 13px"),
}

function UmbrellaIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { UmbrellaIcon }
