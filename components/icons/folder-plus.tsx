import { Icon, lean, turn, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "folder", as: "body", d: "M4 2.5h1.75c.6 0 1.05.2 1.4.65l.7.85c.25.35.55.5 1 .5H12c1.65 0 2.5.85 2.5 2.5v4c0 1.65-.85 2.5-2.5 2.5H4c-1.65 0-2.5-.85-2.5-2.5V5C1.5 3.35 2.35 2.5 4 2.5Z", low: true },
  { part: "plus", as: "line", d: "M8 7.25v4M6 9.25h4", cut: true, stone: true },
]

/* It leans open with the plus on its front and springs shut. */
const motion: IconMotion = {
  folder: lean(-7, "2px 13.5px"),
  plus: turn(90, "8px 9.25px"),
}

function FolderPlusIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FolderPlusIcon }
