import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "folder", as: "body", d: "M4 2.5h1.75c.6 0 1.05.2 1.4.65l.7.85c.25.35.55.5 1 .5H12c1.65 0 2.5.85 2.5 2.5v4c0 1.65-.85 2.5-2.5 2.5H4c-1.65 0-2.5-.85-2.5-2.5V5C1.5 3.35 2.35 2.5 4 2.5Z", low: true },
  { part: "mark", as: "body", d: "M8 5.6C8.48 7.69 8.91 8.12 11 8.6C8.91 9.08 8.48 9.51 8 11.6C7.52 9.51 7.09 9.08 5 8.6C7.09 8.12 7.52 7.69 8 5.6Z", cut: true, stone: true },
]

/* It tidies up. */
const motion: IconMotion = {
  folder: settle(0.4),
  mark: turn(90, "8px 8.6px"),
}

function FolderSparkleIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FolderSparkleIcon }
