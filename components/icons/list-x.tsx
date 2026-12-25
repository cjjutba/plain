import { Icon, jiggle, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rows", as: "line", d: "M1.5 3h13M1.5 8h6M1.5 13h6" },
  { part: "mark", as: "line", d: "M10 8.5l4 4M14 8.5l-4 4", stone: true },
]

/* The list is cleared. */
const motion: IconMotion = {
  rows: settle(0.2),
  mark: jiggle(10, "12px 10.5px"),
}

function ListXIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ListXIcon }
