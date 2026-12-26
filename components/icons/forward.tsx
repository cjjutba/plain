import { Icon, nudge, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "line", as: "line", d: "M1.5 13.5v-1c0-3.6 2.2-6 5.75-6H14" },
  { part: "head", as: "line", d: "M10.25 2.5L13.8 6.05Q14.41 6.5 13.8 6.95L10.25 10.5", joined: true, stone: true },
]

/* It draws back, pushes on to the next person and springs home. */
const darting = nudge(1.4, 0)
const motion: IconMotion = {
  line: darting,
  head: [darting, stretchY(0.9, "14px 6.5px", { delay: 50 })],
}

function ForwardIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ForwardIcon }
