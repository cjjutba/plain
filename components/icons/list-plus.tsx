import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rows", as: "line", d: "M1.5 3h13M1.5 8h6M1.5 13h6" },
  { part: "mark", as: "line", d: "M12 8v5M9.5 10.5h5", stone: true },
]

/* One more is added. */
const motion: IconMotion = {
  rows: settle(0.2),
  mark: turn(90, "12px 10.5px"),
}

function ListPlusIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ListPlusIcon }
