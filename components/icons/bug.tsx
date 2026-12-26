import { Icon, nudge, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "line", d: "M4.6 7.6L2 6.25M4.5 10.25h-3M4.9 12.5l-2.4 1.6", low: true },
  { part: "right", as: "line", d: "M11.4 7.6L14 6.25M11.5 10.25h3M11.1 12.5l2.4 1.6", low: true },
  { part: "feelers", as: "line", d: "M6.4 4.85C6.3 3.5 5.8 2.5 4.9 1.75M9.6 4.85c.1-1.35.6-2.35 1.5-3.1", low: true },
  { part: "body", as: "body", d: "M8 4.5h0c2.03 0 3.5 1.47 3.5 3.5v3c0 2.03-1.47 3.5-3.5 3.5h0c-2.03 0-3.5-1.47-3.5-3.5v-3c0-2.03 1.47-3.5 3.5-3.5Z", joined: true },
  { part: "spots", as: "line", d: "M8 8v6.5", cut: true, through: true, stone: true },
]

/* The legs scuttle, one side after the other, and the body bobs along. */
const bobbing = nudge(0, -0.6)
const motion: IconMotion = {
  left: [bobbing, swing(6, "4.5px 10px")],
  right: [bobbing, swing(-6, "11.5px 10px", { delay: 60 })],
  body: bobbing,
  spots: bobbing,
  feelers: [bobbing, swing(7, "8px 4.8px", { delay: 40 })],
}

function BugIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BugIcon }
