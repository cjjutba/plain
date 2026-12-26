import { Icon, nudge, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M2.5 2.5v4c0 2 1 3 3 3h8.25" },
  { part: "head", as: "line", d: "M10.5 6L13.55 9.05Q14.16 9.5 13.55 9.95L10.5 13", joined: true, stone: true },
]

/* The arrow turns the corner. */
const darting = nudge(1, 0)
const motion: IconMotion = {
  line: darting,
  head: [darting, stretch(0.92, "14.16px 8px", { delay: 50 })],
}

function CornerDownRightIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { CornerDownRightIcon }
