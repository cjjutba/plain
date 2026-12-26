import { Icon, nudge, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M3 14V7.25C3 4.9 4.9 3 7.25 3s4.25 1.9 4.25 4.25V11" },
  { part: "head", as: "line", d: "M14.5 8.75L11.95 11.3Q11.5 11.91 11.05 11.3L8.5 8.75", joined: true, stone: true },
]

/* It turns back. */
const darting = nudge(0, 0.8)
const motion: IconMotion = {
  line: darting,
  head: [darting, stretchY(0.9, "8px 11.5px", { delay: 50 })],
}

function UTurnRightIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { UTurnRightIcon }
