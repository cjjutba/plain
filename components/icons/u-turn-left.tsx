import { Icon, nudge, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M13 14V7.25C13 4.9 11.1 3 8.75 3S4.5 4.9 4.5 7.25V11" },
  { part: "head", as: "line", d: "M7.5 8.75L4.95 11.3Q4.5 11.91 4.05 11.3L1.5 8.75", joined: true, stone: true },
]

/* It turns back. */
const darting = nudge(0, 0.8)
const motion: IconMotion = {
  line: darting,
  head: [darting, stretchY(0.9, "8px 11.5px", { delay: 50 })],
}

function UTurnLeftIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { UTurnLeftIcon }
