import { Icon, nudge, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M13.75 5.5h-8a4 4 0 0 0 0 8H9.5" },
  { part: "head", as: "line", d: "M10.5 2L13.55 5.05Q14.16 5.5 13.55 5.95L10.5 9", joined: true, stone: true },
]

/* It winds back and takes a step on round the bend. */
const darting = nudge(1.2, 0)
const motion: IconMotion = {
  line: darting,
  head: [darting, stretch(0.9, "14.16px 5.5px", { delay: 50 })],
}

function RedoIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { RedoIcon }
