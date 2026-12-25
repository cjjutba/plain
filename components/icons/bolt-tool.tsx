import { Icon, nudge, settle, stretch, type IconDrawing, type IconMotion, type IconProps } from "@/components/icons/icon"

const drawing: IconDrawing = [
  { part: "head", as: "body", d: "M4.08 2.18C4.34 1.76 4.8 1.5 5.3 1.5L10.7 1.5C11.2 1.5 11.66 1.76 11.92 2.18L12.33 2.82C12.59 3.24 12.6 3.77 12.36 4.2L11.89 5.05C11.65 5.48 11.2 5.75 10.7 5.75L5.3 5.75C4.8 5.75 4.35 5.48 4.11 5.05L3.64 4.2C3.4 3.77 3.41 3.24 3.67 2.82Z", stone: true },
  { part: "shaft", as: "body", d: "M5.5 5.75h5v7.65c0 .68-.42 1.1-1.1 1.1h-2.8c-.68 0-1.1-.42-1.1-1.1v-7.65Z", low: true },
  { part: "threads", as: "line", d: "M5.75 8.9l4.5-1M5.75 11.4l4.5-1", cut: true },
]

/* It is tightened. */
const motion: IconMotion = {
  head: stretch(0.75),
  shaft: settle(0.4),
  threads: nudge(0, 0.8),
}

function BoltToolIcon(props: IconProps) {
  return <Icon drawing={drawing} motion={motion} {...props} />
}

export { BoltToolIcon }
