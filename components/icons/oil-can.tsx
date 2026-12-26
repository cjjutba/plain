import { Icon, nudge, swing, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "drop", as: "body", d: "M2.25 7.75C3.05 8.75 3.4 9.35 3.4 9.95C3.4 10.75 2.9 11.2 2.25 11.2C1.6 11.2 1.1 10.75 1.1 9.95C1.1 9.35 1.45 8.75 2.25 7.75Z", stone: true },
  { part: "can", as: "body", d: "M7 6.25h5.25c.93 0 1.5 .57 1.5 1.5v4c0 .93-.57 1.5-1.5 1.5h-5.25c-.93 0-1.5-.57-1.5-1.5v-4c0-.93 .57-1.5 1.5-1.5Z", low: true, joined: true },
  { part: "spout", as: "line", d: "M5.5 9.25L3.25 5" },
  { part: "handle", as: "line", d: "M7.5 6.25V5c0-1.15.6-1.75 1.75-1.75h1c1.15 0 1.75.6 1.75 1.75v1.25" },
  { part: "line", as: "line", d: "M8.25 9.75h2.75", cut: true },
]

/* A drop falls from the spout. */
const motion: IconMotion = {
  drop: nudge(0, 0.9),
  can: swing(-5, "9.6px 13px"),
  spout: swing(-5, "9.6px 13px"),
  handle: swing(-5, "9.6px 13px"),
  line: swing(-5, "9.6px 13px"),
}

function OilCanIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { OilCanIcon }
