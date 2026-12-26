import { Icon, nudge, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "handle", as: "line", d: "M5.5 4V3.25C5.5 2.1 6.1 1.5 7.25 1.5h1.5c1.15 0 1.75.6 1.75 1.75V4" },
  { part: "lid", as: "body", d: "M3.5 4h9c1.24 0 2 .76 2 2v1.75h-13v-1.75c0-1.24 .76-2 2-2Z", joined: true, stone: true },
  { part: "box", as: "body", d: "M1.5 7.75h13v4c0 1.4-.85 2.25-2.25 2.25h-8.5c-1.39 0-2.25-.85-2.25-2.25v-4Z", low: true, joined: true },
  { part: "clasp", as: "line", d: "M8 6.75v2.5", cut: true },
]

/* The lid clicks shut. */
const motion: IconMotion = {
  handle: nudge(0, -0.45),
  lid: stretchY(1.12, "8px 7.75px"),
  clasp: settle(0.5, { delay: 90 }),
}

function LunchBoxIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { LunchBoxIcon }
