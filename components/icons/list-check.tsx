import { Icon, draw, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rows", as: "line", d: "M1.5 3h13M1.5 8h6M1.5 13h6" },
  { part: "mark", as: "line", d: "M9.5 10.94l1.69 1.69 3.31 -3.75", stone: true },
]

/* It is ticked off. */
const motion: IconMotion = {
  rows: settle(0.2),
  mark: draw(),
}

function ListCheckIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ListCheckIcon }
