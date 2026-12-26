import { Icon, act, nudge, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "mark", as: "line", d: "M1.5 11.5l3-6c.25-.45.65-.45.9 0l2.5 5c.25.45.65.45.9 0l4.7-7" },
  { part: "head", as: "line", d: "M10.25 2.75h2.6c.65 0 1 .35 1 1v2.6", joined: true, stone: true },
]

/* It draws back, darts off and the line stretches after its head. */
const darting = nudge(0.8, -0.8)
const motion: IconMotion = {
  mark: [darting, act({ scaleX: -0.1, scaleY: 0.08 }, "13.7px 2.9px")],
  head: darting,
}

function ArrowZigzagIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ArrowZigzagIcon }
