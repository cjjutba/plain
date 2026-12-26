import { Icon, jiggle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "body", d: "M7.6 4.6a3 3 0 1 1 -6 0a3 3 0 1 1 6 0Z", low: true },
  { part: "left", as: "line", d: "M5.6 7.6l2 6.65" },
  { part: "left", as: "line", d: "M4.1 4.6h.1", cut: true },
  { part: "right", as: "body", d: "M14.3 6.25a2.9 2.9 0 1 1 -5.8 0a2.9 2.9 0 1 1 5.8 0Z", joined: true, stone: true },
  { part: "right", as: "line", d: "M10.5 9.1l-1.5 5.15" },
]

/* They are shaken. */
const motion: IconMotion = {
  left: jiggle(7, "7.5px 14px"),
  right: jiggle(7, "9px 14px"),
}

function MaracasIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MaracasIcon }
