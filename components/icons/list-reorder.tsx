import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rows", as: "line", d: "M1.5 3h7M1.5 8h7M1.5 13h7" },
  { part: "mark", as: "line", d: "M12.25 3v10M10.35 4.6l1.9-1.9 1.9 1.9M10.35 11.4l1.9 1.9 1.9-1.9", stone: true },
]

/* A row moves up. */
const motion: IconMotion = {
  rows: settle(0.2),
  mark: nudge(0, -0.9),
}

function ListReorderIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ListReorderIcon }
