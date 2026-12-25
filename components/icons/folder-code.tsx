import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "folder", as: "body", d: "M4 2.5h1.75c.6 0 1.05.2 1.4.65l.7.85c.25.35.55.5 1 .5H12c1.65 0 2.5.85 2.5 2.5v4c0 1.65-.85 2.5-2.5 2.5H4c-1.65 0-2.5-.85-2.5-2.5V5C1.5 3.35 2.35 2.5 4 2.5Z", low: true },
  { part: "mark", as: "line", d: "M6.5 7.25L4.9 8.9l1.6 1.65M9.5 7.25l1.6 1.65-1.6 1.65", cut: true, stone: true },
]

/* The brackets open. */
const motion: IconMotion = {
  folder: settle(0.4),
  mark: stretch(1.15, "8px 8.9px"),
}

function FolderCodeIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FolderCodeIcon }
