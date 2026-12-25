import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rows", as: "line", d: "M1.5 3.5h13M6.5 12.5h3" },
  { part: "mark", as: "line", d: "M4 8h8", stone: true },
]

/* It narrows down. */
const motion: IconMotion = {
  rows: settle(0.2),
  mark: stretch(0.6),
}

function ListFilterIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ListFilterIcon }
