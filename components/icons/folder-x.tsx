import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "folder", as: "body", d: "M4 2.5h1.75c.6 0 1.05.2 1.4.65l.7.85c.25.35.55.5 1 .5H12c1.65 0 2.5.85 2.5 2.5v4c0 1.65-.85 2.5-2.5 2.5H4c-1.65 0-2.5-.85-2.5-2.5V5C1.5 3.35 2.35 2.5 4 2.5Z", low: true },
  { part: "mark", as: "line", d: "M6.5 7.6l3 3M9.5 7.6l-3 3", cut: true, stone: true },
]

/* The cross makes a half turn on the folder. */
const motion: IconMotion = {
  folder: settle(0.4, { delay: 210 }),
  mark: turn(180, "8px 9.1px"),
}

function FolderXIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FolderXIcon }
