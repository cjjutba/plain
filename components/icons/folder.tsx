import { Icon, lean, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "folder", as: "body", d: "M4 2.5h1.75c.6 0 1.05.2 1.4.65l.7.85c.25.35.55.5 1 .5H12c1.65 0 2.5.85 2.5 2.5v4c0 1.65-.85 2.5-2.5 2.5H4c-1.65 0-2.5-.85-2.5-2.5V5C1.5 3.35 2.35 2.5 4 2.5Z", low: true, joined: true },
  { part: "stone", as: "line", d: "M1.5 7.5h13", lined: true, stone: true },
  { part: "stone", as: "body", d: "M3 7.25h10c.93 0 1.5 .57 1.5 1.5v2.25c0 1.55-.95 2.5-2.5 2.5h-8c-1.55 0-2.5-.95-2.5-2.5v-2.25c0-.93 .57-1.5 1.5-1.5Z", over: true, filled: true },
]

/* It leans open and springs shut, and the stone knocks. */
const motion: IconMotion = {
  folder: lean(-7, "2px 13.5px"),
  stone: lean(-10, "2px 13.5px"),
}

function FolderIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FolderIcon }
