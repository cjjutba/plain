import { Icon, draw, settle, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "posts", as: "line", d: "M4.75 10.5v4M11.25 10.5v4" },
  { part: "board", as: "body", d: "M3.75 2h8.5c1.4 0 2.25 .86 2.25 2.25v4c0 1.4-.85 2.25-2.25 2.25h-8.5c-1.39 0-2.25-.85-2.25-2.25v-4c0-1.39 .86-2.25 2.25-2.25Z", low: true, joined: true },
  { part: "mark", as: "line", d: "M4.75 5h6.5", cut: true, stone: true },
  { part: "line", as: "line", d: "M4.75 7.5h3.5", cut: true },
]

/* It lights up at night. */
const motion: IconMotion = {
  posts: settle(0.1),
  board: settle(0.2),
  mark: draw(),
  line: draw({ delay: 120 }),
}

function BillboardIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BillboardIcon }
