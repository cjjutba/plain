import { Icon, lean, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "folder", as: "body", d: "M4.5 2.75h1.4c.7 0 1.2.25 1.65.8l.5.65c.3.4.65.55 1.15.55h2.05c1.8 0 3 1.2 3 3v1c0 3-1.75 4.75-4.75 4.75h-3c-3 0-4.75-1.75-4.75-4.75v-3c0-1.8 1.2-3 2.75-3Z" },
  { part: "plus", as: "line", d: "M8 6.9v4M6 8.9h4", cut: true, stone: true },
]

/* It leans open with the plus on its front and springs shut. */
const motion: IconMotion = {
  folder: lean(-7, "2px 13.5px"),
  plus: turn(90, "8px 8.9px"),
}

function FolderPlusIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FolderPlusIcon }
