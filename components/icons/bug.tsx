import { Icon, hop, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "left", as: "line", d: "M4.4 7.4L2 6.2M4.25 10H1.6M4.9 12.2l-1.9 1.4" },
  { part: "right", as: "line", d: "M11.6 7.4L14 6.2M11.75 10h2.65M11.1 12.2l1.9 1.4" },
  { part: "feelers", as: "line", d: "M6.4 4.4L5.2 2M9.6 4.4L10.8 2" },
  { part: "body", as: "body", d: "M7.7 4.5h.6c1.98 0 3.3 1.32 3.3 3.3v2.75c0 2.24-1.31 3.55-3.55 3.55h-.1c-2.24 0-3.55-1.31-3.55-3.55v-2.75c0-1.98 1.32-3.3 3.3-3.3Z" },
  { part: "spots", as: "dot", d: "M6.62 9.4a1.38 1.38 0 1 0 2.76 0a1.38 1.38 0 1 0 -2.76 0Z", cut: true, stone: true },
]

/* The legs scuttle, one side after the other, and the body bobs along. */
const motion: IconMotion = {
  left: swing(9, "4.5px 9.5px"),
  right: swing(-9, "11.5px 9.5px", { delay: 60 }),
  body: hop(0.8, "8px 14px"),
  spots: hop(1.1, "8px 14px"),
  feelers: swing(7, "8px 5px"),
}

function BugIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BugIcon }
