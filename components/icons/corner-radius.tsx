import { Icon, settle, twist, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "mark", as: "line", d: "M2.5 13.5V9c0-4.25 2.25-6.5 6.5-6.5h4.5", stone: true },
  { part: "dots", as: "line", d: "M13.5 6v.1M13.5 9.75v.1M13.5 13.5h.1M9.75 13.5h.1M6 13.5h.1" },
]

/* The corner bends. */
const motion: IconMotion = {
  mark: twist(8, "13.5px 13.5px"),
  dots: settle(0.2),
}

function CornerRadiusIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CornerRadiusIcon }
