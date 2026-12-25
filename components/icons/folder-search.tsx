import { Icon, drift, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "folder", as: "body", d: "M4 2.5h1.75c.6 0 1.05.2 1.4.65l.7.85c.25.35.55.5 1 .5H12c1.65 0 2.5.85 2.5 2.5v4c0 1.65-.85 2.5-2.5 2.5H4c-1.65 0-2.5-.85-2.5-2.5V5C1.5 3.35 2.35 2.5 4 2.5Z", low: true },
  { part: "mark", as: "line", d: "M9.25 8.5a1.75 1.75 0 1 1 -3.5 0a1.75 1.75 0 1 1 3.5 0ZM8.75 9.75l1.35 1.35", cut: true, stone: true },
]

/* It looks for something. */
const motion: IconMotion = {
  folder: settle(0.4),
  mark: drift(0.7),
}

function FolderSearchIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FolderSearchIcon }
