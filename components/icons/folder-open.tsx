import { Icon, lean, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "back", as: "body", d: "M4 2.5h1.75c.6 0 1.05.2 1.4.65l.7.85c.25.35.55.5 1 .5h2.4c1.5 0 2.25.75 2.25 2.25V11.5c0 1.3-.7 2-2 2H4c-1.65 0-2.5-.85-2.5-2.5V5C1.5 3.35 2.35 2.5 4 2.5Z", low: true },
  { part: "front", as: "body", d: "M5.1 7.5h8.3c1 0 1.5.75 1.2 1.7l-.85 2.6c-.4 1.15-1.15 1.7-2.4 1.7H3.2c-1.1 0-1.65-.8-1.25-1.85L3.1 8.8c.35-.9 1-1.3 2-1.3Z", over: true },
  { part: "stone", as: "line", d: "M8.5 10.5h2.5", cut: true, stone: true },
]

/* It leans further open and springs back. */
const motion: IconMotion = {
  front: lean(-8, "3px 13.5px"),
  stone: lean(-11, "3px 13.5px"),
  back: settle(0.3, { delay: 260 }),
}

function FolderOpenIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { FolderOpenIcon }
