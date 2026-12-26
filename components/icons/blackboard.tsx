import { Icon, draw, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "board", as: "body", d: "M3.25 2h9.5c1.09 0 1.75 .67 1.75 1.75v5.5c0 1.09-.66 1.75-1.75 1.75h-9.5c-1.08 0-1.75-.66-1.75-1.75v-5.5c0-1.08 .67-1.75 1.75-1.75Z", low: true, joined: true },
  { part: "mark", as: "line", d: "M4.5 7.75l2-3 2 3M5.25 6.9h2.5M10.25 6.25h1.75", cut: true, stone: true },
  { part: "legs", as: "line", d: "M5 11l-1.25 3.5M11 11l1.25 3.5" },
]

/* The chalk writes. */
const motion: IconMotion = {
  board: settle(0.2),
  mark: draw(),
  legs: settle(0.1),
}

function BlackboardIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BlackboardIcon }
