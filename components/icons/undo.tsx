import { Icon, nudge, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M2.25 5.5h8a4 4 0 0 1 0 8H6.5" },
  { part: "head", as: "line", d: "M5.5 9L2.45 5.95Q1.84 5.5 2.45 5.05L5.5 2", joined: true, stone: true },
]

/* It winds forward and takes a step back round the bend. */
const darting = nudge(-1.2, 0)
const motion: IconMotion = {
  line: darting,
  head: [darting, stretch(0.9, "1.84px 5.5px", { delay: 50 })],
}

function UndoIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { UndoIcon }
