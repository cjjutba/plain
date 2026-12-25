import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rows", as: "line", d: "M1.5 3h13M1.5 8h6M1.5 13h6" },
  { part: "mark", as: "line", d: "M9.5 10.5h5", stone: true },
]

/* One is taken off. */
const motion: IconMotion = {
  rows: settle(0.2),
  mark: stretch(0.5, "12px 10.5px"),
}

function ListMinusIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ListMinusIcon }
