import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handle", as: "line", d: "M5.5 4.75V4c0-1.15.6-1.75 1.75-1.75h1.5c1.15 0 1.75.6 1.75 1.75v.75" },
  { part: "box", as: "body", d: "M3.75 4.75h8.5c1.4 0 2.25 .86 2.25 2.25v4.5c0 1.4-.85 2.25-2.25 2.25h-8.5c-1.39 0-2.25-.85-2.25-2.25v-4.5c0-1.39 .86-2.25 2.25-2.25Z", low: true, joined: true },
  { part: "seam", as: "line", d: "M1.75 9h4M10.25 9h4", cut: true },
  { part: "latch", as: "body", d: "M6.7 7.75h2.6c.43 0 .7 .27 .7 .7v1.1c0 .43-.27 .7-.7 .7h-2.6c-.43 0-.7-.27-.7-.7v-1.1c0-.43 .27-.7 .7-.7Z", cut: true, joined: true, stone: true },
]

/* The lid rattles. */
const resting = settle(0.4)
const motion: IconMotion = {
  handle: [resting, stretchY(1.25, "8px 4.75px")],
  box: resting,
  seam: resting,
  latch: resting,
}

function ToolboxIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { ToolboxIcon }
