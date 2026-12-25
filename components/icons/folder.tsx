import { Icon, lean, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "folder", as: "body", d: "M4.5 2.75h1.4c.7 0 1.2.25 1.65.8l.5.65c.3.4.65.55 1.15.55h2.05c1.8 0 3 1.2 3 3v1c0 3-1.75 4.75-4.75 4.75h-3c-3 0-4.75-1.75-4.75-4.75v-3c0-1.8 1.2-3 2.75-3Z" },
  { part: "stone", as: "dot", d: "M9.69 8.1a1.21 1.21 0 1 0 2.42 0a1.21 1.21 0 1 0 -2.41 0Z", cut: true, stone: true },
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
