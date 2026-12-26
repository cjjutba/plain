import { Icon, settle, stretchY, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "disk", as: "body", d: "M4.25 1.5h5.9c.75 0 1.3.25 1.85.75l1.75 1.75c.5.55.75 1.1.75 1.85v5.9c0 1.85-.9 2.75-2.75 2.75h-7.5c-1.85 0-2.75-.9-2.75-2.75v-7.5C1.5 2.4 2.4 1.5 4.25 1.5Z", low: true, joined: true },
  { part: "shutter", as: "line", d: "M5 1.5v2c0 .65.35 1 1 1h3c.65 0 1-.35 1-1v-2", cut: true },
  { part: "label", as: "body", d: "M4.5 14.5v-3.75c0-.85.4-1.25 1.25-1.25h4.5c.85 0 1.25.4 1.25 1.25v3.75Z", cut: true, joined: true, stone: true },
]

/* The disk drops into place and its label follows. */
const dropping = settle(1.1)
const motion: IconMotion = {
  disk: dropping,
  shutter: [dropping, stretchY(0.86, "8px 1.5px", { delay: 60 })],
  label: [dropping, stretchY(0.9, "8px 14.5px", { delay: 120 })],
}

function SaveIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { SaveIcon }
