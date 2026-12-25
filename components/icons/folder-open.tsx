import { Icon, lean, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "back", as: "body", d: "M12.6 7V6.5c0-1.3-.8-2.1-2.1-2.1H9c-.5 0-.85-.15-1.15-.55l-.5-.6c-.4-.5-.9-.75-1.55-.75H4.2c-1.55 0-2.45.95-2.45 2.6v4.5" },
  { part: "front", as: "body", d: "M5.6 7h7.2c1.35 0 2 .95 1.55 2.3l-.55 1.7c-.55 1.75-1.6 2.5-3.5 2.5H4.2c-1.7 0-2.6-1.15-2.1-2.75l.8-2.1C3.3 7.5 4.2 7 5.6 7Z", over: true },
  { part: "stone", as: "dot", d: "M9.45 10.2a1.15 1.15 0 1 0 2.3 0a1.15 1.15 0 1 0 -2.3 0Z", cut: true, stone: true },
]

/* It leans further open and springs back. */
const motion: IconMotion = {
  front: lean(-8, "3px 13.5px"),
  stone: lean(-11, "3px 13.5px"),
}

function FolderOpenIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FolderOpenIcon }
