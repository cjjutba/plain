import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "folder", as: "body", d: "M4 2.5h1.75c.6 0 1.05.2 1.4.65l.7.85c.25.35.55.5 1 .5H12c1.65 0 2.5.85 2.5 2.5v4c0 1.65-.85 2.5-2.5 2.5H4c-1.65 0-2.5-.85-2.5-2.5V5C1.5 3.35 2.35 2.5 4 2.5Z", low: true },
  { part: "hill", as: "line", d: "M4.25 11.25l2.25-2.5 1.75 1.75 1.25-1.25 2.25 2", cut: true },
  { part: "mark", as: "line", d: "M10.25 7.25h.1", cut: true, stone: true },
]

/* The sun comes up. */
const motion: IconMotion = {
  folder: settle(0.4),
  mark: nudge(0, -0.6),
  hill: settle(0.3),
}

function FolderImageIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FolderImageIcon }
