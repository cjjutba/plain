import { Icon, nudge, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "folder", as: "body", d: "M4 2.5h1.75c.6 0 1.05.2 1.4.65l.7.85c.25.35.55.5 1 .5H12c1.65 0 2.5.85 2.5 2.5v4c0 1.65-.85 2.5-2.5 2.5H4c-1.65 0-2.5-.85-2.5-2.5V5C1.5 3.35 2.35 2.5 4 2.5Z", low: true },
  { part: "mark", as: "body", d: "M9.2 7.4a1.2 1.2 0 1 1 -2.4 0a1.2 1.2 0 1 1 2.4 0Z", cut: true, stone: true },
  { part: "mark", as: "line", d: "M5.75 11.1c.2-1.1 1-1.6 2.25-1.6s2.05.5 2.25 1.6", cut: true, stone: true },
]

/* Someone is in it. */
const motion: IconMotion = {
  folder: settle(0.4),
  mark: nudge(0, -0.6),
}

function FolderUserIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FolderUserIcon }
