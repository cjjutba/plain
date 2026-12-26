import { Icon, pop, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "mouse", as: "body", d: "M8 1.5h0c2.79 0 4.5 1.71 4.5 4.5v4c0 2.79-1.71 4.5-4.5 4.5h0c-2.79 0-4.5-1.71-4.5-4.5v-4c0-2.79 1.71-4.5 4.5-4.5Z", low: true, joined: true },
  { part: "line", as: "line", d: "M8 1.75V7M3.75 7h8.5", cut: true },
  { part: "mark", as: "dot", d: "M10.95 4.75a.85 .85 0 1 1 -1.7 0a.85 .85 0 1 1 1.7 0Z", cut: true, stone: true },
]

/* The right button goes down. */
const motion: IconMotion = {
  mouse: settle(0.4),
  line: settle(0.4),
  mark: pop(1.5, "10.1px 4.75px"),
}

function MouseRightIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { MouseRightIcon }
