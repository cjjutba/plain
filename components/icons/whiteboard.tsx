import { Icon, draw, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "board", as: "body", d: "M3.25 1.5h9.5c1.09 0 1.75 .67 1.75 1.75v5c0 1.09-.66 1.75-1.75 1.75h-9.5c-1.08 0-1.75-.66-1.75-1.75v-5c0-1.08 .67-1.75 1.75-1.75Z", low: true, joined: true },
  { part: "drawing", as: "line", d: "M4.25 6.75C5.5 4 6.75 4 7.5 5.75s2 1.75 4-.75", cut: true, stone: true },
  { part: "legs", as: "line", d: "M5.25 10l-1.5 4.5M10.75 10l1.5 4.5" },
]

/* A line is drawn on it. */
const motion: IconMotion = {
  board: settle(0.2),
  drawing: draw(),
  legs: settle(0.1),
}

function WhiteboardIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { WhiteboardIcon }
