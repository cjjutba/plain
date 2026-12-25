import { Icon, draw, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "folder", as: "body", d: "M4 2.5h1.75c.6 0 1.05.2 1.4.65l.7.85c.25.35.55.5 1 .5H12c1.65 0 2.5.85 2.5 2.5v4c0 1.65-.85 2.5-2.5 2.5H4c-1.65 0-2.5-.85-2.5-2.5V5C1.5 3.35 2.35 2.5 4 2.5Z", low: true },
  { part: "mark", as: "line", d: "M6.9 10.6a.9 .9 0 1 1 -1.8 0a.9 .9 0 1 1 1.8 0ZM10.9 8a.9 .9 0 1 1 -1.8 0a.9 .9 0 1 1 1.8 0ZM6 6.75v2.9M9.1 8.1c-1.6 0-2.5.4-3 1.5", cut: true, stone: true },
]

/* The branch grows. */
const motion: IconMotion = {
  folder: settle(0.4),
  mark: draw(),
}

function FolderGitIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FolderGitIcon }
