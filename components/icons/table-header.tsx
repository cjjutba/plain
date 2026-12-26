import { Icon, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "frame", as: "body", d: "M4.25 2.5h7.5c1.71 0 2.75 1.05 2.75 2.75v5.5c0 1.71-1.04 2.75-2.75 2.75h-7.5c-1.7 0-2.75-1.04-2.75-2.75v-5.5c0-1.7 1.05-2.75 2.75-2.75Z", low: true, joined: true },
  { part: "mark", as: "line", d: "M4.5 4.5h7", cut: true, stone: true },
  { part: "lines", as: "line", d: "M1.75 6.5h12.5M1.75 10h12.5", cut: true },
]

/* The header stands out. */
const motion: IconMotion = {
  frame: settle(0.2),
  mark: stretch(0.5, "4.5px 4.5px"),
  lines: settle(0.2),
}

function TableHeaderIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { TableHeaderIcon }
