import { Icon, nudge, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "thread", as: "line", d: "M8 1.25V4.15" },
  { part: "head", as: "body", d: "M9.5 5.6a1.5 1.5 0 1 1 -3 0a1.5 1.5 0 1 1 3 0Z", low: true, joined: true },
  { part: "body", as: "body", d: "M11 9a3 3 0 1 1 -6 0a3 3 0 1 1 6 0Z", joined: true, stone: true },
  { part: "legs", as: "line", d: "M5.25 7.75L3.5 6.75l-1.75 1M5 9.5H3l-1.5 1.75M5.75 11l-1.5 1v2M10.75 7.75l1.75-1 1.75 1M11 9.5h2l1.5 1.75M10.25 11l1.5 1v2" },
]

/* It drops on its thread. */
const dropping = nudge(0, 0.6)
const motion: IconMotion = {
  thread: stretchY(1.21, "8px 1.25px"),
  body: dropping,
  head: dropping,
  legs: dropping,
}

function SpiderIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SpiderIcon }
