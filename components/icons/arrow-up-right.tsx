import { Icon, nudge, pop, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "shaft", as: "line", d: "M4 12l7.6-7.6" },
  { part: "head", as: "line", d: "M5.5 4H11c.65 0 1 .35 1 1v5.5", joined: true, stone: true },
]

/* It draws back, darts out by the corner and springs home. */
const darting = nudge(1.3, -1.3)
const motion: IconMotion = {
  shaft: [darting, pop(0.92, "12px 4px")],
  head: darting,
}

function ArrowUpRightIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ArrowUpRightIcon }
