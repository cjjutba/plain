import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rows", as: "line", d: "M1.5 3h13M1.5 8h6M1.5 13h6" },
  { part: "mark", as: "body", d: "M9.75 8.1c0-.6.5-.9 1-.6l3.35 2.15c.45.3.45.9 0 1.2l-3.35 2.15c-.5.3-1 0-1-.6Z", stone: true },
]

/* It starts to play. */
const motion: IconMotion = {
  rows: settle(0.2),
  mark: nudge(0.7, 0),
}

function ListVideoIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ListVideoIcon }
