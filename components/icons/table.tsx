import { Icon, nudge, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "frame", as: "body", d: "M4.25 2.5h7.5c1.71 0 2.75 1.05 2.75 2.75v5.5c0 1.71-1.04 2.75-2.75 2.75h-7.5c-1.7 0-2.75-1.04-2.75-2.75v-5.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true, joined: true },
  { part: "column", as: "line", d: "M6.5 6.5v7", cut: true, stone: true },
  { part: "row", as: "line", d: "M1.5 6.5h13", lined: true, joined: true },
  { part: "row", as: "body", d: "M4.25 2.5h7.5c1.85 0 2.75.9 2.75 2.75V6.5h-13V5.25C1.5 3.4 2.4 2.5 4.25 2.5Z", over: true, filled: true },
]

/* The column is dragged wider and springs back, then the row does the same. */
const motion: IconMotion = {
  column: [nudge(1.7, 0), stretchY(0.857, "6.5px 13.5px", { delay: 80 })],
  row: stretchY(1.25, "8px 2.5px", { delay: 80 }),
  frame: settle(0.1),
}

function TableIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TableIcon }
