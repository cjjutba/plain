import { Icon, settle, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "rows", as: "line", d: "M1.5 3h13M1.5 8h6M1.5 13h6" },
  { part: "note", as: "body", d: "M12.25 12.75a1.75 1.75 0 1 1 -3.5 0a1.75 1.75 0 1 1 3.5 0Z", stone: true },
  { part: "note", as: "line", d: "M12.25 12.75V6.75c.6 1 1.3 1.4 2.25 1.5", stone: true },
]

/* The note plays. */
const motion: IconMotion = {
  rows: settle(0.2),
  note: swing(8, "10.5px 13px"),
}

function ListMusicIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ListMusicIcon }
