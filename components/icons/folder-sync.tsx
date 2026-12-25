import { Icon, settle, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "folder", as: "body", d: "M4 2.5h1.75c.6 0 1.05.2 1.4.65l.7.85c.25.35.55.5 1 .5H12c1.65 0 2.5.85 2.5 2.5v4c0 1.65-.85 2.5-2.5 2.5H4c-1.65 0-2.5-.85-2.5-2.5V5C1.5 3.35 2.35 2.5 4 2.5Z", low: true },
  { part: "mark", as: "line", d: "M5.4 8.4c.4-1.15 1.35-1.8 2.6-1.8 1 0 1.8.4 2.35 1.15M10.6 9.4c-.4 1.15-1.35 1.8-2.6 1.8-1 0-1.8-.4-2.35-1.15M10.5 6.5v1.35H9.2M5.5 11.3V9.95h1.3", cut: true, stone: true },
]

/* It syncs. */
const motion: IconMotion = {
  folder: settle(0.4),
  mark: turn(180, "8px 8.9px"),
}

function FolderSyncIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FolderSyncIcon }
