import { Icon, draw, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "outer", as: "line", d: "M1.5 6.25c3.7-3.65 9.3-3.65 13 0" },
  { part: "inner", as: "line", d: "M4 9.1c2.3-2.2 5.7-2.2 8 0" },
  { part: "dot", as: "dot", d: "M9 12.25a1 1 0 1 1 -2 0a1 1 0 1 1 2 0Z" },
  { part: "slash", as: "line", d: "M2.5 2l11 12", over: true, stone: true },
]

/* The line is drawn across the waves. */
const motion: IconMotion = {
  outer: pop(0.95, "8px 12px"),
  inner: pop(0.95, "8px 12px"),
  dot: pop(0.9, "8px 12px"),
  slash: draw(),
}

function WifiOffIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WifiOffIcon }
